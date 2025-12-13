let currentOperation = '';
let operationHistory = '';
let resultDisplayed = false;

// Affiche la valeur actuelle dans la boîte
function updateDisplay(value) {
    const display = document.getElementById('box');
    if (resultDisplayed) {
        display.innerText = value;
        resultDisplayed = false;
    } else {
        display.innerText += value;
    }
}

// Ajoute un numéro ou un opérateur à l'affichage
function button_number(value) {
    const display = document.getElementById('box');
    
    // Réinitialiser l'affichage si l'égal a été pressé
    if (value === '=') {
        calculate();
        return;
    }
    
    // Accepter que l'utilisateur utilise seulement un opérateur à la fois
    if (['+', '-', '*', '/'].includes(value) && display.innerText.slice(-1).match(/[+\-*/]/)) {
        return; // Doit ignorer la double entrée d'opérateurs
    }
    
    updateDisplay(value);
}

// Efface les entrées de l'affichage
function clear_entry() {
    const display = document.getElementById('box');
    display.innerText = 'zéro';
}

// Efface totalement
function button_clear() {
    clear_entry();
    currentOperation = '';
    operationHistory = '';
}

// Retourne en arrière une suppression
function backspace_remove() {
    const display = document.getElementById('box');
    currentOperation = display.innerText;
    display.innerText = currentOperation.slice(0, -1) || 'zéro';
}

// Calcule le pourcentage
function calculate_percentage() {
    const display = document.getElementById('box');
    const value = parseFloat(display.innerText);
    display.innerText = value / 100;
}

// Calcule l'opération
function calculate() {
    const display = document.getElementById('box');
    const operation = display.innerText;
    try {
        // Évaluer l'opération (peut être dangereux avec des entrées non sécurisées)
        const result = eval(operation.replace(/×/g, '*').replace(/÷/g, '/'));
        display.innerText = result;
        operationHistory += `${operation} = ${result}\n`;
        document.getElementById('last_operation_history').innerText = operationHistory;
        resultDisplayed = true;
    } catch (error) {
        display.innerText = 'Erreur';
    }
}

// Effectue l'exponentiation
function power_of() {
    const display = document.getElementById('box');
    const value = parseFloat(display.innerText);
    display.innerText = value * value;
}

// Calcule la racine carrée
function square_root() {
    const display = document.getElementById('box');
    const value = parseFloat(display.innerText);
    display.innerText = Math.sqrt(value);
}

// Change le signe
function plus_minus() {
    const display = document.getElementById('box');
    const value = parseFloat(display.innerText);
    display.innerText = -value;
}

// Fonction principale pour gérer le nombre de caractères dans l'affichage
function handleInput(value) {
    const display = document.getElementById('box');
    if (display.innerText === 'zéro' || resultDisplayed) {
        display.innerText = '';
        resultDisplayed = false;
    }
    display.innerText += value;
}
