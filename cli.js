#!/usr/bin/env node
'use strict';

/**
 * CLI de control directo para Gemini / Antigravity:
 * Permite registrar resultados dictados por el usuario desde el chat, avanzar de ronda,
 * inspeccionar el estado o sincronizar con Google Drive, actualizando en vivo el sitio web!
 *
 * Ejemplos:
 *   node cli.js status
 *   node cli.js dictate "Sala 1 ganó 1A 98 a 91; Sala 2 ganó 3B 102-95"
 *   node cli.js advance
 *   node cli.js sync
 *   node cli.js reset
 */

const http = require('http');

const PORT = Number(process.env.PORT) || 3000;
const [, , cmd, ...rest] = process.argv;

function request(method, apiPath, bodyObj) {
  return new Promise((resolve, reject) => {
    const data = bodyObj ? JSON.stringify(bodyObj) : null;
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: PORT,
        path: apiPath,
        method,
        headers: data
          ? { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
          : {}
      },
      res => {
        let buf = '';
        res.on('data', chunk => (buf += chunk));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(buf);
            if (res.statusCode >= 400) return reject(new Error(parsed.error || buf));
            resolve(parsed);
          } catch (_) {
            resolve(buf);
          }
        });
      }
    );
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

(async () => {
  try {
    if (!cmd || cmd === 'status') {
      const payload = await request('GET', '/api/state');
      const r = payload.state.rounds[payload.state.currentRoundCode];
      console.log(`Torneo: ${payload.state.tournamentName}`);
      console.log(`Ronda Actual: ${r.name} (${r.activeRoomCount} salas activas)`);
      console.log(`Drive Doc URL: ${payload.state.driveSync?.docUrl || 'Sincronizando...'}`);
      console.log('\nSalas Activas:');
      for (const rm of r.rooms.filter(x => x.active)) {
        const res = rm.result?.completed
          ? `GANÓ ${rm.result.winnerTeamId} (${rm.result.defendingScore} - ${rm.result.attackingScore})`
          : 'PENDIENTE';
        console.log(`  Sala ${rm.roomNumber} [${rm.language}]: Def ${rm.defendingTeamId} vs Atk ${rm.attackingTeamId} | Jueces: ${rm.judgeIds.join(',')} | ${res}`);
      }
      console.log('\nTop 8 Tabla General:');
      for (const st of payload.standings.slice(0, 8)) {
        console.log(`  #${st.rank} Equipo ${st.teamId} (${st.schoolName}) — ${st.wins}G-${st.losses}P | Pts: ${st.pointsFor} | Dif: ${st.pointDiff}`);
      }
    } else if (cmd === 'dictate') {
      const text = rest.join(' ');
      const out = await request('POST', '/api/dictate', { text, autoAdvance: true });
      console.log('Resultados aplicados:', JSON.stringify(out.outcome, null, 2));
    } else if (cmd === 'advance') {
      const out = await request('POST', '/api/advance', {});
      console.log('Avanzado a:', out.nextRound.name);
    } else if (cmd === 'sync') {
      const out = await request('POST', '/api/sync-drive', {});
      console.log('Google Drive sincronizado:', out.driveSync);
    } else if (cmd === 'reset') {
      await request('POST', '/api/reset', {});
      console.log('Torneo reiniciado a Ronda 1.');
    } else {
      console.log('Comandos disponibles: status | dictate "<texto>" | advance | sync | reset');
    }
  } catch (err) {
    console.error('Error CLI:', err.message);
    process.exit(1);
  }
})();
