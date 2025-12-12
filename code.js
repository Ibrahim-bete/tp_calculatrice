// Sélection de l'écran et des boutons
const display = document.getElementById('display'); // Assure-toi que l'input ou div d'écran a id="display"
const buttons = document.querySelectorAll('button');

let current = '';       // saisie en cours (string)
let previous = '';      // précédente valeur (string)
let operator = null;    // '+', '-', '*', '/'
let justEvaluated = false;

// Utilitaires
function toNumber(str) {
  const n = parseFloat(str);
  return Number.isFinite(n) ? n : 0;
}

function calculate(aStr, bStr, op) {
  const a = toNumber(aStr);
  const b = toNumber(bStr);
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? 'Erreur' : a / b;
    default: return b;
  }
}

function updateDisplay(value) {
  display.value !== undefined ? display.value = value : display.textContent = value;
}

function handleDigit(d) {
  if (justEvaluated) { // nouvelle saisie après un '='
    current = '';
    justEvaluated = false;
  }
  // Éviter deux points
  if (d === '.' && current.includes('.')) return;
  // Éviter 0 initial non décimal
  if (d !== '.' && current === '0') current = '';
  current += d;
  updateDisplay(current);
}

function handleOperator(op) {
  if (current === '' && previous !== '') {
    operator = op; // changer d’opérateur
    return;
  }
  if (previous === '') {
    previous = current || '0';
  } else if (operator && current !== '') {
    const res = calculate(previous, current, operator);
    previous = String(res);
    updateDisplay(previous);
  }
  operator = op;
  current = '';
  justEvaluated = false;
}

function handleEqual() {
  if (!operator || current === '' || previous === '') return;
  const res = calculate(previous, current, operator);
  updateDisplay(res);
  current = String(res);
  previous = '';
  operator = null;
  justEvaluated = true;
}

function handleClear() {
  current = '';
  previous = '';
  operator = null;
  justEvaluated = false;
  updateDisplay('0');
}

// Lier les boutons (en se basant sur leur texte)
buttons.forEach(btn => {
  const val = btn.textContent.trim();
  btn.addEventListener('click', () => {
    if (/^[0-9]$/.test(val) || val === '.') {
      // **Chiffre/point:** saisir
      handleDigit(val);
    } else if (['+', '-', '×', '*', '÷', '/'].includes(val)) {
      // **Opérateur:** normaliser ×/÷
      const op = (val === '×') ? '*' : (val === '÷') ? '/' : val;
      handleOperator(op);
    } else if (val === '=') {
      // **Égal:** calculer
      handleEqual();
    } else if (val.toUpperCase() === 'C' || val.toUpperCase() === 'AC') {
      // **Clear:** réinitialiser
      handleClear();
    }
  });
});

// Initialiser l’écran
updateDisplay('0');