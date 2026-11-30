'use strict';

/**
 * E.L.I.T.E. First Edition — Tournament Continuity & Constraint Solver Engine
 * Corporación Educativa American School ("Where excellence speaks")
 *
 * Entities:
 * - 8 Colegios (1..8), each with distinct team color + darker judge color
 * - 16 Equipos (1A, 1B .. 8A, 8B), 3 debatientes per team = 48 debatientes
 * - 16 Jueces (J1.1, J1.2 .. J8.1, J8.2), 2 per colegio
 * - 24 Staff (S1 .. S24), represented in black
 * - 8 Salas de Debate (Sala 1 .. Sala 8)
 *
 * Hard Invariants:
 * 1. Teams from the same school NEVER debate each other in Group Stage (and avoided in Elimination brackets whenever mathematically possible).
 * 2. No repeat matchups during the 3 guaranteed Group/League rounds.
 * 3. A Judge NEVER judges a debate involving a team from their own school (0% tolerance across all phases).
 * 4. All 16 Judges and all 24 Staff remain accounted for in Quarterfinals, Semifinals, and Finals, distributed evenly across active rooms (with conflicted judges in Neutral Objectivity Reserve if every active room contains their school).
 */

const SCHOOL_PALETTES = [
  { id: 1, code: 'LC', name: 'Liceo de Cervantes',   colorName: 'Morado',          teamColor: '#7C3AED', teamLight: '#EDE9FE', judgeColor: '#4C1D95', textOnTeam: '#FFFFFF' },
  { id: 2, code: 'RR', name: 'Colegio Real Royal',   colorName: 'Rojo',            teamColor: '#DC2626', teamLight: '#FEE2E2', judgeColor: '#7F1D1D', textOnTeam: '#FFFFFF' },
  { id: 3, code: 'AC', name: 'Aspaen Los Corales',   colorName: 'Naranja Coral',   teamColor: '#EA580C', teamLight: '#FFEDD5', judgeColor: '#9A3412', textOnTeam: '#FFFFFF' },
  { id: 4, code: 'BI', name: 'British Int. School',  colorName: 'Fucsia',          teamColor: '#DB2777', teamLight: '#FCE7F3', judgeColor: '#831843', textOnTeam: '#FFFFFF' },
  { id: 5, code: 'CA', name: 'Colegio Alemán',       colorName: 'Amarillo Oro',    teamColor: '#EAB308', teamLight: '#FEF9C3', judgeColor: '#854D0E', textOnTeam: '#141C26' },
  { id: 6, code: 'AI', name: 'Altamira Int. School', colorName: 'Verde Esmeralda', teamColor: '#16A34A', teamLight: '#DCFCE7', judgeColor: '#14532D', textOnTeam: '#FFFFFF' },
  { id: 7, code: 'MM', name: 'Colegio Marymount',    colorName: 'Turquesa',        teamColor: '#0891B2', teamLight: '#CFFAFE', judgeColor: '#164E63', textOnTeam: '#FFFFFF' },
  { id: 8, code: 'AS', name: 'American School',      colorName: 'Azul Rey',        teamColor: '#2563EB', teamLight: '#DBEAFE', judgeColor: '#1E3A8A', textOnTeam: '#FFFFFF' },
];

const COLISEUM_ROOMS = [
  { roomNumber: 1, roman: 'I',    name: 'Coliseo de Roma',        subtitle: 'Anfiteatro Flavio', keyword: 'roma|coliseo|flavio' },
  { roomNumber: 2, roman: 'II',   name: 'Arena de Verona',        subtitle: 'Italia',            keyword: 'verona' },
  { roomNumber: 3, roman: 'III',  name: 'Anfiteatro de El Djem',  subtitle: 'Túnez',             keyword: 'djem|el djem' },
  { roomNumber: 4, roman: 'IV',   name: 'Arena de Nîmes',         subtitle: 'Francia',           keyword: 'nimes|nîmes' },
  { roomNumber: 5, roman: 'V',    name: 'Anfiteatro de Pula',     subtitle: 'Croacia',           keyword: 'pula' },
  { roomNumber: 6, roman: 'VI',   name: 'Anfiteatro de Pompeya',  subtitle: 'Italia',            keyword: 'pompeya|pompeii' },
  { roomNumber: 7, roman: 'VII',  name: 'Arena de Arlés',         subtitle: 'Francia',           keyword: 'arles|arlés' },
  { roomNumber: 8, roman: 'VIII', name: 'Anfiteatro de Capua',    subtitle: 'Italia',            keyword: 'capua' }
];

const ROUND_ORDER = ['R1', 'R2', 'R3', 'QF', 'SF', 'GF'];

const ROUND_META = {
  R1: { code: 'R1', name: 'Fase de Grupos — Ronda 1', shortName: 'Ronda 1', stage: 'group', activeRooms: 8, defaultLangPattern: 'alternating' },
  R2: { code: 'R2', name: 'Fase de Grupos — Ronda 2', shortName: 'Ronda 2', stage: 'group', activeRooms: 8, defaultLangPattern: 'inverse' },
  R3: { code: 'R3', name: 'Fase de Grupos — Ronda 3', shortName: 'Ronda 3', stage: 'group', activeRooms: 8, defaultLangPattern: 'alternating' },
  QF: { code: 'QF', name: 'Cuartos de Final (Top 8)', shortName: 'Cuartos', stage: 'elimination', activeRooms: 4, defaultLangPattern: 'alternating' },
  SF: { code: 'SF', name: 'Semifinales',              shortName: 'Semifinales', stage: 'elimination', activeRooms: 2, defaultLangPattern: 'alternating' },
  GF: { code: 'GF', name: 'Gran Final E.L.I.T.E.',    shortName: 'Gran Final', stage: 'elimination', activeRooms: 1, defaultLangPattern: 'bilingual' },
};

const DEFAULT_MOTIONS = {
  R1: {
    EN: 'This House believes that artificial intelligence poses a greater risk than benefit to academic integrity.',
    ES: 'Esta Cámara considera que el crecimiento económico debe subordinarse estrictamente a los límites planetarios.'
  },
  R2: {
    EN: 'This House would make voting mandatory in all democratic elections.',
    ES: 'Esta Cámara prohibiría el uso de algoritmos de recomendación personalizada para menores de edad.'
  },
  R3: {
    EN: 'This House believes that developing nations should prioritize industrial sovereignty over free-trade agreements.',
    ES: 'Esta Cámara considera que la educación bilingüe obligatoria reduce la desigualdad estructural.'
  },
  QF: {
    EN: 'This House would grant legal personhood and constitutional rights to major ecosystems.',
    ES: 'Esta Cámara considera que los tribunales internacionales deben tener jurisdicción vinculante sobre crímenes ambientales.'
  },
  SF: {
    EN: 'This House believes that meritocracy in modern education is an illusion that legitimizes privilege.',
    ES: 'Esta Cámara considera que la neutralidad tecnológica es moralmente insostenible en el siglo XXI.'
  },
  GF: {
    EN: 'This House believes that objective truth in public discourse requires institutional regulation of digital platforms.',
    ES: 'Esta Cámara considera que la desobediencia civil pacífica es el motor indispensable del progreso democrático.'
  }
};

