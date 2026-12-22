const { randomUUID } = require('crypto');

// Cholti game gulo server-er memory-te thake
const games = new Map();
const MAX_GAMES = 1000;

// Game rekhe tar unique id ferot dey
function addGame(game) {
  // Beshi jome gele sobcheye purono ta muche dey
  if (games.size >= MAX_GAMES) games.delete(games.keys().next().value);
  const id = randomUUID();
  games.set(id, game);
  return id;
}

const getGame = (id) => games.get(id);

module.exports = { addGame, getGame };