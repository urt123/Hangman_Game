const logic = require('../game/gameLogic');
const store = require('../game/gameStore');
const results = require('../models/resultModel');
const { difficulties, getRandomEntry } = require('../data/words');

// Notun game (restart-eo eta)
function startGame(req, res) {
  const { playerName, difficulty } = req.body || {};
  const name = String(playerName || '').trim();
  if (!name || name.length > 50 || !difficulties.includes(difficulty)) {
    return res.status(400).json({ error: 'Valid name and difficulty required' });
  }
  const game = logic.createGame(name, difficulty, getRandomEntry(difficulty));
  const id = store.addGame(game);
  res.status(201).json({ id, ...logic.getPublicState(game) });
}

async function makeGuess(req, res) {
  const game = store.getGame(req.params.id);
  if (!game) return res.status(404).json({ error: 'Game not found' });
  if (!logic.guessLetter(game, (req.body || {}).letter)) {
    return res.status(409).json({ error: 'Invalid or repeated letter, or game over' });
  }
  let saved = false;
  // Game shesh hole ekbar-i save hoy
  if (game.status !== 'Playing') {
    try {
      await results.saveResult(game);
      saved = true;
    } catch (error) {
      console.error('Save failed:', error.message);
    }
  }
  res.json({ id: req.params.id, ...logic.getPublicState(game), saved });
}

// Hint button: clue dey, 5 point kate, letter khole na
function useHint(req, res) {
  const game = store.getGame(req.params.id);
  if (!game) return res.status(404).json({ error: 'Game not found' });
  const result = logic.useHint(game);
  if (!result.ok) return res.status(409).json({ error: result.error });
  res.json({ id: req.params.id, ...logic.getPublicState(game) });
}

// Combined scoreboard: games of every player
async function getHistory(req, res) {
  res.json(await results.getHistory(50));
}
// Removes all game records (used by the Clear History button)
async function clearHistory(req, res) {
  await results.clearHistory();
  res.json({ cleared: true });
}
module.exports = { startGame, makeGuess, useHint, getHistory, clearHistory };