function createInitialState(options = {}) {
  const schools = SCHOOL_PALETTES.map(s => ({ ...s }));
  const teams = [];
  const judges = [];

  // Assign each team also a balanced 4-group tag (A, B, C, D) where no group shares a school,
  // supporting both Unified 16-Team League Mode (default) and 4-Group Round-Robin Mode (Handbook 3.1).
  // Group A: 1A, 2A, 3A, 4A | Group B: 5A, 6A, 7A, 8A | Group C: 1B, 2B, 5B, 6B | Group D: 3B, 4B, 7B, 8B
  const groupAssignment = {
    '1A': 'A', '2A': 'A', '3A': 'A', '4A': 'A',
    '5A': 'B', '6A': 'B', '7A': 'B', '8A': 'B',
    '1B': 'C', '2B': 'C', '5B': 'C', '6B': 'C',
    '3B': 'D', '4B': 'D', '7B': 'D', '8B': 'D',
  };

  for (const school of schools) {
    for (const suffix of ['A', 'B']) {
      const teamId = `${school.id}${suffix}`;
      const displayCode = `${school.code}-${suffix}`;
      teams.push({
        id: teamId,
        code: displayCode,
        name: `Equipo ${displayCode}`,
        schoolId: school.id,
        suffix,
        group: groupAssignment[teamId],
        members: [1, 2, 3].map(idx => ({
          id: `${teamId}-${idx}`,
          name: `Delegado ${idx} del Equipo ${suffix} · ${school.name}`,
          teamId,
          schoolId: school.id,
          speakerOrder: idx
        }))
      });
    }
    for (const jIdx of [1, 2]) {
      const judgeId = `J${school.id}.${jIdx}`;
      judges.push({
        id: judgeId,
        code: `${school.code}-J${jIdx}`,
        shortLabel: school.code,
        name: `Juez ${school.code}-${jIdx} (${school.name})`,
        schoolId: school.id,
        index: jIdx
      });
    }
  }

  const staff = Array.from({ length: 24 }, (_, idx) => ({
    id: `S${idx + 1}`,
    shortLabel: `S${idx + 1}`,
    name: `Staff ${idx + 1}`,
    index: idx + 1
  }));

  const state = {
    version: 1,
    tournamentName: 'E.L.I.T.E. First Edition 2026',
    organization: 'Corporación Educativa American School',
    motto: 'Where excellence speaks',
    pairingMode: options.pairingMode || 'swiss_league', // 'swiss_league' (16-team Liga) or 'handbook_groups' (4 groups of 4, unified 16-team table)
    includeThirdPlace: options.includeThirdPlace !== undefined ? options.includeThirdPlace : false,
    scheduleControl: {
      mode: 'auto',
      offsetMinutes: 0,
      manualBlockId: null
    },
    currentRoundCode: 'R1',
    updatedAt: new Date().toISOString(),
    lastActionSummary: 'Torneo inicializado — Ronda 1 generada sin conflictos de colegio.',
    driveSync: {
      enabled: true,
      folderId: null,
      docId: null,
      docUrl: null,
      stateFileId: null,
      lastSyncedAt: null,
      status: 'pending'
    },
    schools,
    teams,
    judges,
    staff,
    rounds: {},
    movementLog: []
  };

  // Generate Round 1 automatically
  state.rounds.R1 = generateRound(state, 'R1');
  state.movementLog.push({
    timestamp: state.updatedAt,
    roundCode: 'R1',
    summary: 'Distribución inicial de Ronda 1: 16 equipos en 8 salas, 2 jueces neutrales por sala y 3 staff por debate (24 total).'
  });

  return state;
}

/**
 * Compute full 16-team standings from completed group-stage debates (R1, R2, R3)
 * and track elimination progression (QF, SF, GF).
 */
function computeStandings(state) {
  const statsMap = {};
  const delegateStats = {};

  for (const team of state.teams) {
    const school = state.schools.find(s => s.id === team.schoolId);
    statsMap[team.id] = {
      teamId: team.id,
      teamName: team.name,
      schoolId: team.schoolId,
      schoolName: school ? school.name : `Colegio ${team.schoolId}`,
      teamColor: school ? school.teamColor : '#2563EB',
      judgeColor: school ? school.judgeColor : '#1E3A8A',
      group: team.group,
      played: 0,
      wins: 0,
      losses: 0,
      pointsFor: 0,
      pointsAgainst: 0,
      pointDiff: 0,
      avgScore: 0,
      opponents: [],
      defendingCount: 0,
      attackingCount: 0,
      enCount: 0,
      esCount: 0,
      roundResults: { R1: null, R2: null, R3: null },
      eliminationStatus: 'En Fase de Liga',
      totalTournamentPoints: 0,
      totalTournamentMatches: 0
    };
    for (const member of team.members) {
      delegateStats[member.id] = {
        delegateId: member.id,
        name: member.name,
        teamId: team.id,
        schoolId: team.schoolId,
        schoolName: school ? school.name : `Colegio ${team.schoolId}`,
        teamColor: school ? school.teamColor : '#2563EB',
        speechesCount: 0,
        totalPoints: 0,
        avgPoints: 0
      };
    }
  }

  // Group Stage Rounds (R1, R2, R3) determine League Table rankings
  for (const rCode of ['R1', 'R2', 'R3']) {
    const round = state.rounds[rCode];
    if (!round) continue;
    for (const room of round.rooms) {
      if (!room.active || !room.defendingTeamId || !room.attackingTeamId) continue;
      const def = statsMap[room.defendingTeamId];
      const atk = statsMap[room.attackingTeamId];
      if (!def || !atk) continue;

      def.opponents.push(atk.teamId);
      atk.opponents.push(def.teamId);
      def.defendingCount += 1;
      atk.attackingCount += 1;
      if (room.language === 'EN') { def.enCount++; atk.enCount++; }
      else { def.esCount++; atk.esCount++; }

      if (room.result && room.result.completed) {
        const defScore = Number(room.result.defendingScore) || 0;
        const atkScore = Number(room.result.attackingScore) || 0;
        const winnerId = room.result.winnerTeamId || (defScore >= atkScore ? def.teamId : atk.teamId);

        def.played += 1;
        atk.played += 1;
        def.pointsFor = round2(def.pointsFor + defScore);
        def.pointsAgainst = round2(def.pointsAgainst + atkScore);
        atk.pointsFor = round2(atk.pointsFor + atkScore);
        atk.pointsAgainst = round2(atk.pointsAgainst + defScore);

        def.totalTournamentPoints = round2(def.totalTournamentPoints + defScore);
        atk.totalTournamentPoints = round2(atk.totalTournamentPoints + atkScore);
        def.totalTournamentMatches += 1;
        atk.totalTournamentMatches += 1;

        if (winnerId === def.teamId) {
          def.wins += 1;
          atk.losses += 1;
          def.roundResults[rCode] = { outcome: 'W', score: defScore, oppScore: atkScore, opp: atk.teamId, room: room.roomNumber };
          atk.roundResults[rCode] = { outcome: 'L', score: atkScore, oppScore: defScore, opp: def.teamId, room: room.roomNumber };
        } else {
          atk.wins += 1;
          def.losses += 1;
          atk.roundResults[rCode] = { outcome: 'W', score: atkScore, oppScore: defScore, opp: def.teamId, room: room.roomNumber };
          def.roundResults[rCode] = { outcome: 'L', score: defScore, oppScore: atkScore, opp: atk.teamId, room: room.roomNumber };
        }

        accumulateDelegateScores(room.result, delegateStats);
      }
    }
  }

  // Also accumulate individual delegate stats & elimination badges from QF, SF, GF
  for (const rCode of ['QF', 'SF', 'GF']) {
    const round = state.rounds[rCode];
    if (!round) continue;
    for (const room of round.rooms) {
      if (!room.active || !room.defendingTeamId || !room.attackingTeamId) continue;
      const def = statsMap[room.defendingTeamId];
      const atk = statsMap[room.attackingTeamId];
      if (!def || !atk) continue;

      const labelMap = {
        QF: 'Cuartofinalista',
        SF: 'Semifinalista',
        GF: room.matchType === 'third_place' ? 'Disputa 3° Puesto' : 'Finalista'
      };
      def.eliminationStatus = labelMap[rCode];
      atk.eliminationStatus = labelMap[rCode];

      if (room.result && room.result.completed) {
        const defScore = Number(room.result.defendingScore) || 0;
        const atkScore = Number(room.result.attackingScore) || 0;
        const winnerId = room.result.winnerTeamId || (defScore >= atkScore ? def.teamId : atk.teamId);
        const loserId = winnerId === def.teamId ? atk.teamId : def.teamId;

        def.totalTournamentPoints = round2(def.totalTournamentPoints + defScore);
        atk.totalTournamentPoints = round2(atk.totalTournamentPoints + atkScore);
        def.totalTournamentMatches += 1;
        atk.totalTournamentMatches += 1;

        if (rCode === 'QF') {
          statsMap[winnerId].eliminationStatus = 'Clasificado a Semis';
          statsMap[loserId].eliminationStatus = 'Eliminado en Cuartos';
        } else if (rCode === 'SF') {
          statsMap[winnerId].eliminationStatus = 'Clasificado a Final';
          statsMap[loserId].eliminationStatus = state.includeThirdPlace ? 'Al 3° Puesto' : 'Semifinalista';
        } else if (rCode === 'GF') {
          if (room.matchType === 'third_place') {
            statsMap[winnerId].eliminationStatus = '3° Lugar (Bronce)';
            statsMap[loserId].eliminationStatus = '4° Lugar';
          } else {
            statsMap[winnerId].eliminationStatus = 'CAMPEÓN E.L.I.T.E.';
            statsMap[loserId].eliminationStatus = 'Subcampeón (2°)';
          }
        }
        accumulateDelegateScores(room.result, delegateStats);
      }
    }
  }

  for (const st of Object.values(statsMap)) {
    st.pointDiff = round2(st.pointsFor - st.pointsAgainst);
    st.avgScore = st.played > 0 ? round2(st.pointsFor / st.played) : 0;
  }

  // Sort 16 teams for General League Table:
  // If handbook_groups mode is selected and group stage is complete, ensure top 2 of each group rank inside Top 8,
  // otherwise pure Swiss League ranking: Wins DESC -> PointsFor DESC -> PointDiff DESC -> TeamId ASC
  const standings = Object.values(statsMap).sort((a, b) => {
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.pointsFor !== a.pointsFor) return b.pointsFor - a.pointsFor;
    if (b.pointDiff !== a.pointDiff) return b.pointDiff - a.pointDiff;
    return a.teamId.localeCompare(b.teamId, undefined, { numeric: true });
  });

  if (state.pairingMode === 'handbook_groups') {
    // Rank 1st of each group (4 teams), then 2nd of each group (4 teams) = Top 8, then 3rd, then 4th
    const byGroup = { A: [], B: [], C: [], D: [] };
    for (const s of standings) byGroup[s.group].push(s);
    const tierOrder = [];
    for (let pos = 0; pos < 4; pos++) {
      const tier = ['A', 'B', 'C', 'D'].map(g => byGroup[g][pos]).filter(Boolean);
      tier.sort((a, b) => (b.wins - a.wins) || (b.pointsFor - a.pointsFor) || (b.pointDiff - a.pointDiff));
      tierOrder.push(...tier);
    }
    standings.splice(0, standings.length, ...tierOrder);
  }

  const r3Done = isRoundCompleted(state.rounds.R3);
  standings.forEach((st, idx) => {
    st.rank = idx + 1;
    st.qualifiesTop8 = idx < 8;
    if (r3Done && !state.rounds.QF) {
      st.eliminationStatus = idx < 8 ? 'Clasificado a Cuartos (Top 8)' : 'Eliminado en Fase de Grupos';
    } else if (r3Done && idx >= 8 && st.eliminationStatus === 'En Fase de Liga') {
      st.eliminationStatus = 'Eliminado en Fase de Grupos';
    }
  });

  const topDelegates = Object.values(delegateStats)
    .map(d => ({
      ...d,
      avgPoints: d.speechesCount > 0 ? round2(d.totalPoints / d.speechesCount) : 0
    }))
    .sort((a, b) => (b.avgPoints - a.avgPoints) || (b.totalPoints - a.totalPoints) || a.delegateId.localeCompare(b.delegateId));

  return { standings, topDelegates };
}

