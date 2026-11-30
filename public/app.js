/* ==========================================================================
   E.L.I.T.E. First Edition 2026 — Live Client Application
   Real-Time SSE + Interactive Floorplan (8 Chambers) + Rubric + Parliamentary Timer
   ========================================================================== */

(function () {
  'use strict';

  const ROUND_ORDER = ['R1', 'R2', 'R3', 'QF', 'SF', 'GF'];
  const TIMER_STAGES = [
    { id: 'prep', label: 'Tiempo de Preparación (Ambos Equipos)', seconds: 300 },
    { id: 'sp1',  label: '1° Intervención — 1er Delegado Defensor (Apertura)', seconds: 120 },
    { id: 'sp2',  label: '2° Intervención — 1er Delegado Atacante (Apertura Oposición)', seconds: 120 },
    { id: 'sp3',  label: '3° Intervención — 2do Delegado Atacante (Desarrollo y Refutación)', seconds: 120 },
    { id: 'sp4',  label: '4° Intervención — 2do Delegado Defensor (Defensa y Refutación)', seconds: 120 },
    { id: 'sp5',  label: '5° Intervención — 3er Delegado Atacante (Refutación Final)', seconds: 120 },
    { id: 'sp6',  label: '6° Intervención — 3er Delegado Defensor (Conclusión y Cierre)', seconds: 120 }
  ];

  let appData = null; // { state, standings, topDelegates }
  let selectedSchoolFilter = null; // null or schoolId (1..8) or 'STAFF'
  let currentView = 'main';
  let activeModalRoomNumber = null;
  let rubricMode = 'quick'; // 'quick' or 'rubric'

  // Timer state
  let timerStageIdx = 0;
  let timerRemaining = 300;
  let timerInterval = null;

  // DOM References
  const sseDot = document.getElementById('sse-dot');
  const sseText = document.getElementById('sse-text');
  const driveDocLink = document.getElementById('drive-doc-link');
  const driveStatusText = document.getElementById('drive-status-text');
  const roundTabsContainer = document.getElementById('round-tabs-container');
  const auditPillsContainer = document.getElementById('audit-pills-container');
  const lastActionSummary = document.getElementById('last-action-summary');
  const schoolLegendContainer = document.getElementById('school-legend-container');
  const roomsGridContainer = document.getElementById('rooms-grid-container');
  const neutralReserveContainer = document.getElementById('neutral-reserve-container');
  const standingsTbody = document.getElementById('standings-tbody');
  const bracketContainer = document.getElementById('bracket-container');
  const movementLogContainer = document.getElementById('movement-log-container');
  const delegatesTbody = document.getElementById('delegates-tbody');
  const tooltipEl = document.getElementById('person-tooltip');

  // Initialize SSE real-time stream
  function connectSSE() {
    const evtSource = new EventSource('/api/events');
    evtSource.onopen = () => {
      sseDot.classList.remove('disconnected');
      sseText.textContent = 'EN VIVO · Tiempo Real';
    };
    evtSource.onmessage = (event) => {
      try {
        const payload = JSON.parse(event.data);
        appData = payload;
        renderAll();
      } catch (err) {
        console.error('Error procesando evento en vivo:', err);
      }
    };
    evtSource.onerror = () => {
      sseDot.classList.add('disconnected');
      sseText.textContent = 'Reconectando…';
    };
  }

  async function apiPost(path, body = {}) {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Error en la operación');
    if (json.state) {
      appData = { state: json.state, standings: json.standings, topDelegates: json.topDelegates };
      renderAll();
    }
    return json;
  }

  function renderAll() {
    if (!appData || !appData.state) return;
    renderHeaderDriveStatus();
    renderRoundTabsAndAudit();
    renderSchoolLegend();
    renderRoomsGrid();
    renderStandingsTable();
    renderBracketAndLogs();
  }

  function renderHeaderDriveStatus() {
    const ds = appData.state.driveSync || {};
    if (ds.docUrl) {
      driveDocLink.href = ds.docUrl;
      driveDocLink.style.pointerEvents = 'auto';
    } else {
      driveDocLink.href = '#';
    }

    if (ds.status === 'syncing') {
      driveStatusText.textContent = 'Google Drive: Sincronizando…';
    } else if (ds.status === 'synced' && ds.docUrl) {
      const t = ds.lastSyncedAt ? new Date(ds.lastSyncedAt).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }) : '';
      driveStatusText.textContent = `Google Docs en Vivo ✓ (${t})`;
    } else if (ds.status === 'error') {
      driveStatusText.textContent = 'Google Drive: Reintentar sync';
    } else {
      driveStatusText.textContent = 'Google Drive: Vinculando…';
    }
  }

  function renderRoundTabsAndAudit() {
    const { state } = appData;
    const currentCode = state.currentRoundCode;
    const currentRound = state.rounds[currentCode];

    const labels = {
      R1: '1. Liga Ronda 1',
      R2: '2. Liga Ronda 2',
      R3: '3. Liga Ronda 3',
      QF: '4. Cuartos (Top 8)',
      SF: '5. Semifinales',
      GF: '6. Gran Final'
    };

    roundTabsContainer.innerHTML = '';
    for (const code of ROUND_ORDER) {
      const exists = Boolean(state.rounds[code]);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `round-tab ${code === currentCode ? 'active' : exists ? 'available' : 'locked'}`;
      const rd = state.rounds[code];
      const doneCount = rd ? rd.rooms.filter(r => r.active && r.result?.completed).length : 0;
      const totalAct = rd ? rd.activeRoomCount : 0;
      btn.textContent = exists ? `${labels[code]} (${doneCount}/${totalAct})` : labels[code];
      btn.disabled = !exists;
      if (exists) {
        btn.addEventListener('click', () => apiPost('/api/select-round', { roundCode: code }).catch(alertErr));
      }
      roundTabsContainer.appendChild(btn);
    }

    // Advance button state
    const btnAdvance = document.getElementById('btn-advance-round');
    const allCompleted = currentRound && currentRound.rooms.filter(r => r.active).every(r => r.result?.completed);
    const currIdx = ROUND_ORDER.indexOf(currentCode);
    if (currIdx >= ROUND_ORDER.length - 1) {
      btnAdvance.disabled = true;
      btnAdvance.textContent = 'Fase Final en Curso';
    } else {
      const nextCode = ROUND_ORDER[currIdx + 1];
      btnAdvance.disabled = !allCompleted;
      btnAdvance.textContent = state.rounds[nextCode]
        ? `Ir a ${labels[nextCode]} →`
        : `Generar ${labels[nextCode]} →`;
    }

    // Audit pills
    const audit = currentRound?.audit || {};
    const pills = [];
    pills.push({
      ok: audit.judgeConflictCount === 0,
      text: audit.judgeConflictCount === 0
        ? '✓ 0 Jueces juzgando a su propio colegio'
        : `⚠ ${audit.judgeConflictCount} conflicto(s) de juez`
    });
    pills.push({
      ok: audit.sameSchoolMatchupCount === 0,
      text: audit.sameSchoolMatchupCount === 0
        ? '✓ 0 Cruces entre equipos del mismo colegio'
        : `Nota: ${audit.sameSchoolMatchupCount} cruce mismo colegio en final`
    });
    pills.push({
      ok: audit.totalJudgesAccounted === 16,
      text: `Jueces: ${audit.totalJudgesAssignedToRooms || 0} en sala${audit.neutralReserveCount ? ` + ${audit.neutralReserveCount} reserva neutral` : ''} (16/16)`
    });
    pills.push({
      ok: audit.totalStaffAccounted === 24,
      text: `Staff activo: ${audit.totalStaffAccounted || 24}/24`
    });

    auditPillsContainer.innerHTML = pills
      .map(p => `<span class="audit-pill ${p.ok ? 'ok' : 'warn'}">${escapeHtml(p.text)}</span>`)
      .join('');

    lastActionSummary.textContent = state.lastActionSummary || '';
  }

  function renderSchoolLegend() {
    const { state } = appData;
    const html = [];

    const allBtnClass = selectedSchoolFilter === null ? 'legend-chip selected' : 'legend-chip';
    html.push(`<button type="button" class="${allBtnClass}" data-filter="ALL">Todos (88 personas)</button>`);

    for (const s of state.schools) {
      const isSel = selectedSchoolFilter === s.id;
      html.push(`
        <button type="button" class="legend-chip ${isSel ? 'selected' : ''}" data-filter="${s.id}" title="Resaltar Equipos ${s.id}A, ${s.id}B y Jueces J${s.id}.1, J${s.id}.2">
          <span class="swatch-pair">
            <span class="circle-dot" style="background:${s.teamColor};" title="Debatientes ${s.name}"></span>
            <span class="circle-dot" style="background:${s.judgeColor};" title="Jueces ${s.name} (oscuro)"></span>
          </span>
          <span>${escapeHtml(s.name)} (${s.id}A/${s.id}B)</span>
        </button>
      `);
    }

    const staffSel = selectedSchoolFilter === 'STAFF';
    html.push(`
      <button type="button" class="legend-chip ${staffSel ? 'selected' : ''}" data-filter="STAFF" title="Resaltar los 24 miembros de Staff">
        <span class="circle-dot" style="background:#09090B;"></span>
        <span>Staff (24)</span>
      </button>
    `);

    schoolLegendContainer.innerHTML = html.join('');
    schoolLegendContainer.querySelectorAll('button[data-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-filter');
        if (val === 'ALL') selectedSchoolFilter = null;
        else if (val === 'STAFF') selectedSchoolFilter = selectedSchoolFilter === 'STAFF' ? null : 'STAFF';
        else {
          const num = Number(val);
          selectedSchoolFilter = selectedSchoolFilter === num ? null : num;
        }
        renderSchoolLegend();
        applyHighlightClasses();
      });
    });
  }

  function applyHighlightClasses() {
    document.querySelectorAll('.person-node').forEach(node => {
      if (selectedSchoolFilter === null) {
        node.classList.remove('dimmed', 'highlighted');
        return;
      }
      const nodeSchool = node.getAttribute('data-school');
      const nodeRole = node.getAttribute('data-role');
      const match =
        (selectedSchoolFilter === 'STAFF' && nodeRole === 'staff') ||
        (typeof selectedSchoolFilter === 'number' && Number(nodeSchool) === selectedSchoolFilter);
      node.classList.toggle('highlighted', match);
      node.classList.toggle('dimmed', !match);
    });
  }

  /**
   * Render all 8 Debate Rooms as interactive architectural SVG cards!
   * Exact geometry inside each room rectangle:
   * - Smaller Square at top-center (200, 76) representing the Judges' Table (50x50)
   * - Two Rectangular Team Tables at (106, 186) and (294, 186) rotated so their LONGEST SIDES (92px)
   *   point directly along the vector aimed at the center of the Judges' Square Table (200, 76)!
   * - People as circles:
   *   - Debaters: school's vibrant teamColor
   *   - Judges: school's darker judgeColor
   *   - Staff: pure black (#09090B)
   */
  function renderRoomsGrid() {
    const { state } = appData;
    const round = state.rounds[state.currentRoundCode];
    if (!round) return;

    const schoolById = Object.fromEntries(state.schools.map(s => [s.id, s]));
    const teamById = Object.fromEntries(state.teams.map(t => [t.id, t]));
    const judgeById = Object.fromEntries(state.judges.map(j => [j.id, j]));

    roomsGridContainer.innerHTML = '';

    for (const room of round.rooms) {
      const card = document.createElement('article');
      const isDone = Boolean(room.active && room.result?.completed);
      card.className = `room-card ${room.active ? 'active-room' : 'inactive-room'} ${isDone ? 'completed-room' : ''}`;

      const topHtml = `
        <div class="room-card-top">
          <div class="room-title-group">
            <span class="room-number-badge">SALA ${room.roomNumber}</span>
            ${room.active ? `<span class="lang-tag">${room.language}</span>` : ''}
            <span class="room-match-label">${escapeHtml(room.matchLabel || '')}</span>
          </div>
          ${room.active ? `
            <button type="button" class="btn btn-secondary btn-sm btn-eval-room" data-room="${room.roomNumber}">
              ${isDone ? 'Editar Veredicto' : 'Calificar Debate'}
            </button>
          ` : ''}
        </div>
      `;

      const svgHtml = buildChamberSVG(room, schoolById, teamById, judgeById);

      let footerHtml = '';
      if (!room.active) {
        footerHtml = `
          <div class="room-card-footer">
            <span style="color:var(--ink-muted);">Sin debate en ${escapeHtml(round.shortName)} — Jueces y Staff redistribuidos en salas activas</span>
          </div>
        `;
      } else if (isDone) {
        footerHtml = `
          <div class="room-card-footer">
            <span class="score-summary">
              Def ${room.defendingTeamId}: ${room.result.defendingScore} pts · Atk ${room.attackingTeamId}: ${room.result.attackingScore} pts
            </span>
            <span class="winner-pill">🏆 Ganador: Equipo ${room.result.winnerTeamId}</span>
          </div>
        `;
      } else {
        footerHtml = `
          <div class="room-card-footer">
            <span>Defensor: <strong>Equipo ${room.defendingTeamId}</strong> vs Atacante: <strong>Equipo ${room.attackingTeamId}</strong></span>
            <span style="color:var(--ink-muted); font-family:var(--font-mono); font-size:0.72rem;">
              ${room.judgeIds.length} Jueces · ${room.staffAllocation.allStaffIds.length} Staff
            </span>
          </div>
        `;
      }

      card.innerHTML = `${topHtml}<div class="room-svg-wrapper" data-room="${room.roomNumber}">${svgHtml}</div>${footerHtml}`;
      roomsGridContainer.appendChild(card);
    }

    // Bind click handlers for room evaluation modal & person hover tooltips
    roomsGridContainer.querySelectorAll('.btn-eval-room, .room-svg-wrapper').forEach(el => {
      el.addEventListener('click', () => {
        const rNum = Number(el.getAttribute('data-room'));
        const rm = round.rooms.find(x => x.roomNumber === rNum);
        if (rm && rm.active) openRoomModal(rNum);
      });
    });

    bindPersonTooltips();
    applyHighlightClasses();

    // Render Neutral Reserve Box if any judge had school conflict across ALL active rooms (e.g. finalist school judges in Solo Final)
    const resIds = round.neutralReserveJudgeIds || [];
    if (resIds.length > 0) {
      const badges = resIds.map(jId => {
        const j = judgeById[jId];
        const sch = j ? schoolById[j.schoolId] : null;
        return `<span class="judge-mini-badge" style="background:${sch ? sch.judgeColor : '#1E293B'};" title="${escapeHtml(j?.name || jId)}">● ${jId} (${escapeHtml(sch?.name || '')})</span>`;
      }).join('');
      neutralReserveContainer.innerHTML = `
        <div class="reserve-box">
          <div>
            <strong>Zona de Reserva por Objetividad (${resIds.length} Jueces):</strong>
            Su colegio participa en todas las salas activas de esta ronda, por lo que no juzgan para garantizar 100% imparcialidad.
          </div>
          <div class="reserve-judges-list">${badges}</div>
        </div>
      `;
    } else {
      neutralReserveContainer.innerHTML = '';
    }
  }

  function buildChamberSVG(room, schoolById, teamById, judgeById) {
    // Inactive chamber still renders architectural tables cleanly in muted blueprint style
    if (!room.active) {
      return `
        <svg class="room-svg" viewBox="0 0 400 256" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sala ${room.roomNumber} inactiva">
          <rect x="6" y="6" width="388" height="244" rx="8" fill="#E6E3DA" stroke="#C7C1B2" stroke-width="1.5" stroke-dasharray="5 4" />
          <rect x="175" y="52" width="50" height="50" rx="4" fill="#CEC9BC" stroke="#B0AA9B" stroke-width="1.5" />
          <text x="200" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#6E6A5F">JUECES</text>
          <g transform="translate(106, 166) rotate(47)">
            <rect x="-46" y="-12" width="92" height="24" rx="4" fill="#CEC9BC" stroke="#B0AA9B" stroke-width="1.5" />
          </g>
          <g transform="translate(294, 166) rotate(-47)">
            <rect x="-46" y="-12" width="92" height="24" rx="4" fill="#CEC9BC" stroke="#B0AA9B" stroke-width="1.5" />
          </g>
          <text x="200" y="232" text-anchor="middle" font-size="12" font-weight="600" fill="#6E6A5F">Sala sin debate activo en esta ronda</text>
        </svg>
      `;
    }

    const defTeam = teamById[room.defendingTeamId];
    const atkTeam = teamById[room.attackingTeamId];
    const defSchool = schoolById[defTeam.schoolId];
    const atkSchool = schoolById[atkTeam.schoolId];

    // 1. Judges positions around the 50x50 square centered at (200, 76)
    const judgeCircles = computeJudgePositions(room.judgeIds.length).map((pos, idx) => {
      const jId = room.judgeIds[idx];
      const judge = judgeById[jId];
      const jSchool = schoolById[judge.schoolId];
      const label = judge.shortLabel;
      const tip = `${judge.name} · Juez Neutral (Color ${jSchool.colorName} Oscuro)`;
      return renderPersonCircle({
        x: pos.x,
        y: pos.y,
        r: pos.r,
        fill: jSchool.judgeColor,
        stroke: '#FFFFFF',
        label,
        role: 'judge',
        schoolId: judge.schoolId,
        tooltip: tip
      });
    }).join('');

    // 2. Defending Team 3 Debaters along outer long edge of Left Rectangular Table (106, 168), long side facing Judges (200, 77)
    const defOffsets = [-28, 0, 28]; // 1st speaker closest to Judges' table!
    const defCircles = defTeam.members.map((m, idx) => {
      const t = defOffsets[idx];
      const x = 88 + t * 0.682;
      const y = 184.8 + t * 0.731;
      const tip = `${m.name} · ${ escapeHtml(defSchool.name) } (${idx + 1}° Orador Defensor)`;
      return renderPersonCircle({
        x,
        y,
        r: 11,
        fill: defSchool.teamColor,
        stroke: '#FFFFFF',
        label: defTeam.id,
        subBadge: `${idx + 1}°`,
        role: 'debater',
        schoolId: defTeam.schoolId,
        tooltip: tip
      });
    }).join('');

    // 3. Attacking Team 3 Debaters along outer long edge of Right Rectangular Table (294, 168), long side facing Judges (200, 77)
    const atkOffsets = [28, 0, -28];
    const atkCircles = atkTeam.members.map((m, idx) => {
      const t = atkOffsets[idx];
      const x = 312 + t * 0.682;
      const y = 184.8 - t * 0.731;
      const tip = `${m.name} · ${ escapeHtml(atkSchool.name) } (${idx + 1}° Orador Atacante)`;
      return renderPersonCircle({
        x,
        y,
        r: 11,
        fill: atkSchool.teamColor,
        stroke: '#FFFFFF',
        label: atkTeam.id,
        subBadge: `${idx + 1}°`,
        role: 'debater',
        schoolId: atkTeam.schoolId,
        tooltip: tip
      });
    }).join('');

    // 4. Staff (BLACK circles #09090B): Moderator Staff (room), Defending Team Staff, Attacking Team Staff
    const modStaffIds = room.staffAllocation?.moderatorStaffIds || [];
    const defStaffIds = room.staffAllocation?.defendingStaffIds || [];
    const atkStaffIds = room.staffAllocation?.attackingStaffIds || [];

    const modStaffCircles = computeClusterPositions(modStaffIds.length, 200, 118, 18, 4).map((p, i) =>
      renderPersonCircle({
        x: p.x,
        y: p.y,
        r: p.r,
        fill: '#09090B',
        stroke: '#E5E7EB',
        label: modStaffIds[i],
        role: 'staff',
        schoolId: 0,
        tooltip: `${modStaffIds[i]} · Staff de Sala / Moderación (${room.name})`
      })
    ).join('');

    const defStaffCircles = computeClusterPositions(defStaffIds.length, 49, 228, 17, 4).map((p, i) =>
      renderPersonCircle({
        x: p.x,
        y: p.y,
        r: p.r,
        fill: '#09090B',
        stroke: '#E5E7EB',
        label: defStaffIds[i],
        role: 'staff',
        schoolId: 0,
        tooltip: `${defStaffIds[i]} · Staff asignado a Equipo ${defTeam.id}`
      })
    ).join('');

    const atkStaffCircles = computeClusterPositions(atkStaffIds.length, 351, 228, 17, 4).map((p, i) =>
      renderPersonCircle({
        x: p.x,
        y: p.y,
        r: p.r,
        fill: '#09090B',
        stroke: '#E5E7EB',
        label: atkStaffIds[i],
        role: 'staff',
        schoolId: 0,
        tooltip: `${atkStaffIds[i]} · Staff asignado a Equipo ${atkTeam.id}`
      })
    ).join('');

    return `
      <svg class="room-svg" viewBox="0 0 400 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano en vivo de ${room.name}">
        <!-- Outer Room Rectangle -->
        <rect x="4" y="4" width="392" height="256" rx="8" fill="#FAF7F0" stroke="#C9C1AE" stroke-width="1.5" />

        <!-- Sightlines showing long side of both rectangular team tables facing Judges' Square & each other -->
        <line x1="119" y1="156" x2="174" y2="104" stroke="#D2C7AE" stroke-width="1.2" stroke-dasharray="3 3" />
        <line x1="281" y1="156" x2="226" y2="104" stroke="#D2C7AE" stroke-width="1.2" stroke-dasharray="3 3" />
        <line x1="128" y1="168" x2="272" y2="168" stroke="#D9CFB6" stroke-width="1" stroke-dasharray="2.5 3.5" opacity="0.82" />

        <!-- Smaller Square Table: MESA DE JUECES (50x50 square) -->
        <rect x="175" y="52" width="50" height="50" rx="4" fill="#5C4328" stroke="#3B2916" stroke-width="1.8" />
        <text x="200" y="75" text-anchor="middle" font-size="8.5" font-weight="700" fill="#F7E7B4" letter-spacing="0.4">MESA</text>
        <text x="200" y="86" text-anchor="middle" font-size="8.5" font-weight="700" fill="#F7E7B4" letter-spacing="0.4">JUECES</text>

        <!-- Defending Team Rectangular Table (92x24, long side facing Judges' Square & angled toward opponent) -->
        <g transform="translate(106, 168) rotate(47)">
          <rect x="-46" y="-12" width="92" height="24" rx="3.5" fill="#7A5C3C" stroke="#4E3923" stroke-width="1.6" />
          <polygon points="0,-16 -3.8,-11.8 3.8,-11.8" fill="#F7E7B4" opacity="0.88" />
          <text x="0" y="2.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFF8E7">DEF · ${defTeam.id}</text>
        </g>

        <!-- Attacking Team Rectangular Table (92x24, long side facing Judges' Square & angled toward opponent) -->
        <g transform="translate(294, 168) rotate(-47)">
          <rect x="-46" y="-12" width="92" height="24" rx="3.5" fill="#7A5C3C" stroke="#4E3923" stroke-width="1.6" />
          <polygon points="0,-16 -3.8,-11.8 3.8,-11.8" fill="#F7E7B4" opacity="0.88" />
          <text x="0" y="2.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFF8E7">ATK · ${atkTeam.id}</text>
        </g>

        <!-- Team Labels -->
        <text x="20" y="114" font-size="9.5" font-weight="700" fill="${defSchool.judgeColor}">${escapeHtml(defSchool.name)} (${defTeam.id})</text>
        <text x="380" y="114" text-anchor="end" font-size="9.5" font-weight="700" fill="${atkSchool.judgeColor}">${escapeHtml(atkSchool.name)} (${atkTeam.id})</text>

        <!-- All People as Circles -->
        ${judgeCircles}
        ${modStaffCircles}
        ${defCircles}
        ${atkCircles}
        ${defStaffCircles}
        ${atkStaffCircles}
      </svg>
    `;
  }

  function computeJudgePositions(count) {
    if (count <= 0) return [];
    if (count === 2) {
      return [
        { x: 180, y: 32, r: 10.5 },
        { x: 220, y: 32, r: 10.5 }
      ];
    }
    if (count <= 4) {
      const coords = [
        { x: 156, y: 42, r: 10 },
        { x: 185, y: 30, r: 10 },
        { x: 215, y: 30, r: 10 },
        { x: 244, y: 42, r: 10 }
      ];
      return coords.slice(0, count);
    }
    if (count <= 8) {
      // Semifinal / Final+3rd jury arc around Judges' Square
      const res = [];
      for (let i = 0; i < count; i++) {
        const frac = count === 1 ? 0.5 : i / (count - 1);
        const angle = (-172 + frac * 164) * (Math.PI / 180);
        res.push({
          x: 200 + Math.cos(angle) * 66,
          y: 74 + Math.sin(angle) * 48,
          r: 9.2
        });
      }
      return res;
    }
    // 9..16 judges (Solo Grand Final full neutral jury!) -> two clean concentric jury arcs
    const innerCount = Math.ceil(count / 2);
    const outerCount = count - innerCount;
    const res = [];
    for (let i = 0; i < innerCount; i++) {
      const frac = innerCount === 1 ? 0.5 : i / (innerCount - 1);
      const angle = (-170 + frac * 160) * (Math.PI / 180);
      res.push({ x: 200 + Math.cos(angle) * 58, y: 74 + Math.sin(angle) * 40, r: 8.2 });
    }
    for (let i = 0; i < outerCount; i++) {
      const frac = outerCount === 1 ? 0.5 : i / (outerCount - 1);
      const angle = (-168 + frac * 156) * (Math.PI / 180);
      res.push({ x: 200 + Math.cos(angle) * 84, y: 76 + Math.sin(angle) * 56, r: 8.2 });
    }
    return res;
  }

  function computeClusterPositions(count, cx, cy, spacing, maxPerRow) {
    if (count <= 0) return [];
    const r = count <= 2 ? 9.2 : count <= 4 ? 8.2 : 7.4;
    const step = count <= 2 ? spacing : count <= 4 ? 15.5 : 14;
    const rows = Math.ceil(count / maxPerRow);
    const out = [];
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / maxPerRow);
      const col = i % maxPerRow;
      const inThisRow = Math.min(maxPerRow, count - row * maxPerRow);
      const x = cx + (col - (inThisRow - 1) / 2) * step;
      const y = cy + (row - (rows - 1) / 2) * (step * 0.92);
      out.push({ x, y, r });
    }
    return out;
  }

  function renderPersonCircle({ x, y, r, fill, stroke, label, role, schoolId, tooltip }) {
    const fontSize = r >= 10 ? 7.4 : r >= 8.5 ? 6.6 : 5.9;
    return `
      <g class="person-node" data-role="${role}" data-school="${schoolId}" data-tooltip="${escapeHtml(tooltip)}">
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.4" />
        <text x="${x.toFixed(1)}" y="${(y + fontSize * 0.36).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="${fontSize}" font-weight="700" fill="#FFFFFF">${escapeHtml(label)}</text>
      </g>
    `;
  }

  function bindPersonTooltips() {
    document.querySelectorAll('.person-node').forEach(el => {
      el.addEventListener('mouseenter', e => {
        const txt = el.getAttribute('data-tooltip');
        if (!txt) return;
        tooltipEl.textContent = txt;
        tooltipEl.style.display = 'block';
        positionTooltip(e);
      });
      el.addEventListener('mousemove', positionTooltip);
      el.addEventListener('mouseleave', () => {
        tooltipEl.style.display = 'none';
      });
    });
  }

  function positionTooltip(e) {
    const pad = 14;
    let left = e.clientX + pad;
    let top = e.clientY + pad;
    if (left + 250 > window.innerWidth) left = e.clientX - 250;
    if (top + 60 > window.innerHeight) top = e.clientY - 55;
    tooltipEl.style.left = `${left}px`;
    tooltipEl.style.top = `${top}px`;
  }

  function renderStandingsTable() {
    const { standings } = appData;
    standingsTbody.innerHTML = standings.map((st, idx) => {
      const isTop8 = idx < 8;
      const isCutoff = idx === 7;
      const rBadges = ['R1', 'R2', 'R3'].map(rCode => {
        const rr = st.roundResults[rCode];
        if (!rr) return `<span class="r-chip pending" title="${rCode}: Pendiente">·</span>`;
        return `<span class="r-chip ${rr.outcome === 'W' ? 'win' : 'loss'}" title="${rCode} (Sala ${rr.room}): ${rr.outcome === 'W' ? 'Victoria' : 'Derrota'} ${rr.score}–${rr.oppScore} vs ${rr.opp}">${rr.outcome}</span>`;
      }).join('');

      const diffStr = st.pointDiff > 0 ? `+${st.pointDiff}` : String(st.pointDiff);
      return `
        <tr class="${isTop8 ? 'qualified-row' : ''} ${isCutoff ? 'cutoff-row' : ''}">
          <td><span class="rank-num ${isTop8 ? 'rank-top8' : ''}">${st.rank}°</span></td>
          <td>
            <span class="team-pill">
              <span class="team-badge-circle" style="background:${st.teamColor};">${st.teamId}</span>
              <span>Eq. ${st.teamId}</span>
            </span>
          </td>
          <td style="font-size:0.75rem; color:var(--ink-secondary);">${escapeHtml(st.schoolName)}</td>
          <td><div class="round-mini-dots">${rBadges}</div></td>
          <td class="num-col">${st.played}</td>
          <td class="num-col" style="font-weight:700;">${st.wins}</td>
          <td class="num-col">${st.losses}</td>
          <td class="num-col" style="font-weight:600;">${st.pointsFor}</td>
          <td class="num-col">${diffStr}</td>
        </tr>
      `;
    }).join('');
  }

  function renderBracketAndLogs() {
    const { state, topDelegates } = appData;

    const renderStageCol = (code, title) => {
      const rd = state.rounds[code];
      if (!rd) {
        return `<div class="bracket-col"><h3>${title}</h3><p style="font-size:0.78rem; color:var(--ink-muted);">Se habilitará automáticamente al concluir la fase previa.</p></div>`;
      }
      const cards = rd.rooms.filter(r => r.active).map(r => {
        const done = r.result?.completed;
        const w = r.result?.winnerTeamId;
        return `
          <div class="bracket-match">
            <div class="bracket-match-head">
              <span>Sala ${r.roomNumber} · ${escapeHtml(r.matchLabel)}</span>
              <span>${r.judgeIds.length} Jueces · ${r.staffAllocation.allStaffIds.length} Staff</span>
            </div>
            <div class="bracket-team-line ${done && w === r.defendingTeamId ? 'winner' : ''}">
              <span>Def: Equipo ${r.defendingTeamId}</span>
              <span style="font-family:var(--font-mono);">${done ? r.result.defendingScore : '—'}</span>
            </div>
            <div class="bracket-team-line ${done && w === r.attackingTeamId ? 'winner' : ''}">
              <span>Atk: Equipo ${r.attackingTeamId}</span>
              <span style="font-family:var(--font-mono);">${done ? r.result.attackingScore : '—'}</span>
            </div>
          </div>
        `;
      }).join('');
      return `<div class="bracket-col"><h3>${title}</h3>${cards}</div>`;
    };

    bracketContainer.innerHTML =
      renderStageCol('QF', 'Cuartos de Final (4 Salas · 4 Jueces/Sala)') +
      renderStageCol('SF', 'Semifinales (2 Salas · ~8 Jueces/Sala)') +
      renderStageCol('GF', 'Fase Final (Gran Final & 3° Puesto)');

    // Movement Log
    const logs = state.movementLog || [];
    movementLogContainer.innerHTML = logs.map(item => {
      let details = '';
      if (item.movements && item.movements.teamMoves) {
        const tStr = item.movements.teamMoves
          .map(m => `Eq. ${m.teamId}: ${m.fromRoom} → ${m.toRoom} (${m.role})`)
          .join(' · ');
        details = `<div style="margin-top:0.35rem; font-size:0.74rem; color:var(--ink-secondary); line-height:1.45;">${escapeHtml(tStr)}</div>`;
      }
      return `
        <div style="padding:0.6rem 0; border-bottom:1px solid var(--border-hairline);">
          <div style="font-weight:700; font-size:0.8rem; color:var(--bg-navy);">${escapeHtml(item.summary)}</div>
          ${details}
        </div>
      `;
    }).join('');

    // Top Delegates Table
    const hasRubricData = topDelegates.some(d => d.speechesCount > 0);
    if (!hasRubricData) {
      delegatesTbody.innerHTML = `<tr><td colspan="6" style="color:var(--ink-muted); padding:1rem;">Al calificar debates usando la pestaña "Rúbrica Oficial E.L.I.T.E." (6 criterios por orador), aquí se ordenan automáticamente los candidatos a Best Delegate y First Outstanding Delegate.</td></tr>`;
    } else {
      delegatesTbody.innerHTML = topDelegates.slice(0, 12).map((d, idx) => `
        <tr>
          <td class="rank-num">${idx + 1}°</td>
          <td><strong>${escapeHtml(d.name)}</strong></td>
          <td><span class="team-badge-circle" style="background:${d.teamColor};">${d.teamId}</span> ${escapeHtml(d.schoolName)}</td>
          <td class="num-col">${d.speechesCount}</td>
          <td class="num-col" style="font-weight:700;">${d.avgPoints}</td>
          <td class="num-col">${d.totalPoints}</td>
        </tr>
      `).join('');
    }
  }

  // =========================================================================
  // Room Result & Official E.L.I.T.E. 8-Criteria Rubric Modal
  // =========================================================================
  function openRoomModal(roomNumber) {
    activeModalRoomNumber = roomNumber;
    const { state } = appData;
    const round = state.rounds[state.currentRoundCode];
    const room = round.rooms.find(r => r.roomNumber === roomNumber);
    if (!room) return;

    const teamById = Object.fromEntries(state.teams.map(t => [t.id, t]));
    const schoolById = Object.fromEntries(state.schools.map(s => [s.id, s]));
    const defTeam = teamById[room.defendingTeamId];
    const atkTeam = teamById[room.attackingTeamId];
    const defSchool = schoolById[defTeam.schoolId];
    const atkSchool = schoolById[atkTeam.schoolId];

    rubricMode = room.result?.rubric ? 'rubric' : 'quick';

    document.getElementById('room-modal-title').textContent =
      `Sala ${room.roomNumber} · ${room.matchLabel} (${defTeam.id} vs ${atkTeam.id})`;

    renderRoomModalBody(room, defTeam, atkTeam, defSchool, atkSchool);
    document.getElementById('room-modal').classList.add('open');
  }

  function renderRoomModalBody(room, defTeam, atkTeam, defSchool, atkSchool) {
    const bodyEl = document.getElementById('room-modal-body');
    const existingDef = room.result?.defendingScore ?? 90;
    const existingAtk = room.result?.attackingScore ?? 85;

    const judgeBadges = room.judgeIds.map(jId => {
      const j = appData.state.judges.find(x => x.id === jId);
      const s = j ? appData.state.schools.find(ss => ss.id === j.schoolId) : null;
      return `<span class="judge-mini-badge" style="background:${s ? s.judgeColor : '#1E293B'};">${jId} (${escapeHtml(s?.name || '')})</span>`;
    }).join(' ');

    const buildRubricSideHtml = (sideKey, team, school) => {
      const savedSide = room.result?.rubric?.[sideKey];
      const speakersHtml = team.members.map((m, idx) => {
        const sp = savedSide?.speakers?.[idx] || { clarity: 4, defense: 4, arguments: 4, understanding: 4, time: 4, presence: 4 };
        return `
          <div style="margin-top:0.65rem; padding-top:0.5rem; border-top:1px solid var(--border-hairline);">
            <strong style="font-size:0.78rem;">${idx + 1}° Orador — ${escapeHtml(m.name)} (máx 30 pts)</strong>
            <div class="criteria-grid" data-side="${sideKey}" data-speaker-idx="${idx}" data-delegate-id="${m.id}">
              <span>1. Clarity of Speech (1–5)</span><input type="number" min="1" max="5" step="0.5" data-crit="clarity" value="${sp.clarity}" />
              <span>2. Defense of Position (1–5)</span><input type="number" min="1" max="5" step="0.5" data-crit="defense" value="${sp.defense}" />
              <span>3. Quality of Arguments (1–5)</span><input type="number" min="1" max="5" step="0.5" data-crit="arguments" value="${sp.arguments}" />
              <span>4. Ease of Understanding (1–5)</span><input type="number" min="1" max="5" step="0.5" data-crit="understanding" value="${sp.understanding}" />
              <span>5. Time Management (1–5)</span><input type="number" min="1" max="5" step="0.5" data-crit="time" value="${sp.time}" />
              <span>6. Presence (1–5)</span><input type="number" min="1" max="5" step="0.5" data-crit="presence" value="${sp.presence}" />
            </div>
          </div>
        `;
      }).join('');

      const qq = savedSide?.questionQuality ?? 4;
      const aq = savedSide?.answerQuality ?? 4;

      return `
        <div class="rubric-team-box">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="team-pill">
              <span class="team-badge-circle" style="background:${school.teamColor};">${team.id}</span>
              <span>${sideKey === 'defending' ? 'Defensor' : 'Atacante'}: Equipo ${team.id} (${escapeHtml(school.name)})</span>
            </span>
          </div>
          ${speakersHtml}
          <div style="margin-top:0.65rem; padding-top:0.5rem; border-top:1px solid var(--border-strong);">
            <strong style="font-size:0.78rem;">Segmento de Preguntas y Respuestas (Handbook 3.5)</strong>
            <div class="criteria-grid">
              <span>7. Question Quality (1–5)</span><input type="number" min="1" max="5" step="0.5" id="rub-${sideKey}-qq" value="${qq}" />
              <span>8. Answer Quality (1–5)</span><input type="number" min="1" max="5" step="0.5" id="rub-${sideKey}-aq" value="${aq}" />
            </div>
          </div>
        </div>
      `;
    };

    bodyEl.innerHTML = `
      <div style="margin-bottom:0.9rem; display:flex; flex-wrap:wrap; gap:0.6rem; align-items:center; justify-content:space-between;">
        <div style="font-size:0.78rem;">
          <strong>Panel Imparcial de Jueces:</strong> ${judgeBadges}
        </div>
        <div style="display:flex; gap:0.4rem;">
          <button type="button" class="btn btn-sm ${rubricMode === 'quick' ? 'btn-navy' : 'btn-secondary'}" id="btn-mode-quick">Puntaje Rápido</button>
          <button type="button" class="btn btn-sm ${rubricMode === 'rubric' ? 'btn-navy' : 'btn-secondary'}" id="btn-mode-rubric">Rúbrica Oficial E.L.I.T.E. (8 Criterios)</button>
        </div>
      </div>

      <div style="margin-bottom:0.9rem; display:grid; grid-template-columns:110px 1fr; gap:0.5rem; align-items:center;">
        <select id="modal-room-lang" style="padding:0.42rem; border-radius:6px; border:1px solid var(--border-strong); font-weight:600;">
          <option value="EN" ${room.language === 'EN' ? 'selected' : ''}>Idioma: EN</option>
          <option value="ES" ${room.language === 'ES' ? 'selected' : ''}>Idioma: ES</option>
        </select>
        <input type="text" id="modal-room-motion" class="dictation-input" value="${escapeHtml(room.motion || '')}" placeholder="Moción / Tema del debate…" />
      </div>

      <div id="quick-score-section" class="${rubricMode === 'quick' ? '' : 'hidden'}">
        <div class="rubric-columns">
          <div class="rubric-team-box">
            <div class="quick-score-row">
              <div>
                <div style="font-size:0.74rem; color:var(--ink-muted);">EQUIPO DEFENSOR (PROPOSICIÓN)</div>
                <strong style="font-size:1rem;">Equipo ${defTeam.id} — ${escapeHtml(defSchool.name)}</strong>
              </div>
              <input type="number" step="0.5" id="quick-def-score" class="score-number-input" value="${existingDef}" />
            </div>
          </div>
          <div class="rubric-team-box">
            <div class="quick-score-row">
              <div>
                <div style="font-size:0.74rem; color:var(--ink-muted);">EQUIPO ATACANTE (OPOSICIÓN)</div>
                <strong style="font-size:1rem;">Equipo ${atkTeam.id} — ${escapeHtml(atkSchool.name)}</strong>
              </div>
              <input type="number" step="0.5" id="quick-atk-score" class="score-number-input" value="${existingAtk}" />
            </div>
          </div>
        </div>
      </div>

      <div id="full-rubric-section" class="${rubricMode === 'rubric' ? '' : 'hidden'}">
        <div class="rubric-columns">
          ${buildRubricSideHtml('defending', defTeam, defSchool)}
          ${buildRubricSideHtml('attacking', atkTeam, atkSchool)}
        </div>
      </div>
    `;

    document.getElementById('btn-mode-quick').addEventListener('click', () => {
      rubricMode = 'quick';
      renderRoomModalBody(room, defTeam, atkTeam, defSchool, atkSchool);
    });
    document.getElementById('btn-mode-rubric').addEventListener('click', () => {
      rubricMode = 'rubric';
      renderRoomModalBody(room, defTeam, atkTeam, defSchool, atkSchool);
    });
  }

  async function saveRoomModalResult() {
    const { state } = appData;
    const roundCode = state.currentRoundCode;
    const lang = document.getElementById('modal-room-lang').value;
    const motion = document.getElementById('modal-room-motion').value;

    await apiPost('/api/settings', {
      roundCode,
      roomNumber: activeModalRoomNumber,
      roomMotion: { language: lang, motion }
    });

    if (rubricMode === 'quick') {
      const defScore = Number(document.getElementById('quick-def-score').value);
      const atkScore = Number(document.getElementById('quick-atk-score').value);
      await apiPost('/api/result', {
        roundCode,
        roomNumber: activeModalRoomNumber,
        defendingScore: defScore,
        attackingScore: atkScore
      });
    } else {
      const collectSide = sideKey => {
        const grids = [...document.querySelectorAll(`.criteria-grid[data-side="${sideKey}"]`)];
        const speakers = grids.map(g => {
          const obj = { delegateId: g.getAttribute('data-delegate-id') };
          g.querySelectorAll('input[data-crit]').forEach(inp => {
            obj[inp.getAttribute('data-crit')] = Number(inp.value) || 0;
          });
          return obj;
        });
        return {
          speakers,
          questionQuality: Number(document.getElementById(`rub-${sideKey}-qq`).value) || 0,
          answerQuality: Number(document.getElementById(`rub-${sideKey}-aq`).value) || 0
        };
      };

      await apiPost('/api/result', {
        roundCode,
        roomNumber: activeModalRoomNumber,
        rubric: {
          defending: collectSide('defending'),
          attacking: collectSide('attacking')
        }
      });
    }

    closeModals();
  }

  // =========================================================================
  // Settings Modal (Rename Schools, Toggle Pairing Mode & 3rd-Place Match)
  // =========================================================================
  function openSettingsModal() {
    const { state } = appData;
    const bodyEl = document.getElementById('settings-modal-body');

    const schoolInputs = state.schools.map(s => `
      <div style="display:flex; align-items:center; gap:0.55rem;">
        <span class="swatch-pair">
          <span class="circle-dot" style="background:${s.teamColor};"></span>
          <span class="circle-dot" style="background:${s.judgeColor};"></span>
        </span>
        <span style="font-weight:700; min-width:65px; font-size:0.78rem;">Col. ${s.id}:</span>
        <input type="text" class="dictation-input school-name-input" data-school-id="${s.id}" value="${escapeHtml(s.name)}" style="padding:0.38rem 0.6rem;" />
      </div>
    `).join('');

    bodyEl.innerHTML = `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.7rem; margin-bottom:1.1rem;">
        ${schoolInputs}
      </div>
      <div style="padding-top:0.85rem; border-top:1px solid var(--border-hairline); display:flex; flex-direction:column; gap:0.65rem;">
        <label style="font-size:0.82rem; font-weight:600; display:flex; align-items:center; gap:0.5rem;">
          Modalidad de Emparejamiento en Fase Inicial (3 debates garantizados):
          <select id="setting-pairing-mode" style="padding:0.38rem; border-radius:6px; border:1px solid var(--border-strong);">
            <option value="swiss_league" ${state.pairingMode === 'swiss_league' ? 'selected' : ''}>Liga General Suiza (16 equipos — Top 8 a Cuartos)</option>
            <option value="handbook_groups" ${state.pairingMode === 'handbook_groups' ? 'selected' : ''}>4 Grupos Round-Robin + Tabla General (Handbook 3.1)</option>
          </select>
        </label>
        <label style="font-size:0.82rem; display:flex; align-items:center; gap:0.5rem; cursor:pointer;">
          <input type="checkbox" id="setting-third-place" ${state.includeThirdPlace ? 'checked' : ''} />
          Incluir Debate por el 3° Puesto en Sala 2 durante la Fase Final (Handbook Sección 3.1 y 4.1)
        </label>
      </div>
    `;

    document.getElementById('settings-modal').classList.add('open');
  }

  async function saveSettingsModal() {
    const schools = [...document.querySelectorAll('.school-name-input')].map(inp => ({
      id: Number(inp.getAttribute('data-school-id')),
      name: inp.value
    }));
    const pairingMode = document.getElementById('setting-pairing-mode').value;
    const includeThirdPlace = document.getElementById('setting-third-place').checked;
    await apiPost('/api/settings', { schools, pairingMode, includeThirdPlace });
    closeModals();
  }

  function closeModals() {
    document.getElementById('room-modal').classList.remove('open');
    document.getElementById('settings-modal').classList.remove('open');
  }

  // =========================================================================
  // Parliamentary Timer Logic
  // =========================================================================
  function initTimerUI() {
    const container = document.getElementById('timer-steps-container');
    container.innerHTML = TIMER_STAGES.map((st, idx) => `
      <button type="button" class="speaker-step-btn ${idx === timerStageIdx ? 'active' : ''}" data-stage-idx="${idx}">
        <span>${escapeHtml(st.label)}</span>
        <span style="font-family:var(--font-mono); font-weight:700;">${formatSecs(st.seconds)}</span>
      </button>
    `).join('');

    container.querySelectorAll('.speaker-step-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        stopTimer();
        timerStageIdx = Number(btn.getAttribute('data-stage-idx'));
        timerRemaining = TIMER_STAGES[timerStageIdx].seconds;
        updateTimerDisplay();
        initTimerUI();
      });
    });

    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    document.getElementById('timer-stage-title').textContent = TIMER_STAGES[timerStageIdx].label;
    document.getElementById('timer-display').textContent = formatSecs(timerRemaining);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function formatSecs(s) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  // =========================================================================
  // Event Listeners
  // =========================================================================
  document.querySelectorAll('.view-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      currentView = tab.getAttribute('data-view');
      document.querySelectorAll('.view-tab').forEach(t => t.classList.toggle('active', t === tab));
      document.getElementById('view-main').classList.toggle('hidden', currentView !== 'main');
      document.getElementById('view-bracket').classList.toggle('hidden', currentView !== 'bracket');
      document.getElementById('view-timer').classList.toggle('hidden', currentView !== 'timer');
    });
  });

  document.getElementById('dictation-form').addEventListener('submit', async e => {
    e.preventDefault();
    const inp = document.getElementById('dictation-input');
    const feedback = document.getElementById('dictation-feedback');
    const autoAdv = document.getElementById('dictation-autoadvance').checked;
    if (!inp.value.trim()) return;
    try {
      const res = await apiPost('/api/dictate', { text: inp.value, autoAdvance: autoAdv });
      const count = res.outcome.applied.length;
      const advMsg = res.outcome.advanced ? ` ¡Ronda completada! Avanzado automáticamente a ${res.outcome.advanced.nextRound.name}.` : '';
      const errMsg = res.outcome.errors.length ? ` Avisos: ${res.outcome.errors.join(' | ')}` : '';
      feedback.textContent = `✓ ${count} resultado(s) aplicado(s) en vivo y enviados a Google Drive.${advMsg}${errMsg}`;
      inp.value = '';
    } catch (err) {
      feedback.textContent = `⚠ ${err.message}`;
    }
  });

  document.getElementById('btn-simulate-round').addEventListener('click', () => {
    apiPost('/api/simulate-round', {}).catch(alertErr);
  });

  document.getElementById('btn-advance-round').addEventListener('click', () => {
    apiPost('/api/advance', {}).catch(alertErr);
  });

  document.getElementById('btn-sync-drive').addEventListener('click', async () => {
    driveStatusText.textContent = 'Google Drive: Sincronizando…';
    try {
      await apiPost('/api/sync-drive', {});
    } catch (err) {
      alertErr(err);
    }
  });

  document.getElementById('btn-open-settings').addEventListener('click', openSettingsModal);
  document.getElementById('btn-close-room-modal').addEventListener('click', closeModals);
  document.getElementById('btn-cancel-room-modal').addEventListener('click', closeModals);
  document.getElementById('btn-save-room-result').addEventListener('click', () => saveRoomModalResult().catch(alertErr));

  document.getElementById('btn-close-settings-modal').addEventListener('click', closeModals);
  document.getElementById('btn-cancel-settings').addEventListener('click', closeModals);
  document.getElementById('btn-save-settings').addEventListener('click', () => saveSettingsModal().catch(alertErr));
  document.getElementById('btn-reset-tournament').addEventListener('click', async () => {
    if (!confirm('¿Reiniciar todo el torneo a Ronda 1 (0–0)?')) return;
    await apiPost('/api/reset', { keepSchoolNames: true }).catch(alertErr);
    closeModals();
  });

  document.getElementById('btn-timer-start').addEventListener('click', () => {
    if (timerInterval) {
      stopTimer();
    } else {
      timerInterval = setInterval(() => {
        if (timerRemaining > 0) {
          timerRemaining -= 1;
          updateTimerDisplay();
        } else {
          stopTimer();
        }
      }, 1000);
    }
  });

  document.getElementById('btn-timer-reset').addEventListener('click', () => {
    stopTimer();
    timerRemaining = TIMER_STAGES[timerStageIdx].seconds;
    updateTimerDisplay();
  });

  document.getElementById('btn-timer-qa').addEventListener('click', () => {
    stopTimer();
    document.getElementById('timer-stage-title').textContent = 'Periodo de Pregunta y Respuesta (Sección 3.4)';
    timerRemaining = 45;
    document.getElementById('timer-display').textContent = formatSecs(timerRemaining);
  });

  function alertErr(err) {
    alert(err.message || String(err));
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Boot
  initTimerUI();
  connectSSE();
})();
