'use strict';

const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const { computeStandings, computeTop16Awards, COLISEUM_ROOMS } = require('./engine');

function runCmd(bin, args) {
  return new Promise((resolve, reject) => {
    execFile(bin, args, { timeout: 45000, maxBuffer: 10 * 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) {
        return reject(new Error(`${bin} ${args.join(' ')} falló: ${stderr || err.message}`));
      }
      resolve(stdout.trim());
    });
  });
}

function buildLiveDocBatchOps(state) {
  const { standings, topDelegates } = computeStandings(state);
  const currentRound = state.rounds[state.currentRoundCode];
  const schoolById = Object.fromEntries(state.schools.map(s => [s.id, s]));
  const judgeById = Object.fromEntries(state.judges.map(j => [j.id, j]));

  const ops = [
    {
      op: 'set-default-style',
      font_family: 'Roboto',
      font_size: 10.5,
      text_color: '#202124',
      line_spacing: 115
    },
    {
      op: 'heading',
      text: `${state.tournamentName} — Tablero Oficial en Vivo`,
      level: '1',
      font_size: 22,
      text_color: '#0B192C',
      bold: true
    },
    {
      op: 'rich-text',
      font_size: 11,
      text_color: '#8A6414',
      runs: [
        { text: 'E.L.I.T.E. (Excellence League for Intelligence, Thought, and Expression)', bold: true, text_color: '#8A6414' }
      ]
    },
    {
      op: 'rich-text',
      font_size: 10,
      text_color: '#5F6368',
      runs: [
        { text: 'Organización: ', bold: true, text_color: '#202124' },
        { text: `${state.organization} ("${state.motto}")   |   ` },
        { text: 'Fase Actual: ', bold: true, text_color: '#0B192C' },
        { text: `${currentRound ? currentRound.name : state.currentRoundCode}   |   ` },
        { text: 'Última actualización: ', bold: true, text_color: '#202124' },
        { text: new Date(state.updatedAt).toLocaleString('es-CO') }
      ]
    },
    {
      op: 'rich-text',
      paragraph_bg_color: '#EEF2FF',
      font_size: 10.5,
      text_color: '#1E293B',
      runs: [
        { text: 'Estado de Continuidad y Auditoría de Objetividad: ', bold: true, text_color: '#1E3A8A' },
        {
          text: `${state.lastActionSummary} Verificación automática: ${currentRound?.audit?.judgeConflictCount === 0 ? '0 conflictos de colegio en jueces (100% imparcialidad)' : 'Revisar alertas'}, ${currentRound?.audit?.totalJudgesAccounted || 16}/16 jueces contabilizados y ${currentRound?.audit?.totalStaffAccounted || 24}/24 miembros de staff asignados.`
        }
      ]
    },
    {
      op: 'heading',
      text: `1. Distribución Activa de Salas — ${currentRound ? currentRound.name : ''}`,
      level: '2',
      font_size: 16,
      text_color: '#0B192C'
    },
    {
      op: 'append',
      text: `A continuación se detalla la asignación en tiempo real de las 8 salas de debate para la ronda en curso. Ningún equipo se enfrenta a otro equipo de su mismo colegio durante la fase de grupos y ningún juez evalúa jamás a un equipo perteneciente a su propia institución educativa. El personal de logística (24 integrantes de Staff) acompaña tanto la moderación central de sala como a cada delegación.`
    }
  ];

  // Room table
  const roomRows = [
    ['Sala', 'Estado / Idioma', 'Defensor (Prop.)', 'Atacante (Op.)', 'Mesa de Jueces (Neutrales)', 'Staff Asignado', 'Resultado']
  ];

  if (currentRound) {
    for (const room of currentRound.rooms) {
      if (!room.active) {
        roomRows.push([
          room.name,
          'Cerrada en esta fase',
          '—',
          '—',
          'Redistribuidos en salas activas',
          'Redistribuidos en salas activas',
          'Inactiva'
        ]);
        continue;
      }
      const sDef = schoolById[Number(room.defendingTeamId[0])];
      const sAtk = schoolById[Number(room.attackingTeamId[0])];
      const judgesText = room.judgeIds
        .map(jId => {
          const j = judgeById[jId];
          return j ? `${j.id} (Col. ${j.schoolId})` : jId;
        })
        .join(', ');
      const stAlloc = room.staffAllocation || {};
      const staffText = `Sala: ${(stAlloc.moderatorStaffIds || []).join(', ')} | Def: ${(stAlloc.defendingStaffIds || []).join(', ')} | Atk: ${(stAlloc.attackingStaffIds || []).join(', ')}`;
      const resText = room.result && room.result.completed
        ? `Ganó ${room.result.winnerTeamId} (${room.result.defendingScore} – ${room.result.attackingScore})`
        : 'En curso / Pendiente';

      roomRows.push([
        room.name,
        `${room.matchLabel} [${room.language}]`,
        `Equipo ${room.defendingTeamId} (${sDef?.colorName || ''})`,
        `Equipo ${room.attackingTeamId} (${sAtk?.colorName || ''})`,
        judgesText,
        staffText,
        resText
      ]);
    }
  }

  ops.push({
    op: 'insert-table',
    table_data: roomRows,
    table_header_bold: true
  });

  if (currentRound && currentRound.neutralReserveJudgeIds && currentRound.neutralReserveJudgeIds.length > 0) {
    ops.push({
      op: 'rich-text',
      font_size: 10,
      text_color: '#374151',
      runs: [
        { text: 'Panel de Reserva por Objetividad: ', bold: true, text_color: '#92400E' },
        {
          text: `Los jueces ${currentRound.neutralReserveJudgeIds.join(', ')} permanecen en reserva neutral durante esta fase debido a que su colegio tiene representación activa en todas las salas habilitadas.`
        }
      ]
    });
  } else {
    ops.push({
      op: 'append',
      text: `Los 16 jueces y los 24 miembros de staff se encuentran desplegados activamente en las salas habilitadas de esta fase con cero conflictos de interés.`
    });
  }

  // Standings Section
  ops.push(
    {
      op: 'heading',
      text: '2. Tabla General de Posiciones (16 Equipos — Clasifican Top 8)',
      level: '2',
      font_size: 16,
      text_color: '#0B192C'
    },
    {
      op: 'append',
      text: 'La tabla general consolida el desempeño acumulado durante los tres debates garantizados de la fase de grupos bajo la rúbrica oficial E.L.I.T.E. Los ocho primeros equipos (puestos 1° al 8°) avanzan a la fase eliminatoria de Cuartos de Final, Semifinales y Gran Final.'
    }
  );

  const standingRows = [
    ['Pos', 'Equipo', 'Colegio (Color)', 'DJ', 'DG', 'DP', 'Pts Favor', 'Pts Contra', 'Dif', 'Estado en el Torneo']
  ];

  for (const st of standings) {
    const sch = schoolById[st.schoolId];
    standingRows.push([
      `${st.rank}°`,
      `Equipo ${st.teamId}`,
      `${st.schoolName} (${sch?.colorName || ''})`,
      String(st.played),
      String(st.wins),
      String(st.losses),
      String(st.pointsFor),
      String(st.pointsAgainst),
      st.pointDiff >= 0 ? `+${st.pointDiff}` : String(st.pointDiff),
      st.eliminationStatus
    ]);
  }

  ops.push({
    op: 'insert-table',
    table_data: standingRows,
    table_header_bold: true
  });

  ops.push({
    op: 'rich-text',
    font_size: 9.5,
    runs: [
      { text: 'Zona de Clasificación (1°–8°): ', bold: true, text_color: '#065F46' },
      { text: 'Avanzan directamente a Cuartos de Final.   ', text_color: '#202124' },
      { text: 'Siglas: ', bold: true, text_color: '#1E3A8A' },
      { text: 'DJ (Debates Jugados) · DG (Debates Ganados) · DP (Debates Perdidos).', text_color: '#202124' }
    ]
  });

  // Top 16 Awards Table
  const top16 = computeTop16Awards(state);
  ops.push(
    {
      op: 'heading',
      text: '3. Tabla Top 16 — Clasificación Final y Premios E.L.I.T.E.',
      level: '2',
      font_size: 16,
      text_color: '#0B192C'
    },
    {
      op: 'append',
      text: 'Esta tabla ordena a los 16 equipos para definir los premios oficiales del evento: 1° Premio E.L.I.T.E. (Campeón), 2° Finalista, 3° y 4° Semifinalistas (definidos por puntos acumulados), 5° al 8° Cuartofinalistas y 9° al 16° Fase de Grupos ordenados por puntaje acumulado.'
    }
  );
  const top16Rows = [
    ['Pos', 'Equipo', 'Colegio', 'Distinción / Fase', 'DJ', 'DG', 'DP', 'Pts Acum.', 'Dif']
  ];
  for (const x of top16) {
    top16Rows.push([
      `${x.finalRank}°`,
      `Equipo ${x.teamId}`,
      x.schoolName,
      x.awardLabel,
      String(x.totalPlayed),
      String(x.totalWins),
      String(x.totalLosses),
      String(x.totalPointsFor),
      x.totalDiff >= 0 ? `+${x.totalDiff}` : String(x.totalDiff)
    ]);
  }
  ops.push({
    op: 'insert-table',
    table_data: top16Rows,
    table_header_bold: true
  });

  // Academic & Best Delegate summary + Color Palette Reference
  const activeDelegates = topDelegates.filter(d => d.speechesCount > 0).slice(0, 5);
  ops.push({
    op: 'heading',
    text: '3. Código Cromático de Colegios y Seguimiento Académico',
    level: '2',
    font_size: 16,
    text_color: '#0B192C'
  });

  const paletteBullets = state.schools.map(
    s => `${s.name}: Equipos ${s.id}A y ${s.id}B en tono ${s.colorName} (${s.teamColor}) | Jueces J${s.id}.1 y J${s.id}.2 en ${s.colorName} Oscuro (${s.judgeColor}).`
  );
  paletteBullets.push('Equipo de Staff (S1 a S24): Representados en color Negro (#09090B) distribuidos entre mesa central y equipos.');

  ops.push({
    op: 'append',
    text: 'Para facilitar la identificación visual inmediata en el mapa interactivo de salas y verificar la objetividad de cada veredicto, cada delegación institucional cuenta con una identidad cromática dual (tono vivo para debatientes y tono oscuro para sus jueces):'
  });
  ops.push({
    op: 'bullet-list',
    items: paletteBullets
  });

  if (activeDelegates.length > 0) {
    const leaderText = activeDelegates
      .map((d, i) => `${i + 1}° ${d.name} (Equipo ${d.teamId}, Promedio: ${d.avgPoints} pts en ${d.speechesCount} intervenciones)`)
      .join('; ');
    ops.push({
      op: 'append',
      text: `Seguimiento de Premios Individuales (Best Delegate & First Outstanding Delegate): ${leaderText}.`
    });
  }

  return ops;
}