function accumulateDelegateScores(result, delegateStats) {
  if (!result || !result.rubric) return;
  for (const side of ['defending', 'attacking']) {
    const sideRubric = result.rubric[side];
    if (!sideRubric || !Array.isArray(sideRubric.speakers)) continue;
    for (const sp of sideRubric.speakers) {
      if (sp.delegateId && delegateStats[sp.delegateId]) {
        const sum6 = ['clarity', 'defense', 'arguments', 'understanding', 'time', 'presence']
          .reduce((acc, k) => acc + (Number(sp[k]) || 0), 0);
        if (sum6 > 0) {
          delegateStats[sp.delegateId].speechesCount += 1;
          delegateStats[sp.delegateId].totalPoints = round2(delegateStats[sp.delegateId].totalPoints + sum6);
        }
      }
    }
  }
}

function isRoundCompleted(round) {
  if (!round || !Array.isArray(round.rooms)) return false;
  const activeRooms = round.rooms.filter(r => r.active);
  if (activeRooms.length === 0) return false;
  return activeRooms.every(r => r.result && r.result.completed);
}

/**
 * Generate a tournament round (R1, R2, R3, QF, SF, GF) respecting all school, rematch,
 * judge objectivity, and staff distribution rules.
 */
function generateRound(state, roundCode) {
  const meta = ROUND_META[roundCode];
  if (!meta) throw new Error(`Código de ronda desconocido: ${roundCode}`);

  const { standings } = computeStandings(state);
  const statsById = Object.fromEntries(standings.map(s => [s.teamId, s]));

  let matchups = []; // Array of { defendingTeamId, attackingTeamId, matchLabel, matchType }

  if (roundCode === 'R1' || roundCode === 'R2' || roundCode === 'R3') {
    matchups = pairGroupStage(state, roundCode, standings, statsById);
  } else if (roundCode === 'QF') {
    const top8 = standings.slice(0, 8);
    matchups = pairQuarterfinals(top8, statsById);
  } else if (roundCode === 'SF') {
    const qfRound = state.rounds.QF;
    if (!isRoundCompleted(qfRound)) {
      throw new Error('Deben completarse los 4 debates de Cuartos de Final antes de generar las Semifinales.');
    }
    matchups = pairSemifinals(qfRound, statsById);
  } else if (roundCode === 'GF') {
    const sfRound = state.rounds.SF;
    if (!isRoundCompleted(sfRound)) {
      throw new Error('Deben completarse las Semifinales antes de generar la Gran Final.');
    }
    matchups = pairFinals(sfRound, state.includeThirdPlace, statsById);
  }

  const activeCount = matchups.length;

  // Assign Judges (all 16 judges distributed evenly across active rooms with 0 school conflict!)
  const previousJudgePairHistory = collectJudgeHistory(state, roundCode);
  const { roomJudges, neutralReserveJudges } = assignJudgesConflictFree(
    state.judges,
    state.teams,
    matchups,
    previousJudgePairHistory
  );

  // Assign all 24 Staff evenly across active rooms (rotating slightly per round for variety)
  const roundIdx = ROUND_ORDER.indexOf(roundCode);
  const roomStaffAllocations = assignStaffAcrossRooms(state.staff, activeCount, roundIdx);

  // Build all 8 rooms (Coliseos I..VIII)
  const rooms = [];
  for (let i = 0; i < 8; i++) {
    const roomNumber = i + 1;
    const coliseum = COLISEUM_ROOMS[i];
    if (i < activeCount) {
      const m = matchups[i];
      const lang = pickRoomLanguage(roundCode, i, m, statsById);
      const motion = (DEFAULT_MOTIONS[roundCode] && DEFAULT_MOTIONS[roundCode][lang]) || '';
      rooms.push({
        roomNumber,
        roman: coliseum.roman,
        roomId: `SALA-${roomNumber}`,
        name: coliseum.name,
        active: true,
        matchLabel: m.matchLabel || `${meta.shortName} · Debate ${roomNumber}`,
        matchType: m.matchType || meta.stage,
        language: lang,
        motion,
        defendingTeamId: m.defendingTeamId,
        attackingTeamId: m.attackingTeamId,
        judgeIds: roomJudges[i] || [],
        staffAllocation: roomStaffAllocations[i],
        result: {
          completed: false,
          defendingScore: null,
          attackingScore: null,
          winnerTeamId: null,
          notes: '',
          rubric: null,
          recordedAt: null
        }
      });
    } else {
      rooms.push({
        roomNumber,
        roman: coliseum.roman,
        roomId: `SALA-${roomNumber}`,
        name: coliseum.name,
        active: false,
        matchLabel: 'Coliseo cerrado en esta fase',
        matchType: 'inactive',
        language: null,
        motion: '',
        defendingTeamId: null,
        attackingTeamId: null,
        judgeIds: [],
        staffAllocation: { moderatorStaffIds: [], defendingStaffIds: [], attackingStaffIds: [], allStaffIds: [] },
        result: null
      });
    }
  }

  const roundObj = {
    code: roundCode,
    name: meta.name,
    shortName: meta.shortName,
    stage: meta.stage,
    activeRoomCount: activeCount,
    generatedAt: new Date().toISOString(),
    neutralReserveJudgeIds: neutralReserveJudges,
    rooms
  };

  roundObj.audit = auditRoundConstraints(roundObj, state);
  return roundObj;
}

