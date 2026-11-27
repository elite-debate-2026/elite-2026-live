'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const {
  createInitialState,
  computeStandings,
  generateRound,
  recordRoomResult,
  advanceToNextRound,
  parseAndApplyDictation
} = require('./src/engine');
const { syncStateToGoogleDrive } = require('./src/driveSync');

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'elite_2026_state.json');
const PUBLIC_DIR = path.join(__dirname, 'public');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

let state = loadOrInitState();
let suppressWatchUntil = 0;
let syncTimer = null;
let isSyncingDrive = false;
const sseClients = new Set();

function loadOrInitState() {
  if (fs.existsSync(STATE_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    } catch (e) {
      console.error('Error reading state file, reinitializing:', e.message);
    }
  }
  const initial = createInitialState();
  fs.writeFileSync(STATE_FILE, JSON.stringify(initial, null, 2), 'utf8');
  return initial;
}

function saveState(triggerDriveSync = true) {
  suppressWatchUntil = Date.now() + 800;
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf8');
  broadcastState();
  if (triggerDriveSync && state.driveSync?.enabled !== false) {
    scheduleDriveSync();
  }
}

function buildPayload() {
  const { standings, topDelegates } = computeStandings(state);
  return {
    state,
    standings,
    topDelegates,
    serverTime: new Date().toISOString()
  };
}

