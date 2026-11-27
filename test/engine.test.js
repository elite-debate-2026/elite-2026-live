'use strict';

const assert = require('assert');
const {
  createInitialState,
  computeStandings,
  recordRoomResult,
  advanceToNextRound,
  parseAndApplyDictation
} = require('../src/engine');

console.log('Running 200 full-tournament randomized stress simulations...');

for (let sim = 0; sim < 200; sim++) {
  const pairingMode = sim % 4 === 0 ? 'handbook_groups' : 'swiss_league';
  const includeThirdPlace = sim % 3 !== 0;
  const state = createInitialState({ pairingMode, includeThirdPlace });

  for (const rCode of ['R1', 'R2', 'R3', 'QF', 'SF', 'GF']) {
    const round = state.rounds[rCode];
    assert(round, `Round ${rCode} should exist in sim ${sim}`);
    assert.strictEqual(round.audit.judgeConflictCount, 0, `Sim ${sim} ${rCode}: Judge school conflict detected!`);
    assert.strictEqual(round.audit.totalJudgesAccounted, 16, `Sim ${sim} ${rCode}: Must account for all 16 judges!`);
    assert.strictEqual(round.audit.totalStaffAccounted, 24, `Sim ${sim} ${rCode}: Must account for all 24 staff!`);

    if (rCode === 'R1' || rCode === 'R2' || rCode === 'R3') {
      assert.strictEqual(round.audit.sameSchoolMatchupCount, 0, `Sim ${sim} ${rCode}: Same school matchup in Group Stage!`);
      assert.strictEqual(round.activeRoomCount, 8);
      for (const room of round.rooms) {
        assert.strictEqual(room.judgeIds.length, 2, `Group stage room must have 2 judges`);
        assert.strictEqual(room.staffAllocation.allStaffIds.length, 3, `Group stage room must have 3 staff`);
      }
    }

    if (rCode === 'QF') {
      assert.strictEqual(round.activeRoomCount, 4);
      assert.strictEqual(round.audit.sameSchoolMatchupCount, 0, `Sim ${sim} QF: Same school matchup should be avoided!`);
      for (const room of round.rooms.filter(r => r.active)) {
        assert.strictEqual(room.judgeIds.length, 4, `QF room must have 4 judges`);
        assert.strictEqual(room.staffAllocation.allStaffIds.length, 6, `QF room must have 6 staff`);
      }
    }

    // Simulate debate scores (bias School 1 in odd sims to test extreme edge case where 1A and 1B both advance deep!)
    for (const room of round.rooms) {
      if (!room.active) continue;
      let defScore = 75 + Math.floor(Math.random() * 25);
      let atkScore = 75 + Math.floor(Math.random() * 25);
      if (defScore === atkScore) defScore += 2;
      if (sim % 2 === 1) {
        if (room.defendingTeamId.startsWith('1')) defScore = 100;
        if (room.attackingTeamId.startsWith('1')) atkScore = 100;
        if (defScore === atkScore) defScore += 1;
      }
      recordRoomResult(state, rCode, room.roomNumber, { defendingScore: defScore, attackingScore: atkScore });
    }

    if (rCode === 'R3') {
      const { standings } = computeStandings(state);
      assert.strictEqual(standings.length, 16);
      for (const st of standings) {
        assert.strictEqual(st.played, 3, `Team ${st.teamId} must have 3 guaranteed debates`);
        assert.strictEqual(new Set(st.opponents).size, 3, `Team ${st.teamId} must face 3 distinct opponents in Group Stage`);
      }
    }

    if (rCode !== 'GF') {
      advanceToNextRound(state);
    }
  }
}

// Test Natural Language Dictation Parser
const dictState = createInitialState();
const res = parseAndApplyDictation(
  dictState,
  'Sala 1 ganó 1A 98 a 90; Sala 2 ganó 3B 101-94; Sala 3: 3A 88 - 95 4B'
);
assert.strictEqual(res.applied.length, 3);
assert.strictEqual(res.applied[0].winnerTeamId, '1A');
assert.strictEqual(res.applied[1].winnerTeamId, '3B');
assert.strictEqual(res.applied[2].winnerTeamId, '4B');

console.log('✅ All 200 tournament stress simulations (1,200 rounds) + dictation parser tests passed with ZERO conflicts!');