/**
 * Pair 16 teams for Group Stage (R1, R2, R3):
 * - If pairingMode === 'handbook_groups': exact round-robin within Groups A, B, C, D (where no group has two teams from same school).
 * - If pairingMode === 'swiss_league' (default):
 *   - R1: clean cross-school pairing (1A vs 2B, 2A vs 3B, ..., 8A vs 1B)
 *   - R2 & R3: Swiss pairing sorted by current Standings (Wins, Points) with backtracking so:
 *     1) NEVER same school (team1.schoolId !== team2.schoolId)
 *     2) NEVER repeat opponent from previous rounds
 */
function pairGroupStage(state, roundCode, standings, statsById) {
  const teamById = Object.fromEntries(state.teams.map(t => [t.id, t]));

  if (state.pairingMode === 'handbook_groups') {
    const groups = { A: [], B: [], C: [], D: [] };
    for (const t of state.teams) groups[t.group].push(t.id);
    // Round-robin schedule for 4 items [0,1,2,3]:
    // R1: (0,1), (2,3) | R2: (0,2), (1,3) | R3: (0,3), (1,2)
    const rrIndex = { R1: [[0, 1], [2, 3]], R2: [[0, 2], [1, 3]], R3: [[0, 3], [1, 2]] }[roundCode];
    const pairs = [];
    for (const gKey of ['A', 'B', 'C', 'D']) {
      const gTeams = groups[gKey];
      for (const [i1, i2] of rrIndex) {
        const [defId, atkId] = orientPositions(gTeams[i1], gTeams[i2], statsById);
        pairs.push({
          defendingTeamId: defId,
          attackingTeamId: atkId,
          matchLabel: `Grupo ${gKey} · ${roundCode}`,
          matchType: 'group'
        });
      }
    }
    return pairs;
  }

  // Default: 16-Team Swiss Liga Mode
  if (roundCode === 'R1') {
    const r1Pairs = [
      ['1A', '2B'],
      ['2A', '3B'],
      ['3A', '4B'],
      ['4A', '5B'],
      ['5A', '6B'],
      ['6A', '7B'],
      ['7A', '8B'],
      ['8A', '1B']
    ];
    return r1Pairs.map(([t1, t2], idx) => ({
      defendingTeamId: t1,
      attackingTeamId: t2,
      matchLabel: `Liga Ronda 1 · Debate ${idx + 1}`,
      matchType: 'group'
    }));
  }

  // Gather prior opponents strictly from earlier rounds before roundCode
  const priorOpponents = {};
  for (const t of state.teams) priorOpponents[t.id] = new Set();
  for (const prevCode of ['R1', 'R2', 'R3']) {
    if (prevCode === roundCode) break;
    const prevRound = state.rounds[prevCode];
    if (!prevRound) continue;
    for (const r of prevRound.rooms) {
      if (r.active && r.defendingTeamId && r.attackingTeamId) {
        priorOpponents[r.defendingTeamId].add(r.attackingTeamId);
        priorOpponents[r.attackingTeamId].add(r.defendingTeamId);
      }
    }
  }

  const orderedIds = standings.map(s => s.teamId);
  const used = new Set();
  const solution = [];

  function backtrack() {
    if (solution.length === 8) return true;
    const firstId = orderedIds.find(id => !used.has(id));
    used.add(firstId);
    const t1 = teamById[firstId];

    for (const secondId of orderedIds) {
      if (used.has(secondId)) continue;
      const t2 = teamById[secondId];
      if (t1.schoolId === t2.schoolId) continue; // HARD RULE: never same school
      if (priorOpponents[firstId].has(secondId)) continue; // HARD RULE: no rematch in group stage

      used.add(secondId);
      solution.push([firstId, secondId]);
      if (backtrack()) return true;
      solution.pop();
      used.delete(secondId);
    }

    used.delete(firstId);
    return false;
  }

  if (!backtrack()) {
    throw new Error(`No se encontró emparejamiento válido para ${roundCode}`);
  }

  return solution.map(([id1, id2], idx) => {
    const [defId, atkId] = orientPositions(id1, id2, statsById);
    return {
      defendingTeamId: defId,
      attackingTeamId: atkId,
      matchLabel: `Liga ${ROUND_META[roundCode].shortName} · Debate ${idx + 1}`,
      matchType: 'group'
    };
  });
}

function orientPositions(id1, id2, statsById) {
  const s1 = statsById[id1];
  const s2 = statsById[id2];
  if (!s1 || !s2) return [id1, id2];
  // Give Defending role to whichever team has defended fewer times so far
  const diff1 = s1.defendingCount - s1.attackingCount;
  const diff2 = s2.defendingCount - s2.attackingCount;
  return diff1 <= diff2 ? [id1, id2] : [id2, id1];
}

/**
 * Pair Top 8 teams for Quarterfinals:
 * Standard seeded bracket: (1 vs 8), (4 vs 5), (2 vs 7), (3 vs 6),
 * with automatic swap of lower seeds (5..8) if any matchup accidentally pairs two teams from the same school!
 */
function pairQuarterfinals(top8, statsById) {
  const highSeeds = [top8[0], top8[3], top8[1], top8[2]]; // #1, #4, #2, #3
  const lowSeedsDefault = [top8[7], top8[4], top8[6], top8[5]]; // #8, #5, #7, #6

  let bestPerm = lowSeedsDefault;
  const perms = permutations(lowSeedsDefault);
  // Prefer default seeded order if 0 same-school clashes; otherwise pick minimum-perturbation clash-free permutation
  for (const perm of perms) {
    const clashes = perm.reduce((acc, low, idx) => acc + (low.schoolId === highSeeds[idx].schoolId ? 1 : 0), 0);
    if (clashes === 0) {
      bestPerm = perm;
      break;
    }
  }

  const labels = ['Cuartos de Final · Llave 1', 'Cuartos de Final · Llave 2', 'Cuartos de Final · Llave 3', 'Cuartos de Final · Llave 4'];
  return highSeeds.map((high, idx) => {
    const low = bestPerm[idx];
    const [defId, atkId] = orientPositions(high.teamId, low.teamId, statsById);
    return {
      defendingTeamId: defId,
      attackingTeamId: atkId,
      matchLabel: `${labels[idx]} (#${high.rank} vs #${low.rank})`,
      matchType: 'quarterfinal'
    };
  });
}

