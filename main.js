// ============================================================
// Calculator & Converter - main.js (vanilla JavaScript only)
// ============================================================

// ---------- Selecting elements ----------
const display = document.querySelector('#display');
const calcMessage = document.querySelector('#calc-message');
const keys = document.querySelectorAll('.keys button');
const historyList = document.querySelector('#history-list');
const historyEmpty = document.querySelector('#history-empty');
const clearHistoryBtn = document.querySelector('#clear-history');
const themeToggle = document.querySelector('#theme-toggle');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabSections = document.querySelectorAll('.tab-section');

// ---------- Calculator state ----------
let current = '';              // number being typed
let previous = '';             // first number
let operator = '';             // + - * /
let justCalculated = false;    // Feature 4: flag after "="
let history = [];              // Feature 13: array of { text, result }

const MAX_DIGITS = 12;
const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };

console.log('[App] main.js loaded');

// ============================================================
// Display helpers
// ============================================================

// Show the current expression on the screen
function updateDisplay() {
  let text;
  if (previous !== '') {
    text = `${previous} ${symbols[operator]} ${current}`;
  } else {
    text = current === '' ? '0' : current;
  }
  display.textContent = text;
}

function showMessage(text) {
  calcMessage.textContent = text;
  calcMessage.hidden = false;
  console.log('[Calculator] Message:', text);
}

function hideMessage() {
  calcMessage.hidden = true;
  calcMessage.textContent = '';
}

// Feature 10: remove long decimals like 0.30000000000000004
function roundResult(value) {
  return parseFloat(value.toFixed(8));
}

// ============================================================
// Features 2, 6: numbers and decimal point
// ============================================================

function appendDigit(digit) {
  // Feature 4: a new number after "=" starts a new calculation
  if (justCalculated) {
    current = '';
    justCalculated = false;
  }
  // limit the length of the number
  if (current.replace('-', '').replace('.', '').length >= MAX_DIGITS) {
    console.log('[Calculator] Max digits reached');
    return;
  }
  current = current === '0' ? digit : current + digit;
  updateDisplay();
}

function appendDecimal() {
  if (justCalculated) {
    current = '';
    justCalculated = false;
  }
  if (current === '') {
    current = '0.';                // empty number -> "0."
  } else if (current === '-') {
    current = '-0.';               // minus sign only -> "-0."
  } else if (!current.includes('.')) {
    current += '.';                // only one dot per number
  } else {
    console.log('[Calculator] Number already has a dot');
  }
  updateDisplay();
}

// ============================================================
// Feature 3: basic operations
// ============================================================

function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/':
      if (b === 0) return null;    // Feature 7: divide by zero
      return a / b;
    default: return null;
  }
}

function clearAll() {
  current = '';
  previous = '';
  operator = '';
  justCalculated = false;
  updateDisplay();
}

// Does the calculation, saves history. Returns true if it worked.
function performCalculation() {
  const a = Number(previous);
  const b = Number(current);
  let result = calculate(a, b, operator);

  // Feature 7: friendly error instead of Infinity
  if (operator === '/' && b === 0) {
    clearAll();
    showMessage('Cannot divide by 0');
    return false;
  }
  if (result === null || !Number.isFinite(result)) {
    clearAll();
    showMessage('Error');
    return false;
  }

  result = roundResult(result);    // Feature 10
  const text = `${a} ${symbols[operator]} ${b} = ${result}`;
  console.log('[Calculator] Result:', text);
  addToHistory(text, String(result));

  current = String(result);
  previous = '';
  operator = '';
  justCalculated = true;           // Feature 4
  updateDisplay();
  return true;
}

function handleOperator(op) {
  // operator pressed twice -> just replace the operator
  if (current === '' && previous !== '') {
    // "5 × -3": a minus after another operator starts a negative number
    if (op === '-' && operator !== '-') {
      current = '-';
    } else {
      operator = op;
    }
    updateDisplay();
    return;
  }
  // nothing typed yet: allow a leading minus for negative numbers
  if (current === '') {
    if (op === '-' && previous === '') {
      current = '-';
      updateDisplay();
      return;
    }
    console.log('[Calculator] Type a number first');
    return;
  }
  // only a minus sign was typed: not a number yet
  if (current === '-') {
    console.log('[Calculator] Type a number first');
    return;
  }
  // chained calculation: 1 + 2 + ...
  if (previous !== '' && current !== '') {
    if (!performCalculation()) return;
  }
  previous = current;
  current = '';
  operator = op;
  justCalculated = false;
  console.log('[Calculator] Operator:', op, 'First number:', previous);
  updateDisplay();
}

