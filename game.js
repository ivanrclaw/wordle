// ===== WORD LISTS =====
const WORDS = [
  "abuel","acero","actos","adios","agudo","aguja","aires","altar","amado","amiga","amigo","angel","anima","anote","antes","apodo","arder","arena","arroz","audio",
  "bajar","bando","barco","barra","basta","bello","besos","bicho","blusa","bomba","bordo","bosque","brote","bruja","bruto","bueno","busca","buzon","cabra","cacao",
  "calle","campa","campo","canal","canto","carne","carro","casas","casco","causa","cerco","cerdo","chico","chile","cielo","cinco","cines","clara","claro","clase",
  "clavo","comer","copas","coral","coraz","corte","cosas","crema","creer","crudo","cruel","cubre","cuero","cueva","culpa","curar","danza","datos","deber","decir",
  "dedos","dejar","denso","desde","deseo","dicha","dicho","dieta","digno","diosa","disco","dobla","dolor","dosis","drama","dulce","duros","ecoja","efect","ejote",
  "elote","emana","emite","empuj","encio","enojo","entre","envio","eriza","error","escas","esmal","espia","estar","etapa","evita","exito","extra","fallo","farsa",
  "feliz","fiera","fiesta","figma","finca","firma","fiscal","flaca","flaco","flora","flota","fondo","forma","forro","frase","freir","freno","fuego","fuera","fuero",
  "fuert","fugaz","fumar","furia","gallo","ganas","garra","gasas","gasto","gatos","gemir","gener","gente","gesto","gigas","giran","globo","gober","golpe","gorra",
  "grado","grano","grasa","grave","grieta","grito","grues","grupo","guapo","guera","guero","guia","gusto","haber","hacer","hacha","hacia","hadas","hagan","haras",
  "harto","hasta","hayar","hazlo","hecho","herir","hielo","hierro","hijos","hilo","hogar","hojas","hondo","honor","hora","horas","horno","hotel","huevo","humor",
  "ideal","ideas","igual","india","indio","irana","islas","jabon","jamas","jaula","jefes","joven","jugar","junto","jurar","justo","kilos","labor","lados","ladra",
  "lago","lanza","lapiz","largo","latas","lavar","leche","lecho","lejos","lenta","lento","leona","letra","libre","libro","ligar","ligas","limon","linea","llama",
  "llano","llave","llena","lleno","llora","lluvia","lobo","locos","logro","lomas","lucha","luego","lugar","lunar","luvia","macho","madre","magna","malas","malos",
  "manda","manos","manta","marca","marea","margo","marzo","matar","mayor","mecha","medir","mejor","menor","menos","mente","mesas","meter","metro","miedo","mirar",
  "mismo","mitad","modal","modas","mojar","moler","monta","monte","moral","morir","mosca","motos","movil","mucho","muela","muere","mujer","multa","mundo","mural",
  "muslo","mutuo","nacer","nacil","nadie","naipe","nariz","natal","naval","naves","negro","nevar","nicho","nieve","nimio","nivel","noble","noche","nones","norma",
  "norte","notar","notas","novia","novio","nubes","nuera","nueve","nuevo","nunca","obrar","obras","obten","ocaso","ochos","odiar","oeste","oigan","oirlo","ojala",
  "ojito","olivo","olvid","opera","orada","orden","oreja","orina","orzar","osado","oscil","oscur","ovada","ovulo","oxida","pacas","pacer","padre","pagar","palas",
  "palma","palos","panal","papel","parar","pared","parir","parte","pasar","paseo","pasto","patio","pecas","pedir","pegar","pelar","pelos","penar","peor","peras",
  "perla","perro","pesar","pesca","pezon","picar","pieza","pilar","pilln","pillo","pilas","pinos","pinta","pinto","piojo","pipas","pisar","pista","placa","plaga",
  "plana","plano","plata","playa","plaza","plazo","plena","pleno","pluma","pobre","pocas","poder","poema","poeta","polen","polis","pollo","polvo","poner","porro",
  "porte","posar","poste","potro","pozos","prado","prima","primo","prisa","prosa","prueba","pudor","pueblo","puente","pugna","pulir","pulso","punal","punta","punto",
  "queso","quien","quita","quiza","rabia","radar","ramas","rampa","rapar","rarez","rata","raton","razon","recia","recio","redes","regla","reino","rejas","reloj",
  "remar","renta","resto","retar","reves","rezar","ricas","ricos","riego","rimar","risas","robar","roble","rocas","rodar","rodeo","rogar","rojas","rojos","rompe",
  "ropa","rosas","rosca","rotar","rubia","rubio","rubor","rueda","rugir","ruido","ruina","rural","saber","sable","sacar","sacra","sacud","sagaz","saint","salsa",
  "santo","sarna","satis","sedar","segun","selva","seman","senal","sender","senos","señor","seres","seria","serie","serio","serpe","servo","sesgo","sexto","silla",
  "sismo","sobra","sobre","socio","solar","soldo","solos","somos","sonar","sonar","sopla","sordo","sorbo","sorna","sosar","sotil","suave","subir","sucio","sueco",
  "suela","suelo","suena","sueno","suero","sufre","suite","sumar","super","surco","surge","susto","tabla","tacos","talco","talle","tambor","tanto","tapon","tarea",
  "tarde","techo","telar","temer","tempo","tenaz","tengo","tenor","teñir","terco","terna","tesis","tiene","tierra","tieso","tigre","tiple","tirar","tirón","tiros",
  "tocar","todas","todos","toldo","tomar","tonta","tonto","topar","toque","toral","torca","torpe","torso","tosco","total","traba","traer","trago","traje","trama",
  "trapo","trata","trato","trece","treta","trigo","tripa","trono","tropa","trote","truco","truen","tumba","tumor","tunda","turno","tutor","ubica","ultra","unica",
  "unico","unida","unido","untar","urnas","usado","usted","vacas","vagar","valla","valor","vamos","vapor","vasco","vasto","vayas","veces","vejez","velar","veloz",
  "vemos","vende","venir","venta","veras","verde","verso","vespa","vicio","vida","vieja","viejo","vigas","vigor","villa","vinco","viral","vista","visto","vital",
  "viuda","vivaz","viven","vivir","vocal","voces","voila","volar","voleo","votar","vuelo","yacer","yates","yegua","yendo","yermo","yerro","yesca","yihad","yogur",
  "zafar","zagal","zambo","zanja","zarpa","zocas","zombi","zona","zonas","zorra","zorro","zueco","zurda","zurdo"
];

// All valid 5-letter words for checking guesses (includes solution words + more)
const VALID = new Set(WORDS);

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
  solution = WORDS[Math.floor(Math.random() * WORDS.length)].toUpperCase();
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
  const guess = currentGuess;
  if (!VALID.has(guess.toLowerCase())) {
    showMessage('No está en la lista');
    shakeRow(currentRow);
    return;
  }
  revealGuess(guess);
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