/**
 * Pair 4 Quarterfinal winners into 2 Semifinals (avoiding same-school clash if cross-pairing prevents it).
 */
function pairSemifinals(qfRound, statsById) {
  const winners = qfRound.rooms
    .filter(r => r.active)
    .map(r => r.result.winnerTeamId);

  if (winners.length !== 4 || winners.some(w => !w)) {
    throw new Error('Se requieren exactamente 4 ganadores de Cuartos de Final.');
  }

  const schoolOf = id => statsById[id] ? statsById[id].schoolId : null;
  // Option 1: (W1 vs W2) and (W3 vs W4)
  // Option 2: (W1 vs W3) and (W2 vs W4)
  // Option 3: (W1 vs W4) and (W2 vs W3)
  const candidates = [
    [[winners[0], winners[1]], [winners[2], winners[3]]],
    [[winners[0], winners[2]], [winners[1], winners[3]]],
    [[winners[0], winners[3]], [winners[1], winners[2]]]
  ];

  let chosen = candidates[0];
  for (const cand of candidates) {
    const clashes = cand.reduce((acc, [a, b]) => acc + (schoolOf(a) === schoolOf(b) ? 1 : 0), 0);
    if (clashes === 0) {
      chosen = cand;
      break;
    }
  }

  return chosen.map(([a, b], idx) => {
    const [defId, atkId] = orientPositions(a, b, statsById);
    return {
      defendingTeamId: defId,
      attackingTeamId: atkId,
      matchLabel: `Semifinal ${idx + 1}`,
      matchType: 'semifinal'
    };
  });
}

/**
 * Pair Grand Final (Sala 1) and optionally Third-Place Playoff (Sala 2, per Handbook 3.1 & 4.1).
 */
function pairFinals(sfRound, includeThirdPlace, statsById) {
  const sfRooms = sfRound.rooms.filter(r => r.active);
  const winners = [];
  const losers = [];
  for (const r of sfRooms) {
    const w = r.result.winnerTeamId;
    const l = w === r.defendingTeamId ? r.attackingTeamId : r.defendingTeamId;
    winners.push(w);
    losers.push(l);
  }

  const [gfDef, gfAtk] = orientPositions(winners[0], winners[1], statsById);
  const matches = [
    {
      defendingTeamId: gfDef,
      attackingTeamId: gfAtk,
      matchLabel: 'GRAN FINAL E.L.I.T.E.',
      matchType: 'grand_final'
    }
  ];

  if (includeThirdPlace && losers.length === 2) {
    const [tpDef, tpAtk] = orientPositions(losers[0], losers[1], statsById);
    matches.push({
      defendingTeamId: tpDef,
      attackingTeamId: tpAtk,
      matchLabel: 'Definición 3° Puesto (Playoff)',
      matchType: 'third_place'
    });
  }

  return matches;
}

/**
 * Assign all 16 Judges across M active rooms with ZERO same-school conflicts!
 * - Group Stage (8 rooms): exactly 2 judges per room (16 total).
 * - Quarterfinals (4 rooms): exactly 4 judges per room (16 total).
 * - Semifinals (2 rooms): 8 judges per room (16 total), or 7+7 if a school has teams in BOTH rooms (its 2 judges go to Neutral Objectivity Reserve).
 * - Grand Final + 3rd Place (2 rooms): 8+8 (or 7+7 if a school is in both rooms).
 * - Solo Grand Final (1 room): all 12 or 14 non-conflicted judges in Sala 1; the 2 or 4 finalist school judges in Neutral Objectivity Reserve.
 */
function assignJudgesConflictFree(judges, teams, matchups, judgeHistory) {
  const M = matchups.length;
  const teamSchool = Object.fromEntries(teams.map(t => [t.id, t.schoolId]));
  const roomSchools = matchups.map(m => new Set([
    teamSchool[m.defendingTeamId],
    teamSchool[m.attackingTeamId]
  ]));

  const eligibleJudges = [];
  const neutralReserveJudges = [];

  for (const judge of judges) {
    const validRooms = [];
    for (let r = 0; r < M; r++) {
      if (!roomSchools[r].has(judge.schoolId)) {
        validRooms.push(r);
      }
    }
    if (validRooms.length === 0) {
      // Every active room contains a team from this judge's school -> Neutral Reserve to preserve 100% objectivity
      neutralReserveJudges.push(judge.id);
    } else {
      eligibleJudges.push({ judge, validRooms });
    }
  }

  // Sort most-constrained judges first (fewest valid rooms) so backtracking finds balanced solution immediately
  eligibleJudges.sort((a, b) => a.validRooms.length - b.validRooms.length);

  const totalEligible = eligibleJudges.length;
  const baseCap = Math.floor(totalEligible / M);
  const extra = totalEligible % M;

  // First try tight capacities [ceil, floor] so rooms are maximally balanced (e.g. 2 each, 4 each, 8 each, or 7+7)
  const trySolveWithMaxCap = maxCap => {
    const buckets = Array.from({ length: M }, () => []);
    const schoolCountInRoom = Array.from({ length: M }, () => ({}));

    function backtrack(idx) {
      if (idx === totalEligible) return true;
      const { judge, validRooms } = eligibleJudges[idx];

      // Order candidate rooms by: fewest current judges -> fewest times this judge judged these teams -> avoid two judges of exact same school in same 2-judge room
      const candidates = [...validRooms]
        .filter(r => buckets[r].length < maxCap)
        .sort((rA, rB) => {
          if (buckets[rA].length !== buckets[rB].length) return buckets[rA].length - buckets[rB].length;
          const sameSchoolA = schoolCountInRoom[rA][judge.schoolId] || 0;
          const sameSchoolB = schoolCountInRoom[rB][judge.schoolId] || 0;
          if (sameSchoolA !== sameSchoolB) return sameSchoolA - sameSchoolB;
          const histA = (judgeHistory[judge.id]?.[matchups[rA].defendingTeamId] || 0) + (judgeHistory[judge.id]?.[matchups[rA].attackingTeamId] || 0);
          const histB = (judgeHistory[judge.id]?.[matchups[rB].defendingTeamId] || 0) + (judgeHistory[judge.id]?.[matchups[rB].attackingTeamId] || 0);
          return histA - histB;
        });

      for (const r of candidates) {
        buckets[r].push(judge.id);
        schoolCountInRoom[r][judge.schoolId] = (schoolCountInRoom[r][judge.schoolId] || 0) + 1;
        if (backtrack(idx + 1)) return true;
        buckets[r].pop();
        schoolCountInRoom[r][judge.schoolId] -= 1;
      }
      return false;
    }

    return backtrack(0) ? buckets : null;
  };

  const idealMax = extra > 0 ? baseCap + 1 : baseCap;
  let roomJudges = trySolveWithMaxCap(idealMax);
  if (!roomJudges) {
    // Relax capacity by +1 if uneven school conflict distribution requires e.g. 9 and 7
    roomJudges = trySolveWithMaxCap(idealMax + 1) || trySolveWithMaxCap(totalEligible);
  }

  return { roomJudges, neutralReserveJudges };
}

