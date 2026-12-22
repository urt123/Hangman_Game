let game = null;
let busy = false; // ek request cholar somoy arekta jabe na

// ---- Screen bodlano ----
const screens = ['welcome', 'rules', 'setup', 'game', 'scores'];
function show(name) {
  screens.forEach((s) => $(`screen-${s}`).classList.toggle('d-none', s !== name));
  window.scrollTo(0, 0);
}

async function run(task) {
  if (busy) return;
  busy = true;
  try {
    await task();
  } catch (error) {
    ui.toast(error.message, 'warning');
  } finally {
    busy = false;
  }
}

const level = () => document.querySelector('input[name="difficulty"]:checked').value;

const startGame = () => run(async () => {
  game = await api.start($('player-name').value.trim(), level());
  ui.hideResult();
  ui.render(game);
  show('game');
});

const guess = (letter) => run(async () => {
  // Ignore duplicate letters and guesses after the game has ended
  if (!game || game.status !== 'Playing' || game.guessed.includes(letter)) return;
  game = await api.guess(game.id, letter);
  ui.render(game);
  if (game.status !== 'Playing') {
    const finished = game;
    // Show the result card after 0.6 s, unless a new game was started meanwhile
    setTimeout(() => { if (game === finished) ui.showResult(finished); }, 600);
  }
});
  

const useHint = () => run(async () => {
  if (!game || game.status !== 'Playing') return;
  game = await api.hint(game.id);
  ui.render(game);
  ui.toast('Hint used: -5 points', 'info');
});

// Show the combined scoreboard of all players
const openScores = () => run(async () => {
  ui.hideResult();
  ui.history(await api.history(), $('player-name').value.trim());
  show('scores');
});
// Close button on the result card (the Restart button stays on the game screen)
$('result-close').addEventListener('click', () => ui.hideResult());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ui.hideResult(); });

// ---- Button gulo ----
$('btn-get-started').addEventListener('click', () => show('rules'));
$('rules-back').addEventListener('click', () => show('welcome'));
$('rules-next').addEventListener('click', () => show('setup'));
$('start-form').addEventListener('submit', (e) => { e.preventDefault(); startGame(); });
$('setup-scores').addEventListener('click', openScores);
$('hint-btn').addEventListener('click', useHint);
$('restart').addEventListener('click', startGame);
$('play-again').addEventListener('click', startGame);
$('show-scores').addEventListener('click', openScores);
$('scores-new').addEventListener('click', () => show('setup'));
$('scores-home').addEventListener('click', () => show('welcome'));
// Clear History: ask first, then delete everything and redraw the empty table
const clearModal = () => bootstrap.Modal.getOrCreateInstance($('clear-modal'));
$('scores-clear').addEventListener('click', () => clearModal().show());
$('clear-confirm').addEventListener('click', () => run(async () => {
  await api.clearHistory();
  clearModal().hide();
  ui.history([]);
  ui.toast('Scoreboard cleared.', 'success');
}));

// Build the QWERTY keyboard (3 rows)
for (const letters of ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM']) {
  const row = document.createElement('div');
  row.className = 'key-row';
  for (const letter of letters) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = letter;
    btn.addEventListener('click', () => guess(letter));
    row.append(btn);
  }
  $('keyboard').append(row);
}

// Computer-er keyboard diyeo khela jabe (shudhu game screen-e)
document.addEventListener('keydown', (e) => {
  if ($('screen-game').classList.contains('d-none')) return;
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input, select')) return;
  if (/^[a-z]$/i.test(e.key)) guess(e.key.toUpperCase());
});

// Pechoner bhasha letter gulo
for (let i = 0; i < 28; i++) {
  const s = document.createElement('span');
  s.textContent = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)];
  s.style.left = `${Math.random() * 100}%`;
  s.style.fontSize = `${24 + Math.random() * 56}px`;
  s.style.animationDuration = `${14 + Math.random() * 18}s`;
  s.style.animationDelay = `-${Math.random() * 20}s`;
  $('bg').append(s);
}