const pool = require('../config/db');
const { getPublicState } = require('../game/gameLogic');

// Shesh howa game database-e save kore
async function saveResult(game) {
  const s = getPublicState(game);
  await pool.execute(
    `INSERT INTO game_results
       (player_name, score, difficulty, category, status, wrong_guesses, hints_used)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [game.playerName, s.score, s.difficulty, s.category, s.status, s.wrong, s.hintsUsed]
  );
}

// Returns the best games of ALL players, highest score first
async function getHistory(limit = 50) {
  const [rows] = await pool.execute(
    `SELECT player_name, score, difficulty, status, wrong_guesses, hints_used, played_at
     FROM game_results
     ORDER BY score DESC, played_at DESC, id DESC
     LIMIT ${Number(limit)}`
  );
  return rows;
}
// Deletes every saved game. TRUNCATE also resets the id counter to 1.
async function clearHistory() {
  await pool.query('TRUNCATE TABLE game_results');
}
module.exports = { saveResult, getHistory, clearHistory };