function collectJudgeHistory(state, upToRoundCode) {
  const hist = {};
  for (const j of state.judges) hist[j.id] = {};
  for (const rCode of ROUND_ORDER) {
    if (rCode === upToRoundCode) break;
    const round = state.rounds[rCode];
    if (!round) continue;
    for (const room of round.rooms) {
      if (!room.active) continue;
      for (const jId of room.judgeIds) {
        if (!hist[jId]) hist[jId] = {};
        hist[jId][room.defendingTeamId] = (hist[jId][room.defendingTeamId] || 0) + 1;
        hist[jId][room.attackingTeamId] = (hist[jId][room.attackingTeamId] || 0) + 1;
      }
    }
  }
  return hist;
}

/**
 * Distribute all 24 Staff across M active rooms:
 * - M = 8 (Group Stage): 3 staff/room -> 1 Moderator (room) + 1 Defending Team + 1 Attacking Team (3 * 8 = 24)
 * - M = 4 (Quarterfinals): 6 staff/room -> 2 Moderator (room) + 2 Defending Team + 2 Attacking Team (6 * 4 = 24)
 * - M = 2 (Semifinals / Final+3rd): 12 staff/room -> 4 Moderator + 4 Defending + 4 Attacking (12 * 2 = 24)
 * - M = 1 (Solo Grand Final): 24 staff/room -> 8 Moderator + 8 Defending + 8 Attacking (24 * 1 = 24)
 */
function assignStaffAcrossRooms(staffList, activeRoomCount, roundIdx = 0) {
  if (activeRoomCount <= 0) return [];
  // Rotate staff list per round so staff experience different rooms smoothly
  const shift = (roundIdx * 3) % staffList.length;
  const rotated = [...staffList.slice(shift), ...staffList.slice(0, shift)];

  const buckets = Array.from({ length: activeRoomCount }, () => []);
  rotated.forEach((s, idx) => {
    buckets[idx % activeRoomCount].push(s.id);
  });

  return buckets.map(ids => {
    const third = Math.floor(ids.length / 3);
    const rem = ids.length % 3;
    const modCount = third + (rem > 0 ? 1 : 0);
    const defCount = third + (rem > 1 ? 1 : 0);
    const moderatorStaffIds = ids.slice(0, modCount);
    const defendingStaffIds = ids.slice(modCount, modCount + defCount);
    const attackingStaffIds = ids.slice(modCount + defCount);
    return {
      moderatorStaffIds,
      defendingStaffIds,
      attackingStaffIds,
      allStaffIds: ids
    };
  });
}

function pickRoomLanguage(roundCode, roomIdx, matchup, statsById) {
  if (roundCode === 'GF') {
    return roomIdx === 0 ? 'EN' : 'ES';
  }
  const sDef = statsById[matchup.defendingTeamId];
  const sAtk = statsById[matchup.attackingTeamId];
  if (sDef && sAtk && (roundCode === 'R2' || roundCode === 'R3')) {
    const enTotal = sDef.enCount + sAtk.enCount;
    const esTotal = sDef.esCount + sAtk.esCount;
    if (enTotal < esTotal) return 'EN';
    if (esTotal < enTotal) return 'ES';
  }
  const offset = roundCode === 'R2' ? 1 : 0;
  return (roomIdx + offset) % 2 === 0 ? 'EN' : 'ES';
}

/**
 * Verify all mathematical constraints on a round and return a detailed audit badge object.
 */
function auditRoundConstraints(round, state) {
  const teamSchool = Object.fromEntries(state.teams.map(t => [t.id, t.schoolId]));
  const judgeSchool = Object.fromEntries(state.judges.map(j => [j.id, j.schoolId]));

  const sameSchoolRooms = [];
  const judgeConflictDetails = [];
  const assignedJudgeSet = new Set();
  const assignedStaffSet = new Set();

  for (const room of round.rooms) {
    if (!room.active) continue;
    const sDef = teamSchool[room.defendingTeamId];
    const sAtk = teamSchool[room.attackingTeamId];
    if (sDef === sAtk) {
      sameSchoolRooms.push({ roomNumber: room.roomNumber, defending: room.defendingTeamId, attacking: room.attackingTeamId, schoolId: sDef });
    }
    for (const jId of room.judgeIds) {
      assignedJudgeSet.add(jId);
      const jSchool = judgeSchool[jId];
      if (jSchool === sDef || jSchool === sAtk) {
        judgeConflictDetails.push({ roomNumber: room.roomNumber, judgeId: jId, schoolId: jSchool });
      }
    }
    for (const sId of (room.staffAllocation?.allStaffIds || [])) {
      assignedStaffSet.add(sId);
    }
  }

  for (const rJudgeId of (round.neutralReserveJudgeIds || [])) {
    assignedJudgeSet.add(rJudgeId);
  }

  return {
    valid: judgeConflictDetails.length === 0 && (round.stage !== 'group' || sameSchoolRooms.length === 0),
    sameSchoolMatchupCount: sameSchoolRooms.length,
    sameSchoolRooms,
    judgeConflictCount: judgeConflictDetails.length,
    judgeConflictDetails,
    totalJudgesAssignedToRooms: assignedJudgeSet.size - (round.neutralReserveJudgeIds?.length || 0),
    neutralReserveCount: round.neutralReserveJudgeIds?.length || 0,
    totalJudgesAccounted: assignedJudgeSet.size,
    totalStaffAccounted: assignedStaffSet.size
  };
}

/**
 * Record a debate result for a specific room in a round.
 * Automatically computes winner from scores unless explicitly specified,
 * and recalculates movements if requested.
 */
function recordRoomResult(state, roundCode, roomNumber, payload) {
  const round = state.rounds[roundCode];
  if (!round) throw new Error(`La ronda ${roundCode} aún no ha sido generada.`);
  const room = round.rooms.find(r => r.roomNumber === Number(roomNumber));
  if (!room || !room.active) throw new Error(`La Sala ${roomNumber} no está activa en ${roundCode}.`);

  let defScore = payload.defendingScore !== undefined && payload.defendingScore !== null
    ? Number(payload.defendingScore)
    : null;
  let atkScore = payload.attackingScore !== undefined && payload.attackingScore !== null
    ? Number(payload.attackingScore)
    : null;

  // If full rubric provided, compute scores from official E.L.I.T.E 8-criteria rubric
  if (payload.rubric) {
    const calcSide = sideObj => {
      if (!sideObj) return 0;
      const spSum = (sideObj.speakers || []).reduce((sum, sp) => {
        return sum + ['clarity', 'defense', 'arguments', 'understanding', 'time', 'presence']
          .reduce((s, k) => s + (Number(sp[k]) || 0), 0);
      }, 0);
      const qSum = (Number(sideObj.questionQuality) || 0) + (Number(sideObj.answerQuality) || 0);
      return round2(spSum + qSum);
    };
    defScore = calcSide(payload.rubric.defending);
    atkScore = calcSide(payload.rubric.attacking);
  }

  if (defScore === null || atkScore === null || Number.isNaN(defScore) || Number.isNaN(atkScore)) {
    throw new Error('Se requieren puntajes numéricos válidos para ambos equipos.');
  }

  let winnerTeamId = payload.winnerTeamId;
  if (!winnerTeamId) {
    if (defScore > atkScore) winnerTeamId = room.defendingTeamId;
    else if (atkScore > defScore) winnerTeamId = room.attackingTeamId;
    else throw new Error('En caso de empate exacto en puntos, selecciona el equipo ganador por decisión del panel de jueces.');
  }
  if (winnerTeamId !== room.defendingTeamId && winnerTeamId !== room.attackingTeamId) {
    throw new Error(`El ganador debe ser ${room.defendingTeamId} o ${room.attackingTeamId}.`);
  }

  room.result = {
    completed: true,
    defendingScore: round2(defScore),
    attackingScore: round2(atkScore),
    winnerTeamId,
    notes: payload.notes || '',
    rubric: payload.rubric || null,
    recordedAt: new Date().toISOString()
  };

  state.updatedAt = room.result.recordedAt;
  const loserId = winnerTeamId === room.defendingTeamId ? room.attackingTeamId : room.defendingTeamId;
  const winScore = winnerTeamId === room.defendingTeamId ? room.result.defendingScore : room.result.attackingScore;
  const loseScore = winnerTeamId === room.defendingTeamId ? room.result.attackingScore : room.result.defendingScore;
  state.lastActionSummary = `${round.shortName} · Sala ${room.roomNumber}: Victoria de Equipo ${winnerTeamId} (${winScore} – ${loseScore}) sobre Equipo ${loserId}.`;

  // If a subsequent round was already generated and hasn't recorded results yet, regenerate it automatically to keep continuity!
  const currIdx = ROUND_ORDER.indexOf(roundCode);
  if (currIdx >= 0 && currIdx + 1 < ROUND_ORDER.length && isRoundCompleted(round)) {
    const nextCode = ROUND_ORDER[currIdx + 1];
    if (state.rounds[nextCode] && !hasAnyCompletedResult(state.rounds[nextCode])) {
      state.rounds[nextCode] = generateRound(state, nextCode);
    }
  }

  return room;
}

