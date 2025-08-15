/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/

let currentInput = '';
let previousInput = '';
let operator = '';


/*------------------------ Cached Element References ------------------------*/

const display = document.querySelector('.display');
const calculator = document.querySelector('#calculator');
/*----------------------------- Event Listeners -----------------------------*/

calculator.addEventListener('click', function (event) {
    const value = event.target.innerText;
  
    // Only handle button clicks
    if (!event.target.classList.contains('button')) return;
  
    if (event.target.classList.contains('number')) {
      handleNumber(value);
    } else if (event.target.classList.contains('operator')) {
      handleOperator(value);
    } else if (event.target.classList.contains('equals')) {
      handleEquals();
    }
  
    updateDisplay();
  });
/*-------------------------------- Functions --------------------------------*/
function handleNumber(num) {
    currentInput += num;
  }
  
  function handleOperator(op) {
    if (op === 'C') {
      currentInput = '';
      previousInput = '';
      operator = '';
    } else {
      if (currentInput === '') return;
      previousInput = currentInput;
      currentInput = '';
      operator = op;
    }
  }
  
  function handleEquals() {
    let result;
    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
  
    if (isNaN(prev) || isNaN(curr)) return;
  
    switch (operator) {
      case '+':
        result = prev + curr;
        break;
      case '-':
        result = prev - curr;
        break;
      case '*':
        result = prev * curr;
        break;
      case '/':
        result = prev / curr;
        break;
      default:
        return;
    }
  
    currentInput = result.toString();
    previousInput = '';
    operator = '';
  }
  
  function updateDisplay() {
    display.innerText = currentInput || previousInput || '0';
  }