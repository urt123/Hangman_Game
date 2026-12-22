const MAX_WRONG = 3;      // 3rd vul-e Game Over
const HINT_COST = 5;      // protita hint-e 5 point kata jay
const LETTER_POINTS = 10; // protita sothik letter-e 10 point
const LIFE_BONUS = 20;    // jitle baki protita shujoger jonno 20

// Notun game. entry = { word, category, hint }
function createGame(playerName, difficulty, entry) {
  return {
    playerName,
    difficulty,
    category: entry.category,
    hint: entry.hint,
    word: entry.word,
    guessed: [],
    wrong: 0,
    hintsUsed: 0,
    status: 'Playing',
  };
}

// Ekta letter guess kora
function guessLetter(game, input) {
  const letter = String(input).toUpperCase();

  if (game.status !== 'Playing' || !/^[A-Z]$/.test(letter) || game.guessed.includes(letter)) {
    return false;
  }

  game.guessed.push(letter);
  if (!game.word.includes(letter)) game.wrong += 1;

  if ([...game.word].every((ch) => game.guessed.includes(ch))) game.status = 'Win';
  else if (game.wrong >= MAX_WRONG) game.status = 'Loss';

  return true;
}

// Score = sothik letter x 10 + (jitle) baki shujog x 20 - hint x 5
function getScore(game) {
  const correct = [...game.word].filter((ch) => game.guessed.includes(ch)).length;
  const bonus = game.status === 'Win' ? (MAX_WRONG - game.wrong) * LIFE_BONUS : 0;
  return Math.max(0, correct * LETTER_POINTS + bonus - game.hintsUsed * HINT_COST);
}

// Hint use kora. Kono letter khole na, shudhu score theke 5 kate
function useHint(game) {
  if (game.status !== 'Playing') return { ok: false, error: 'The game is over.' };
  if (game.hintsUsed >= 1) return { ok: false, error: 'You already used the hint for this word.' };
  if (getScore(game) < HINT_COST) return { ok: false, error: 'Not enough points to use a hint.' };
  game.hintsUsed += 1;
  return { ok: true };
}

// Browser-e ja pathano hobe (word ar hint dui-i lukano thake)
function getPublicState(game) {
  return {
    difficulty: game.difficulty,
    category: game.category,
    hint: game.hintsUsed > 0 ? game.hint : null,
    hintUsed: game.hintsUsed > 0,
    hintsUsed: game.hintsUsed,
    masked: [...game.word].map((ch) => (game.guessed.includes(ch) ? ch : '_')),
    guessed: game.guessed,
    wrong: game.wrong,
    maxWrong: MAX_WRONG,
    status: game.status,
    score: getScore(game),
    word: game.status === 'Playing' ? null : game.word,
  };
}

module.exports = { createGame, guessLetter, useHint, getPublicState };