function hasAnyCompletedResult(round) {
  if (!round || !round.rooms) return false;
  return round.rooms.some(r => r.active && r.result && r.result.completed);
}

/**
 * Advance to the next round once all active rooms in the current round have results.
 * Computes and logs exact person/team/judge movements from previous round to new round!
 */
function advanceToNextRound(state) {
  const currentCode = state.currentRoundCode;
  const currentRound = state.rounds[currentCode];
  if (!isRoundCompleted(currentRound)) {
    const pending = currentRound.rooms.filter(r => r.active && (!r.result || !r.result.completed)).map(r => `Sala ${r.roomNumber}`);
    throw new Error(`Faltan resultados por registrar en ${currentRound.shortName}: ${pending.join(', ')}.`);
  }

  const idx = ROUND_ORDER.indexOf(currentCode);
  if (idx < 0 || idx >= ROUND_ORDER.length - 1) {
    throw new Error('El torneo ya se encuentra en la fase final.');
  }

  const nextCode = ROUND_ORDER[idx + 1];
  const nextRound = generateRound(state, nextCode);
  state.rounds[nextCode] = nextRound;
  state.currentRoundCode = nextCode;
  state.updatedAt = new Date().toISOString();

  const movementSummary = describeMovements(currentRound, nextRound);
  state.lastActionSummary = `Avance a ${nextRound.name}: ${nextRound.activeRoomCount} salas activas, ${nextRound.audit.totalJudgesAssignedToRooms} jueces en sala (0 conflictos) y 24 staff distribuidos.`;
  state.movementLog.unshift({
    timestamp: state.updatedAt,
    fromRound: currentCode,
    roundCode: nextCode,
    summary: state.lastActionSummary,
    movements: movementSummary
  });

  return { nextRound, movementSummary };
}

function describeMovements(prevRound, nextRound) {
  const prevTeamRoom = {};
  const prevJudgeRoom = {};
  for (const r of prevRound.rooms) {
    if (!r.active) continue;
    prevTeamRoom[r.defendingTeamId] = r.roomNumber;
    prevTeamRoom[r.attackingTeamId] = r.roomNumber;
    for (const jId of r.judgeIds) prevJudgeRoom[jId] = r.roomNumber;
  }

  const teamMoves = [];
  const judgeMoves = [];
  for (const r of nextRound.rooms) {
    if (!r.active) continue;
    for (const [role, tId] of [['Defensor', r.defendingTeamId], ['Atacante', r.attackingTeamId]]) {
      const from = prevTeamRoom[tId];
      teamMoves.push({
        teamId: tId,
        fromRoom: from ? `Sala ${from}` : 'Clasificación',
        toRoom: `Sala ${r.roomNumber}`,
        role
      });
    }
    for (const jId of r.judgeIds) {
      const from = prevJudgeRoom[jId];
      judgeMoves.push({
        judgeId: jId,
        fromRoom: from ? `Sala ${from}` : 'Reserva',
        toRoom: `Sala ${r.roomNumber}`
      });
    }
  }
  for (const jId of (nextRound.neutralReserveJudgeIds || [])) {
    judgeMoves.push({
      judgeId: jId,
      fromRoom: prevJudgeRoom[jId] ? `Sala ${prevJudgeRoom[jId]}` : 'Reserva',
      toRoom: 'Reserva de Objetividad (su colegio debate en todas las salas activas)'
    });
  }

  return { teamMoves, judgeMoves };
}

/**
 * Parse natural language Spanish/English dictation of debate results!
 * Supports patterns such as:
 * - "Sala 1 ganó 1A 98 a 91; Sala 2 ganó 3B 102-95"
 * - "1A 95 - 88 2B"
 * - "En sala 3 venció 4A con 99 contra 92"
 * - "Sala 4: ganó 5B (101 a 94)"
 */
function parseAndApplyDictation(state, text, autoAdvance = false) {
  const roundCode = state.currentRoundCode;
  const round = state.rounds[roundCode];
  if (!round) throw new Error('No hay ronda activa.');

  const segments = text
    .split(/[;\n]+|(?=\bsala\s*\d)/i)
    .map(s => s.trim())
    .filter(Boolean);

  const applied = [];
  const errors = [];

  for (const seg of segments) {
    // Find room either by "Sala N" or by team code (e.g., 1A..8B)
    const roomMatch = seg.match(/\bsala\s*(\d)\b/i);
    const teamTokens = [...seg.toUpperCase().matchAll(/\b([1-8][AB])\b/g)].map(m => m[1]);
    // Extract numbers that aren't part of "Sala N" or "1A"
    const cleanedForNums = seg
      .replace(/\bsala\s*\d\b/gi, ' ')
      .replace(/\b[1-8][AB]\b/gi, ' ')
      .replace(/\bcolegio\s*\d\b/gi, ' ');
    const numbers = [...cleanedForNums.matchAll(/\b(\d{2,3}(?:\.\d+)?)\b/g)].map(m => Number(m[1]));

    let targetRoom = null;
    if (roomMatch) {
      targetRoom = round.rooms.find(r => r.active && r.roomNumber === Number(roomMatch[1]));
    } else if (teamTokens.length > 0) {
      targetRoom = round.rooms.find(r =>
        r.active && (teamTokens.includes(r.defendingTeamId) || teamTokens.includes(r.attackingTeamId))
      );
    }

    if (!targetRoom) {
      if (teamTokens.length > 0 || roomMatch) {
        errors.push(`No se encontró sala activa para: "${seg}"`);
      }
      continue;
    }

    const defId = targetRoom.defendingTeamId;
    const atkId = targetRoom.attackingTeamId;

    // Detect if a winner team was mentioned explicitly (e.g. "ganó 1A", "venció 2B", "victoria de 3A")
    const winPhrase = seg.match(/(?:gan[oó]|venci[oó]|victoria(?:\s+de|\s+para)?|winner)\s*(?:el\s*)?(?:equipo\s*)?([1-8][AB])\b/i);
    let mentionedWinner = winPhrase ? winPhrase[1].toUpperCase() : null;
    if (!mentionedWinner && teamTokens.length === 1 && (teamTokens[0] === defId || teamTokens[0] === atkId)) {
      mentionedWinner = teamTokens[0];
    }

    let defScore, atkScore, winnerId;

    if (numbers.length >= 2) {
      const [n1, n2] = numbers;
      if (mentionedWinner === defId) {
        defScore = Math.max(n1, n2);
        atkScore = Math.min(n1, n2);
        winnerId = defId;
      } else if (mentionedWinner === atkId) {
        atkScore = Math.max(n1, n2);
        defScore = Math.min(n1, n2);
        winnerId = atkId;
      } else if (teamTokens.length >= 2) {
        // Order of teams in text matches order of scores: e.g. "1A 98 - 90 2B" or "2B 98 - 90 1A"
        if (teamTokens[0] === defId) {
          defScore = n1;
          atkScore = n2;
        } else if (teamTokens[0] === atkId) {
          atkScore = n1;
          defScore = n2;
        } else {
          defScore = n1;
          atkScore = n2;
        }
        winnerId = defScore >= atkScore ? defId : atkId;
      } else {
        defScore = n1;
        atkScore = n2;
        winnerId = defScore >= atkScore ? defId : atkId;
      }
    } else if (mentionedWinner && (mentionedWinner === defId || mentionedWinner === atkId)) {
      // Winner dictated without numeric score -> assign standard baseline rubric score (e.g. 90 vs 84)
      winnerId = mentionedWinner;
      defScore = winnerId === defId ? 90 : 84;
      atkScore = winnerId === atkId ? 90 : 84;
    } else {
      errors.push(`No se pudo interpretar puntaje o ganador en: "${seg}"`);
      continue;
    }

    recordRoomResult(state, roundCode, targetRoom.roomNumber, {
      defendingScore: defScore,
      attackingScore: atkScore,
      winnerTeamId: winnerId,
      notes: 'Registrado vía dictado inteligente'
    });

    applied.push({
      roomNumber: targetRoom.roomNumber,
      defendingTeamId: defId,
      attackingTeamId: atkId,
      defendingScore: defScore,
      attackingScore: atkScore,
      winnerTeamId: winnerId
    });
  }

  let advanced = null;
  if ((autoAdvance || /\b(avanza|siguiente\s+ronda|generar\s+siguiente)\b/i.test(text)) && isRoundCompleted(round)) {
    const idx = ROUND_ORDER.indexOf(roundCode);
    if (idx < ROUND_ORDER.length - 1) {
      advanced = advanceToNextRound(state);
    }
  }

  return { applied, errors, advanced, roundCompleted: isRoundCompleted(round) };
}

