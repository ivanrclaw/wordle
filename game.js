// ===== STATE =====
const ROWS = 6;
const COLS = 5;
let solution = '';
let currentRow = 0;
let currentCol = 0;
let currentGuess = '';
let gameOver = false;
let stats = JSON.parse(localStorage.getItem('wordleStats') || '{"played":0,"won":0,"streak":0,"maxStreak":0}');

// ===== INIT =====
function init() {
  solution = SOLUTIONS[Math.floor(Math.random() * SOLUTIONS.length)].toUpperCase();
  currentRow = 0;
  currentCol = 0;
  currentGuess = '';
  gameOver = false;
  buildBoard();
  buildKeyboard();
  hideModal();
}

// ===== BOARD =====
function buildBoard() {
  const board = document.getElementById('board');
  board.innerHTML = '';
  for (let r = 0; r < ROWS; r++) {
    const row = document.createElement('div');
    row.className = 'row';
    row.id = `row-${r}`;
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.id = `cell-${r}-${c}`;
      row.appendChild(cell);
    }
    board.appendChild(row);
  }
}

// ===== KEYBOARD =====
function buildKeyboard() {
  const layout = [
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L','Ñ'],
    ['ENTER','Z','X','C','V','B','N','M','⌫']
  ];
  const kb = document.getElementById('keyboard');
  kb.innerHTML = '';
  layout.forEach(row => {
    const r = document.createElement('div');
    r.className = 'kb-row';
    row.forEach(key => {
      const btn = document.createElement('button');
      btn.className = 'key' + (key.length > 1 ? ' wide' : '');
      btn.textContent = key;
      btn.id = `key-${key}`;
      btn.addEventListener('click', () => handleKey(key));
      r.appendChild(btn);
    });
    kb.appendChild(r);
  });
}

// ===== INPUT =====
function handleKey(key) {
  if (gameOver) return;
  if (key === 'ENTER') return submitGuess();
  if (key === '⌫' || key === 'BACKSPACE') return deleteLetter();
  if (/^[A-ZÑ]$/.test(key) && currentCol < COLS) return addLetter(key);
}

function addLetter(letter) {
  const cell = document.getElementById(`cell-${currentRow}-${currentCol}`);
  cell.textContent = letter;
  cell.classList.add('filled');
  currentGuess += letter;
  currentCol++;
}

function deleteLetter() {
  if (currentCol === 0) return;
  currentCol--;
  currentGuess = currentGuess.slice(0, -1);
  const cell = document.getElementById(`cell-${currentRow}-${currentCol}`);
  cell.textContent = '';
  cell.classList.remove('filled');
}

// ===== GUESS =====
function submitGuess() {
  if (currentCol < COLS) {
    showMessage('Faltan letras');
    shakeRow(currentRow);
    return;
  }
  const guess = currentGuess.toLowerCase();
  if (!ALL_WORDS.has(guess)) {
    showMessage('No está en la lista');
    shakeRow(currentRow);
    return;
  }
  revealGuess(currentGuess);
}

function revealGuess(guess) {
  const sol = solution;
  const result = new Array(COLS).fill('absent');
  const solArr = [...sol];
  const guessArr = [...guess];

  // First pass: correct positions
  for (let i = 0; i < COLS; i++) {
    if (guessArr[i] === solArr[i]) {
      result[i] = 'correct';
      solArr[i] = null;
    }
  }
  // Second pass: present but wrong position
  for (let i = 0; i < COLS; i++) {
    if (result[i] !== 'correct') {
      const idx = solArr.indexOf(guessArr[i]);
      if (idx !== -1) {
        result[i] = 'present';
        solArr[idx] = null;
      }
    }
  }

  // Animate cells
  for (let i = 0; i < COLS; i++) {
    setTimeout(() => {
      const cell = document.getElementById(`cell-${currentRow}-${i}`);
      cell.classList.add('reveal', result[i]);
      updateKeyboard(guessArr[i], result[i]);
    }, i * 300);
  }

  setTimeout(() => {
    if (guess === sol) {
      gameOver = true;
      stats.played++;
      stats.won++;
      stats.streak++;
      stats.maxStreak = Math.max(stats.streak, stats.maxStreak);
      saveStats();
      bounceRow(currentRow);
      setTimeout(() => showModal(true), 800);
    } else if (currentRow === ROWS - 1) {
      gameOver = true;
      stats.played++;
      stats.streak = 0;
      saveStats();
      setTimeout(() => showModal(false), 800);
    } else {
      currentRow++;
      currentCol = 0;
      currentGuess = '';
    }
  }, COLS * 300);
}

// ===== KEYBOARD STATE =====
function updateKeyboard(letter, state) {
  const key = document.getElementById(`key-${letter}`);
  if (!key) return;
  const order = { absent: 1, present: 2, correct: 3 };
  const current = key.classList.contains('correct') ? 'correct'
                : key.classList.contains('present') ? 'present'
                : key.classList.contains('absent') ? 'absent' : null;
  if (!current || order[state] > order[current]) {
    key.classList.remove('correct', 'present', 'absent');
    key.classList.add(state);
  }
}

// ===== UI HELPERS =====
function showMessage(msg) {
  const el = document.getElementById('message');
  el.textContent = msg;
  el.style.opacity = 1;
  setTimeout(() => { el.style.opacity = 0; }, 1500);
}

function shakeRow(row) {
  const r = document.getElementById(`row-${row}`);
  r.querySelectorAll('.cell').forEach(c => {
    c.classList.add('shake');
    setTimeout(() => c.classList.remove('shake'), 500);
  });
}

function bounceRow(row) {
  const r = document.getElementById(`row-${row}`);
  r.querySelectorAll('.cell').forEach((c, i) => {
    setTimeout(() => {
      c.classList.add('bounce');
      setTimeout(() => c.classList.remove('bounce'), 600);
    }, i * 100);
  });
}

// ===== MODAL =====
function showModal(won) {
  const modal = document.getElementById('modal');
  const title = document.getElementById('modal-title');
  const text = document.getElementById('modal-text');
  title.textContent = won ? '¡Felicidades! 🎉' : 'Fin del juego';
  text.textContent = won
    ? `Lo lograste en ${currentRow + 1}/${ROWS}`
    : `La palabra era: ${solution}`;
  document.getElementById('stats').innerHTML = `
    <div><span>${stats.played}</span>Jugadas</div>
    <div><span>${stats.played ? Math.round(stats.won/stats.played*100) : 0}%</span>Victorias</div>
    <div><span>${stats.streak}</span>Racha</div>
    <div><span>${stats.maxStreak}</span>Máx. racha</div>
  `;
  modal.classList.remove('hidden');
}

function hideModal() {
  document.getElementById('modal').classList.add('hidden');
}

function saveStats() {
  localStorage.setItem('wordleStats', JSON.stringify(stats));
}

// ===== EVENTS =====
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === 'Enter') return handleKey('ENTER');
  if (e.key === 'Backspace') return handleKey('⌫');
  const letter = e.key.toUpperCase();
  if (/^[A-ZÑ]$/.test(letter)) handleKey(letter);
});

document.getElementById('modal-btn').addEventListener('click', init);

// ===== START =====
init();