function broadcastState() {
  const dataStr = `data: ${JSON.stringify(buildPayload())}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(dataStr);
    } catch (_) {
      sseClients.delete(res);
    }
  }
}

function scheduleDriveSync(delayMs = 1500) {
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    runDriveSyncNow().catch(err => console.error('[DriveSync]', err.message));
  }, delayMs);
}

async function runDriveSyncNow() {
  if (isSyncingDrive) return state.driveSync;
  isSyncingDrive = true;
  state.driveSync = { ...(state.driveSync || {}), status: 'syncing' };
  broadcastState();
  try {
    suppressWatchUntil = Date.now() + 15000;
    await syncStateToGoogleDrive(state, STATE_FILE);
    suppressWatchUntil = Date.now() + 1000;
    broadcastState();
    return state.driveSync;
  } catch (err) {
    state.driveSync = {
      ...(state.driveSync || {}),
      status: 'error',
      lastError: err.message
    };
    broadcastState();
    throw err;
  } finally {
    isSyncingDrive = false;
  }
}

// Watch state file so external CLI updates from Gemini/Antigravity chat broadcast LIVE immediately!
fs.watch(DATA_DIR, (eventType, filename) => {
  if (filename !== path.basename(STATE_FILE)) return;
  if (Date.now() < suppressWatchUntil) return;
  setTimeout(() => {
    try {
      const raw = fs.readFileSync(STATE_FILE, 'utf8');
      state = JSON.parse(raw);
      broadcastState();
      if (state.driveSync?.enabled !== false) {
        scheduleDriveSync(1000);
      }
    } catch (_) {
      // Ignore mid-write partial reads
    }
  }, 120);
});

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 2 * 1024 * 1024) reject(new Error('Payload demasiado grande'));
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        reject(new Error('JSON inválido'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, obj) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  try {
    // SSE Live Stream
    if (req.method === 'GET' && pathname === '/api/events') {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        'Connection': 'keep-alive',
        'X-Accel-Buffering': 'no'
      });
      res.write(`data: ${JSON.stringify(buildPayload())}\n\n`);
      sseClients.add(res);
      req.on('close', () => sseClients.delete(res));
      return;
    }

    if (req.method === 'GET' && pathname === '/api/state') {
      return sendJson(res, 200, buildPayload());
    }

    if (req.method === 'POST' && pathname === '/api/result') {
      const body = await readJsonBody(req);
      const roundCode = body.roundCode || state.currentRoundCode;
      const room = recordRoomResult(state, roundCode, body.roomNumber, body);
      saveState(true);
      return sendJson(res, 200, { ok: true, room, ...buildPayload() });
    }

    if (req.method === 'POST' && pathname === '/api/dictate') {
      const body = await readJsonBody(req);
      if (!body.text || !String(body.text).trim()) {
        return sendJson(res, 400, { error: 'Escribe o dicta al menos un resultado.' });
      }
      const outcome = parseAndApplyDictation(state, String(body.text), Boolean(body.autoAdvance));
      saveState(true);
      return sendJson(res, 200, { ok: true, outcome, ...buildPayload() });
    }

    if (req.method === 'POST' && pathname === '/api/advance') {
      const adv = advanceToNextRound(state);
      saveState(true);
      return sendJson(res, 200, { ok: true, ...adv, ...buildPayload() });
    }

    if (req.method === 'POST' && pathname === '/api/select-round') {
      const body = await readJsonBody(req);
      if (!state.rounds[body.roundCode]) {
        return sendJson(res, 400, { error: `La ronda ${body.roundCode} aún no existe.` });
      }
      state.currentRoundCode = body.roundCode;
      saveState(false);
      return sendJson(res, 200, { ok: true, ...buildPayload() });
    }

    if (req.method === 'POST' && pathname === '/api/simulate-round') {
      const roundCode = state.currentRoundCode;
      const round = state.rounds[roundCode];
      if (!round) return sendJson(res, 400, { error: 'Ronda no disponible.' });

      for (const room of round.rooms) {
        if (!room.active) continue;
        if (room.result && room.result.completed) continue;

        // Generate realistic official E.L.I.T.E 8-criteria rubric scores!
        const makeRubricSide = (teamId) => {
          const team = state.teams.find(t => t.id === teamId);
          const speakers = (team ? team.members : [1, 2, 3]).map((m, idx) => ({
            delegateId: m.id || `${teamId}-${idx + 1}`,
            clarity: 3 + Math.floor(Math.random() * 3),
            defense: 3 + Math.floor(Math.random() * 3),
            arguments: 3 + Math.floor(Math.random() * 3),
            understanding: 3 + Math.floor(Math.random() * 3),
            time: 3 + Math.floor(Math.random() * 3),
            presence: 3 + Math.floor(Math.random() * 3)
          }));
          return {
            speakers,
            questionQuality: 3 + Math.floor(Math.random() * 3),
            answerQuality: 3 + Math.floor(Math.random() * 3)
          };
        };

        const rubric = {
          defending: makeRubricSide(room.defendingTeamId),
          attacking: makeRubricSide(room.attackingTeamId)
        };
        // Avoid exact tie during simulation
        const sumSide = s => s.speakers.reduce((a, sp) => a + sp.clarity + sp.defense + sp.arguments + sp.understanding + sp.time + sp.presence, 0) + s.questionQuality + s.answerQuality;
        if (sumSide(rubric.defending) === sumSide(rubric.attacking)) {
          if (rubric.defending.questionQuality < 5) rubric.defending.questionQuality += 1;
          else rubric.attacking.questionQuality -= 1;
        }

        recordRoomResult(state, roundCode, room.roomNumber, {
          rubric,
          notes: 'Simulación con rúbrica oficial E.L.I.T.E.'
        });
      }
      state.lastActionSummary = `Resultados simulados completados para ${round.name}. Lista para avanzar.`;
      saveState(true);
      return sendJson(res, 200, { ok: true, ...buildPayload() });
    }

    if (req.method === 'POST' && pathname === '/api/settings') {
      const body = await readJsonBody(req);
      if (Array.isArray(body.schools)) {
        for (const upd of body.schools) {
          const s = state.schools.find(x => x.id === Number(upd.id));
          if (s && upd.name && String(upd.name).trim()) {
            s.name = String(upd.name).trim();
            for (const j of state.judges.filter(jj => jj.schoolId === s.id)) {
              j.name = `Juez ${s.id}.${j.index} (${s.name})`;
            }
          }
        }
      }
      if (typeof body.includeThirdPlace === 'boolean') {
        state.includeThirdPlace = body.includeThirdPlace;
        if (state.rounds.GF && !state.rounds.GF.rooms.some(r => r.active && r.result?.completed)) {
          state.rounds.GF = generateRound(state, 'GF');
        }
      }
      if (body.pairingMode === 'swiss_league' || body.pairingMode === 'handbook_groups') {
        if (state.pairingMode !== body.pairingMode) {
          state.pairingMode = body.pairingMode;
          const anyR1Done = state.rounds.R1?.rooms.some(r => r.active && r.result?.completed);
          if (!anyR1Done) {
            state.rounds.R1 = generateRound(state, 'R1');
          }
        }
      }
      if (body.roomMotion && body.roundCode && body.roomNumber) {
        const rd = state.rounds[body.roundCode];
        const rm = rd?.rooms.find(r => r.roomNumber === Number(body.roomNumber));
        if (rm) {
          if (body.roomMotion.motion !== undefined) rm.motion = String(body.roomMotion.motion);
          if (body.roomMotion.language === 'EN' || body.roomMotion.language === 'ES') rm.language = body.roomMotion.language;
        }
      }
      state.updatedAt = new Date().toISOString();
      state.lastActionSummary = 'Configuración del torneo actualizada en vivo.';
      saveState(true);
      return sendJson(res, 200, { ok: true, ...buildPayload() });
    }

    if (req.method === 'POST' && pathname === '/api/reset') {
      const body = await readJsonBody(req);
      const preservedDrive = state.driveSync || {};
      const preservedSchools = state.schools;
      state = createInitialState({
        pairingMode: body.pairingMode || state.pairingMode,
        includeThirdPlace: body.includeThirdPlace !== undefined ? body.includeThirdPlace : state.includeThirdPlace
      });
      if (body.keepSchoolNames !== false && Array.isArray(preservedSchools)) {
        state.schools = preservedSchools;
        for (const s of state.schools) {
          for (const j of state.judges.filter(jj => jj.schoolId === s.id)) {
            j.name = `Juez ${s.id}.${j.index} (${s.name})`;
          }
        }
      }
      state.driveSync = preservedDrive;
      state.lastActionSummary = 'Torneo reiniciado a Fase de Grupos — Ronda 1 (0–0).';
      saveState(true);
      return sendJson(res, 200, { ok: true, ...buildPayload() });
    }

    if (req.method === 'POST' && pathname === '/api/sync-drive') {
      const syncInfo = await runDriveSyncNow();
      return sendJson(res, 200, { ok: true, driveSync: syncInfo, ...buildPayload() });
    }

    // Static files
    let filePath = pathname === '/' ? path.join(PUBLIC_DIR, 'index.html') : path.join(PUBLIC_DIR, pathname);
    filePath = path.normalize(filePath);
    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': ext === '.png' ? 'public, max-age=3600' : 'no-cache'
      });
      return fs.createReadStream(filePath).pipe(res);
    }

    res.writeHead(404);
    res.end('Not found');
  } catch (err) {
    sendJson(res, 400, { error: err.message || 'Error interno en el servidor' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`🏛️  E.L.I.T.E. 2026 Live Continuity Server running at http://localhost:${PORT}`);
  // Trigger initial Google Drive sync in background if not yet linked
  if (!state.driveSync?.docId) {
    scheduleDriveSync(500);
  }
});