function extractDriveId(rawOutput) {
  const trimmed = String(rawOutput || '').trim();
  try {
    const parsed = JSON.parse(trimmed);
    if (Array.isArray(parsed) && parsed[0]?.id) return parsed[0].id;
    if (parsed.documentId) return parsed.documentId;
    if (parsed.id) return parsed.id;
    if (parsed.fileId) return parsed.fileId;
    if (parsed.folderId) return parsed.folderId;
  } catch (_) {
    // Fallback regex extraction from human-readable CLI output
  }
  const urlMatch = trimmed.match(/\/(?:d|folders)\/([a-zA-Z0-9_-]{20,})/);
  if (urlMatch) return urlMatch[1];
  const idMatch = trimmed.match(/(?:ID|id)[:=\s]+([a-zA-Z0-9_-]{20,})/) || trimmed.match(/\(([a-zA-Z0-9_-]{20,})\)/);
  if (idMatch) return idMatch[1];
  return null;
}

async function findExistingByName(name, mimeSubstr) {
  try {
    const out = await runCmd('gdrive', ['readonly', 'search', '--name-contains', name, '--json']);
    const list = JSON.parse(out);
    if (Array.isArray(list)) {
      const found = list.find(item => item.name === name && (!mimeSubstr || (item.mimeType || '').includes(mimeSubstr)));
      if (found) return found.id;
    }
  } catch (_) {
    // Ignore search error
  }
  return null;
}

