// Variables globales
let display = document.getElementById('box');
let history = document.getElementById('last_operation_history');
let currentValue = '0';
let previousValue = '';
let operator = null;
let lastOperator = null;
let justPressedEqual = false;

// Mise à jour de l'affichage
function updateDisplay(value) {
  currentValue = String(value);
  display.textContent = currentValue;
}

// Gestion des nombres et du point décimal
function button_number(value) {
  if (value === '=') {
    button_equal();
    return;
  }
  
  if (['+', '-', '*', '/'].includes(value)) {
    handleOperator(value);
    return;
  }
  
  if (value === '.') {
    if (!currentValue.includes('.')) {
      currentValue += value;
      updateDisplay(currentValue);
    }
    return;
  }
  
  // Chiffres normaux
  if (justPressedEqual) {
    currentValue = value;
    justPressedEqual = false;
  } else if (currentValue === '0') {
    currentValue = value;
  } else {
    currentValue += value;
  }
  updateDisplay(currentValue);
}

// Gestion des opérateurs
function handleOperator(op) {
  if (justPressedEqual) {
    previousValue = currentValue;
    justPressedEqual = false;
  } else if (previousValue !== '' && operator && currentValue !== '') {
    performCalculation();
    previousValue = currentValue;
  } else if (previousValue === '') {
    previousValue = currentValue;
  }
  
  operator = op;
  lastOperator = op;
  currentValue = '0';
}

// Calcul
function performCalculation() {
  if (operator === null || previousValue === '' || currentValue === '') {
    return;
  }
  
  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);
  let result = 0;
  
  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      if (current === 0) {
        result = 'Erreur';
      } else {
        result = prev / current;
      }
      break;
  }
  
  updateDisplay(result);
  return result;
}

// Bouton égal
function button_equal() {
  if (operator === null || previousValue === '' || currentValue === '') {
    return;
  }
  
  const result = performCalculation();
  history.textContent = previousValue + ' ' + operator + ' ' + currentValue + ' =';
  
  previousValue = '';
  operator = null;
  justPressedEqual = true;
}

// Effacer tout (C)
function button_clear() {
  currentValue = '0';
  previousValue = '';
  operator = null;
  lastOperator = null;
  justPressedEqual = false;
  updateDisplay('0');
  history.textContent = '';
}

// Effacer entrée (CE)
function clear_entry() {
  currentValue = '0';
  updateDisplay('0');
}

// Backspace
function backspace_remove() {
  if (currentValue.length > 1) {
    currentValue = currentValue.slice(0, -1);
  } else {
    currentValue = '0';
  }
  updateDisplay(currentValue);
}

// Plus/Moins
function plus_minus() {
  const num = parseFloat(currentValue);
  currentValue = String(-num);
  updateDisplay(currentValue);
}

// Pourcentage
function calculate_percentage() {
  const num = parseFloat(currentValue);
  const percent = num / 100;
  updateDisplay(percent);
  currentValue = String(percent);
}

// Puissance 2
function power_of() {
  const num = parseFloat(currentValue);
  const result = num * num;
  updateDisplay(result);
  currentValue = String(result);
}

// Racine carrée
function square_root() {
  const num = parseFloat(currentValue);
  if (num < 0) {
    updateDisplay('Erreur');
    currentValue = 'Erreur';
  } else {
    const result = Math.sqrt(num);
    updateDisplay(result);
    currentValue = String(result);
  }
}

// 1/x (inverse)
function division_one() {
  const num = parseFloat(currentValue);
  if (num === 0) {
    updateDisplay('Erreur');
    currentValue = 'Erreur';
  } else {
    const result = 1 / num;
    updateDisplay(result);
    currentValue = String(result);
  }
}

// Initialisation
window.addEventListener('load', function() {
  updateDisplay('0');
});
