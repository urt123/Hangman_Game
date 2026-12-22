
const $ = (id) => document.getElementById(id);

const ui = {
  // Upore-r kone-te chhoto notification (type: success, danger, warning, info)
  toast(text, type = 'info') {
    const el = $('toast');
    el.className = `toast border-0 text-bg-${type}`;
    $('toast-body').textContent = text;
    bootstrap.Toast.getOrCreateInstance(el, { delay: 2500 }).show();
  },

  render(state) {
    $('category-hint').textContent = state.category;
    $('word').textContent = state.masked.join(' ');
    $('wrong-count').textContent = `${state.wrong} / ${state.maxWrong}`;
    $('score').textContent = state.score;
    const correct = state.guessed.filter((l) => state.masked.includes(l));
    $('guessed').textContent = correct.join(', ') || '-';

    // Hint: use hole clue dekhay, ekbar use hole ba game shesh hole button bondho
    $('hint-text').textContent = state.hint || '';
    $('hint-text').classList.toggle('d-none', !state.hint);
    $('hint-btn').disabled = state.hintUsed || state.status !== 'Playing';

    // Vul-er songkha onujayi hangman-er part dekhay
    [1, 2, 3].forEach((n) => {
      document.querySelector(`.part-${n}`).classList.toggle('show', state.wrong >= n);
    });

    // Deowa letter ba game shesh hole button bondho
    document.querySelectorAll('#keyboard button').forEach((btn) => {
      const letter = btn.textContent;
      const used = state.guessed.includes(letter);
      btn.disabled = used || state.status !== 'Playing';
      let style = 'btn-outline-primary';
      if (used) style = state.masked.includes(letter) ? 'btn-success' : 'btn-danger';
      btn.className = `btn ${style}`;
    });
  },

  // Opens the result card on top of the game (win or game over)
  showResult(state) {
    const win = state.status === 'Win';
    $('result-card').className = `result-card ${win ? 'win' : 'loss'}`;
    $('result-icon').textContent = win ? '🏆' : '😞';
    $('result-icon').classList.toggle('bounce', win);
    $('result-title').textContent = win ? 'You Win!' : 'Game Over';
    $('result-text').textContent = win ? 'Great job! You guessed the word.' : 'Better luck next time.';
    $('result-points').textContent = state.score;
    $('result-word').textContent = state.word;
    $('stat-wrong').textContent = `${state.wrong} / ${state.maxWrong}`;
    $('stat-hints').textContent = state.hintsUsed;
    $('stat-level').textContent = state.difficulty;
    $('result-overlay').classList.remove('d-none');
    this.confetti(win);
  },

  hideResult() {
    $('result-overlay').classList.add('d-none');
    $('confetti').replaceChildren();
  },

  // Falling colored pieces for the win celebration
  confetti(on) {
    const box = $('confetti');
    box.replaceChildren();
    if (!on) return;
    const colors = ['#facc15', '#22c55e', '#38bdf8', '#f472b6', '#fb923c', '#a78bfa'];
    for (let i = 0; i < 70; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${2.2 + Math.random() * 2.5}s`;
      piece.style.animationDelay = `${Math.random() * 0.8}s`;
      box.append(piece);
    }
  },

  // Draws the combined scoreboard. Rows of the current player are highlighted.
  history(rows, currentName = '') {
    if (rows.length === 0) {
      const tr = document.createElement('tr');
      const td = tr.insertCell();
      td.colSpan = 8;
      td.className = 'text-center text-muted';
      td.textContent = 'No games played yet.';
      $('history-body').replaceChildren(tr);
      return;
    }
    $('history-body').replaceChildren(...rows.map((r, index) => {
      const tr = document.createElement('tr');
      if (currentName && r.player_name.toLowerCase() === currentName.toLowerCase()) {
        tr.className = 'table-warning';
      }
      const date = new Date(r.played_at).toLocaleString();
      [index + 1, r.player_name, r.difficulty, r.status, r.wrong_guesses, r.hints_used, r.score, date]
        .forEach((value) => { tr.insertCell().textContent = value; });
      return tr;
    }));
  },
};