// Feature 4: equals
function handleEquals() {
  if (previous === '' || operator === '' || current === '' || current === '-') {
    console.log('[Calculator] Nothing to calculate');
    return;
  }
  performCalculation();
}

// ============================================================
// Feature 5: clear and delete
// ============================================================

function deleteLast() {
  if (current === '' && operator !== '') {
    // remove the operator and go back to the first number
    current = previous;
    previous = '';
    operator = '';
  } else {
    current = current.slice(0, -1);
  }
  justCalculated = false;
  updateDisplay();
}

// ============================================================
// Feature 9: percentage and sign
// ============================================================

function percent() {
  if (current === '' || isNaN(Number(current))) return;
  current = String(roundResult(Number(current) / 100));
  updateDisplay();
}

function toggleSign() {
  if (current === '' || isNaN(Number(current))) return;
  current = String(Number(current) * -1);
  updateDisplay();
}

// ============================================================
// One function for buttons AND keyboard
// ============================================================

function handleInput(value) {
  console.log('[Calculator] Input:', value);
  hideMessage();

  if (value >= '0' && value <= '9' && value.length === 1) {
    appendDigit(value);
  } else if (value === '.') {
    appendDecimal();
  } else if (['+', '-', '*', '/'].includes(value)) {
    handleOperator(value);
  } else if (value === '=') {
    handleEquals();
  } else if (value === 'C') {
    clearAll();
  } else if (value === 'DEL') {
    deleteLast();
  } else if (value === '%') {
    percent();
  } else if (value === 'SIGN') {
    toggleSign();
  }
}

// Feature 2: click on calculator buttons
keys.forEach(btn => {
  btn.addEventListener('click', () => handleInput(btn.dataset.value));
});

// Feature 8: keyboard support
document.addEventListener('keydown', e => {
  const calcTab = document.querySelector('#calculator-tab');
  const typingInField = ['INPUT', 'SELECT'].includes(e.target.tagName);
  if (!calcTab.classList.contains('active') || typingInField) return;

  const keyMap = { Enter: '=', '=': '=', Backspace: 'DEL', Escape: 'C' };
  let value = null;

  if (e.key >= '0' && e.key <= '9' && e.key.length === 1) value = e.key;
  else if (['.', '+', '-', '*', '/', '%'].includes(e.key)) value = e.key;
  else if (keyMap[e.key]) value = keyMap[e.key];

  if (value !== null) {
    e.preventDefault();            // stop Enter from clicking a focused button
    console.log('[Keyboard] Key pressed:', e.key);
    handleInput(value);
  }
});

// ============================================================
// Features 11-14: history
// ============================================================

function saveHistory() {
  localStorage.setItem('history', JSON.stringify(history));
  console.log('[History] Saved', history.length, 'items');
}

function renderHistory() {
  historyList.innerHTML = '';
  history.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item.text;
    li.dataset.result = item.result;           // Feature 12
    historyList.prepend(li);                   // newest item ends up on top
  });
  historyEmpty.hidden = history.length > 0;    // empty state
}

function addToHistory(text, result) {
  history.push({ text, result });
  if (history.length > 20) history.shift();    // keep the last 20
  saveHistory();
  renderHistory();
}

// Feature 12: reuse a result (event delegation on the <ul>)
historyList.addEventListener('click', e => {
  if (e.target.tagName === 'LI') {
    current = e.target.dataset.result;
    previous = '';
    operator = '';
    justCalculated = true;
    hideMessage();
    updateDisplay();
    console.log('[History] Reused result:', current);
  }
});

// Feature 14: clear history
clearHistoryBtn.addEventListener('click', () => {
  if (history.length === 0) {
    console.log('[History] Already empty');
    return;
  }
  if (confirm('Clear history?')) {
    history = [];
    historyList.innerHTML = '';
    localStorage.removeItem('history');
    renderHistory();
    console.log('[History] Cleared');
  }
});

// Feature 13: load saved history on start
history = JSON.parse(localStorage.getItem('history')) || [];
console.log('[History] Loaded', history.length, 'items');
renderHistory();

// ============================================================
// Feature 15: tabs
// ============================================================

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    tabSections.forEach(s => s.classList.remove('active'));
    btn.classList.add('active');
    document.querySelector('#' + btn.dataset.tab).classList.add('active');
    console.log('[Tabs] Opened:', btn.dataset.tab);
  });
});

