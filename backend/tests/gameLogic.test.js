const test = require('node:test');
const assert = require('node:assert');
const { createGame, guessLetter, useHint, getPublicState } = require('../src/game/gameLogic');

const entry = { word: 'MANGO', category: 'Fruit Name', hint: 'A sweet tropical fruit.' };
const newGame = () => createGame('Tester', 'Easy', entry);

test('correct guess does not increase wrong count', () => {
  const game = newGame();
  guessLetter(game, 'M');
  assert.strictEqual(game.wrong, 0);
});

test('same wrong letter is counted only once', () => {
  const game = newGame();
  assert.strictEqual(guessLetter(game, 'X'), true);
  assert.strictEqual(guessLetter(game, 'X'), false);
  assert.strictEqual(game.wrong, 1);
});

test('3rd wrong guess ends game and reveals word', () => {
  const game = newGame();
  ['X', 'Y', 'Z'].forEach((l) => guessLetter(game, l));
  const state = getPublicState(game);
  assert.strictEqual(state.status, 'Loss');
  assert.strictEqual(state.word, 'MANGO');
});

test('hint is blocked when score is below 5', () => {
  const game = newGame();
  const result = useHint(game);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.error, 'Not enough points to use a hint.');
});

test('hint deducts 5 points, keeps letters hidden and does not end game', () => {
  const game = newGame();
  guessLetter(game, 'M'); // +10 point
  const before = getPublicState(game);
  assert.strictEqual(before.hint, null);
  assert.strictEqual(useHint(game).ok, true);
  const after = getPublicState(game);
  assert.strictEqual(after.score, 5);
  assert.deepStrictEqual(after.masked, before.masked);
  assert.strictEqual(after.hint, entry.hint);
  assert.strictEqual(after.status, 'Playing');
  assert.strictEqual(after.wrong, 0);
});

test('hint cannot be used twice', () => {
  const game = newGame();
  guessLetter(game, 'M');
  useHint(game);
  assert.strictEqual(useHint(game).ok, false);
  assert.strictEqual(getPublicState(game).score, 5);
});

test('win score includes life bonus and hint cost', () => {
  const game = createGame('Tester', 'Easy', { word: 'CAT', category: 'Animal Name', hint: 'A pet.' });
  ['C', 'A'].forEach((l) => guessLetter(game, l)); // 20 point
  useHint(game);                                    // -5
  guessLetter(game, 'T');                           // +10, Win
  // 3 letter x 10 + 3 baki x 20 - 5 = 85
  assert.strictEqual(getPublicState(game).score, 85);
});

test('invalid input is ignored', () => {
  const game = newGame();
  ['1', 'AB', '', '!'].forEach((l) => assert.strictEqual(guessLetter(game, l), false));
  assert.strictEqual(game.guessed.length, 0);
});