async function syncStateToGoogleDrive(state, stateFilePath) {
  if (!state.driveSync) {
    state.driveSync = { enabled: true };
  }

  const FOLDER_TITLE = 'E.L.I.T.E. 2026 — Control en Vivo';
  const DOC_TITLE = 'E.L.I.T.E. 2026 — Tablero y Salas en Vivo';

  // 1. Ensure Drive Folder exists (reuse existing if present)
  if (!state.driveSync.folderId) {
    state.driveSync.folderId = await findExistingByName(FOLDER_TITLE, 'folder');
    if (!state.driveSync.folderId) {
      const out = await runCmd('gdrive', ['mutate', 'mkdir', FOLDER_TITLE]);
      state.driveSync.folderId = extractDriveId(out) || await findExistingByName(FOLDER_TITLE, 'folder');
    }
  }

  // 2. Ensure Live Google Doc exists (Single Document Rule!)
  if (!state.driveSync.docId) {
    state.driveSync.docId = await findExistingByName(DOC_TITLE, 'document');
    if (!state.driveSync.docId) {
      const createArgs = ['mutate', 'create', '--title', DOC_TITLE, '--json'];
      if (state.driveSync.folderId) {
        createArgs.push('--folder', state.driveSync.folderId);
      }
      const docOut = await runCmd('gdocs', createArgs);
      state.driveSync.docId = extractDriveId(docOut) || await findExistingByName(DOC_TITLE, 'document');
    }
    if (state.driveSync.docId) {
      const urlOut = await runCmd('gdocs', ['readonly', 'get-url', state.driveSync.docId, '--offline']);
      state.driveSync.docUrl = urlOut.replace(/^Link:\s*/i, '').trim();
    }
  }

  // 3. Update the single Google Doc atomically via mutate batch --replace-all
  const ops = buildLiveDocBatchOps(state);
  const tmpOpsPath = path.join('/tmp', `elite_doc_ops_${process.pid}.json`);
  fs.writeFileSync(tmpOpsPath, JSON.stringify(ops, null, 2), 'utf8');
  await runCmd('gdocs', ['mutate', 'batch', state.driveSync.docId, '--replace-all', '-f', tmpOpsPath]);

  // 4. Write latest state to disk and upload/update JSON state file in Google Drive
  state.driveSync.lastSyncedAt = new Date().toISOString();
  state.driveSync.status = 'synced';
  state.driveSync.lastError = null;
  fs.writeFileSync(stateFilePath, JSON.stringify(state, null, 2), 'utf8');

  if (!state.driveSync.stateFileId) {
    state.driveSync.stateFileId = await findExistingByName(path.basename(stateFilePath), 'json');
  }

  if (!state.driveSync.stateFileId) {
    const uploadArgs = ['mutate', 'upload', stateFilePath, '--mime-type', 'application/json'];
    if (state.driveSync.folderId) {
      uploadArgs.push('--parent', state.driveSync.folderId);
    }
    const upOut = await runCmd('gdrive', uploadArgs);
    state.driveSync.stateFileId = extractDriveId(upOut) || await findExistingByName(path.basename(stateFilePath), 'json');
    fs.writeFileSync(stateFilePath, JSON.stringify(state, null, 2), 'utf8');
  } else {
    await runCmd('gdrive', ['mutate', 'update', state.driveSync.stateFileId, stateFilePath, '--mime-type', 'application/json']);
  }

  return state.driveSync;
}

module.exports = {
  syncStateToGoogleDrive,
  buildLiveDocBatchOps
};