// ============================================================
// Feature 18: input validation (shared by both converters)
// ============================================================

// Returns true when the value is valid, otherwise shows a red message
function validateInput(input, errorEl, allowNegative) {
  const value = input.value.trim();
  let message = '';

  if (value === '' || isNaN(Number(value))) {
    message = 'Please enter a valid number';
  } else if (!allowNegative && Number(value) < 0) {
    message = 'Value cannot be negative';
  }

  if (message) {
    input.classList.add('error');
    errorEl.textContent = message;
    console.log('[Validation]', message);
    return false;
  }
  input.classList.remove('error');
  errorEl.textContent = '';
  return true;
}

// ============================================================
// Features 15 & 16: unit converter (live conversion)
// ============================================================

const unitType = document.querySelector('#unit-type');
const unitInput = document.querySelector('#unit-input');
const unitError = document.querySelector('#unit-error');
const unitResult = document.querySelector('#unit-result');

const unitConversions = {
  'cm-inch': { convert: v => v / 2.54, unit: 'inch', allowNegative: false },
  'inch-cm': { convert: v => v * 2.54, unit: 'cm', allowNegative: false },
  'kg-lb':   { convert: v => v * 2.20462, unit: 'lb', allowNegative: false },
  'lb-kg':   { convert: v => v / 2.20462, unit: 'kg', allowNegative: false },
  'c-f':     { convert: v => v * 9 / 5 + 32, unit: '°F', allowNegative: true },
  'f-c':     { convert: v => (v - 32) * 5 / 9, unit: '°C', allowNegative: true }
};

function convertUnit() {
  const conversion = unitConversions[unitType.value];

  // Feature 16: if the input is empty, show nothing
  if (unitInput.value.trim() === '') {
    unitResult.textContent = '';
    unitInput.classList.remove('error');
    unitError.textContent = '';
    return;
  }
  if (!validateInput(unitInput, unitError, conversion.allowNegative)) {
    unitResult.textContent = '';
    return;
  }

  const result = parseFloat(conversion.convert(Number(unitInput.value)).toFixed(4));
  unitResult.textContent = `${result} ${conversion.unit}`;
  console.log('[Unit]', unitType.value, unitInput.value, '=', result, conversion.unit);
}

unitInput.addEventListener('input', convertUnit);
unitType.addEventListener('change', convertUnit);

// ============================================================
// Feature 17: currency converter
// ============================================================

const rates = { EGP: 1, USD: 0.02, EUR: 0.019 };   // fixed rates

const currencyAmount = document.querySelector('#currency-amount');
const currencyError = document.querySelector('#currency-error');
const currencyFrom = document.querySelector('#currency-from');
const currencyTo = document.querySelector('#currency-to');
const currencyResult = document.querySelector('#currency-result');

// fill the <select> options from the rates object
Object.keys(rates).forEach(code => {
  currencyFrom.add(new Option(code, code));
  currencyTo.add(new Option(code, code));
});
currencyFrom.value = 'EGP';
currencyTo.value = 'USD';

function convertCurrency() {
  if (currencyAmount.value.trim() === '') {
    currencyResult.textContent = '';
    currencyAmount.classList.remove('error');
    currencyError.textContent = '';
    return;
  }
  if (!validateInput(currencyAmount, currencyError, false)) {
    currencyResult.textContent = '';
    return;
  }

  const amount = Number(currencyAmount.value);
  const from = currencyFrom.value;
  const to = currencyTo.value;
  const result = amount / rates[from] * rates[to];
  const rounded = parseFloat(result.toFixed(4));

  currencyResult.textContent = `${rounded} ${to}`;
  console.log('[Currency]', amount, from, '=', rounded, to);
}

currencyAmount.addEventListener('input', convertCurrency);
currencyFrom.addEventListener('change', convertCurrency);
currencyTo.addEventListener('change', convertCurrency);

// ============================================================
// Feature 19: dark / light theme
// ============================================================

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeToggle.textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
}

themeToggle.addEventListener('click', () => {
  const newTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(newTheme);
  localStorage.setItem('theme', newTheme);
  console.log('[Theme] Changed to', newTheme);
});

// load the saved theme on start
applyTheme(localStorage.getItem('theme') || 'light');
console.log('[Theme] Loaded:', localStorage.getItem('theme') || 'light');

// ---------- First render ----------
updateDisplay();
