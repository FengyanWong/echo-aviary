'use strict';
const assert = require('node:assert/strict');
const C = require('./dist/chorus.js');
const signatures = new Set();
let solved = 0;
for (let n = 1; n <= 2000; n++) {
  const seed = String(n).padStart(5, '0');
  const game = C.create(seed);
  assert.deepEqual(game.notes, C.song(seed));
  assert.equal(game.notes.length, 10);
  assert.equal(new Set(game.notes.slice(0, 3)).size, 3);
  assert(game.notes.every((id, i) => id !== game.notes[i-1] && C.birds[id]));
  signatures.add(game.notes.join(''));
  C.play(game, 0);
  assert.equal(game.progress, 0);
  for (let round = 1; round <= 8; round++) {
    const expected = game.notes.slice(0, round + 2);
    assert.deepEqual(C.start(game), expected);
    assert.equal(game.phase, 'listen');
    C.play(game, expected[0]);
    assert.equal(game.progress, 0);
    game.phase = 'answer';
    const wrong = (round + n) % expected.length;
    for (const key of expected.slice(0, wrong)) C.play(game, key);
    C.play(game, (expected[wrong] + 1) % 5);
    assert.equal(game.phase, 'missed');
    assert.equal(game.progress, wrong);
    assert.equal(game.misses, round);
    assert.deepEqual(C.start(game), expected);
    game.phase = 'answer';
    C.play(game, expected[0]);
    assert.deepEqual(C.start(game), expected);
    assert.equal(game.replays, round);
    assert.equal(game.progress, 0);
    game.phase = 'answer';
    for (const key of expected) C.play(game, key);
    assert.equal(game.phase, round === 8 ? 'won' : 'passed');
    assert.equal(game.best, round);
    solved++;
  }
  assert.equal(C.start(game), undefined);
}
assert(signatures.size > 1900);
const dates = Array.from({length: 365}, (_, n) => new Date(Date.UTC(2027,0,n+1)).toISOString().slice(0,10));
for (const date of dates) assert.deepEqual(C.create(date).notes, C.song(date));
console.log('Verified', solved, 'rounds across 2,000 seeds, plus 365 daily songs.');