function permutations(arr) {
  if (arr.length <= 1) return [arr];
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const current = arr[i];
    const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const p of permutations(remaining)) {
      result.push([current, ...p]);
    }
  }
  return result;
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

/**
 * Compute Top 16 Awards & General Final Ranking Table:
 * - 1°: Premio E.L.I.T.E. (Campeón — ganador de la Gran Final)
 * - 2°: Finalista (Subcampeón de la Gran Final)
 * - 3°–4°: Semifinalistas (ordenados por puntos acumulados)
 * - 5°–8°: Cuartofinalistas (ordenados por puntos acumulados)
 * - 9°–16°: Fase de Grupos (ordenados por puntos acumulados)
 */
function computeTop16Awards(state) {
  const map = {};
  for (const t of state.teams) {
    const sc = state.schools.find(s => s.id === t.schoolId);
    map[t.id] = {
      teamId: t.id,
      schoolId: t.schoolId,
      schoolName: sc ? sc.name : `Colegio ${t.schoolId}`,
      teamColor: sc ? sc.teamColor : '#2563EB',
      totalPlayed: 0,
      totalWins: 0,
      totalLosses: 0,
      totalPointsFor: 0,
      totalPointsAgainst: 0,
      totalDiff: 0,
      tier: 1, // 1=Grupos, 2=QF, 3=SF, 4=Finalista pendiente, 5=Finalista (2°), 6=E.L.I.T.E. (1°)
      awardLabel: 'Fase de Grupos',
      awardCode: 'group'
    };
  }

  for (const rc of ROUND_ORDER) {
    const rd = state.rounds[rc];
    if (!rd) continue;
    for (const rm of rd.rooms) {
      if (!rm.active || !rm.defendingTeamId || !rm.attackingTeamId) continue;
      const d = map[rm.defendingTeamId];
      const a = map[rm.attackingTeamId];
      if (!d || !a) continue;

      if (rc === 'QF') {
        d.tier = Math.max(d.tier, 2);
        a.tier = Math.max(a.tier, 2);
      } else if (rc === 'SF') {
        d.tier = Math.max(d.tier, 3);
        a.tier = Math.max(a.tier, 3);
      } else if (rc === 'GF' && rm.matchType !== 'third_place') {
        d.tier = Math.max(d.tier, 4);
        a.tier = Math.max(a.tier, 4);
      }

      if (rm.result && rm.result.completed) {
        const ds = Number(rm.result.defendingScore) || 0;
        const as = Number(rm.result.attackingScore) || 0;
        const w = rm.result.winnerTeamId || (ds >= as ? d.teamId : a.teamId);
        const l = w === d.teamId ? a.teamId : d.teamId;

        d.totalPlayed += 1;
        a.totalPlayed += 1;
        d.totalPointsFor = round2(d.totalPointsFor + ds);
        d.totalPointsAgainst = round2(d.totalPointsAgainst + as);
        a.totalPointsFor = round2(a.totalPointsFor + as);
        a.totalPointsAgainst = round2(a.totalPointsAgainst + ds);
        if (w === d.teamId) { d.totalWins += 1; a.totalLosses += 1; }
        else { a.totalWins += 1; d.totalLosses += 1; }

        if (rc === 'QF') {
          map[w].tier = Math.max(map[w].tier, 3);
        } else if (rc === 'SF') {
          map[w].tier = Math.max(map[w].tier, 4);
        } else if (rc === 'GF' && rm.matchType !== 'third_place') {
          map[w].tier = 6;
          map[l].tier = 5;
        }
      }
    }
  }

  const list = Object.values(map);
  for (const x of list) {
    x.totalDiff = round2(x.totalPointsFor - x.totalPointsAgainst);
    if (x.tier === 6) { x.awardLabel = 'Premio E.L.I.T.E.'; x.awardCode = 'elite'; }
    else if (x.tier === 5) { x.awardLabel = 'Finalista'; x.awardCode = 'finalist'; }
    else if (x.tier === 4) { x.awardLabel = 'Finalista (En Final)'; x.awardCode = 'finalist'; }
    else if (x.tier === 3) { x.awardLabel = 'Semifinalista'; x.awardCode = 'semifinalist'; }
    else if (x.tier === 2) { x.awardLabel = 'Cuartofinalista'; x.awardCode = 'quarterfinalist'; }
    else { x.awardLabel = 'Fase de Grupos'; x.awardCode = 'group'; }
  }

  list.sort((a, b) => {
    if (b.tier !== a.tier) return b.tier - a.tier;
    if (b.totalPointsFor !== a.totalPointsFor) return b.totalPointsFor - a.totalPointsFor;
    if (b.totalDiff !== a.totalDiff) return b.totalDiff - a.totalDiff;
    if (b.totalWins !== a.totalWins) return b.totalWins - a.totalWins;
    return a.teamId.localeCompare(b.teamId, undefined, { numeric: true });
  });

  list.forEach((x, idx) => { x.finalRank = idx + 1; });
  return list;
}

module.exports = {
  SCHOOL_PALETTES,
  COLISEUM_ROOMS,
  ROUND_ORDER,
  ROUND_META,
  DEFAULT_MOTIONS,
  createInitialState,
  computeStandings,
  computeTop16Awards,
  isRoundCompleted,
  generateRound,
  auditRoundConstraints,
  recordRoomResult,
  advanceToNextRound,
  parseAndApplyDictation
};
