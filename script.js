class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operation = undefined;
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;
        
        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('Cannot divide by zero!');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', { maximumFractionDigits: 0 });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        this.currentOperandElement.innerText = 
            this.getDisplayNumber(this.currentOperand) || '0';
        if (this.operation != null) {
            this.previousOperandElement.innerText = 
                `${this.getDisplayNumber(this.previousOperand)} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }
}

// Initialize calculator
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');
const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Get all buttons
const numberButtons = document.querySelectorAll('[data-number]');
const operationButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.getElementById('equals');
const deleteButton = document.getElementById('delete');
const clearButton = document.getElementById('clear');
const decimalButton = document.querySelector('[data-decimal]');

// Add event listeners for number buttons
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.dataset.number);
        calculator.updateDisplay();
        addPressedEffect(button);
    });
});

// Add event listeners for operation buttons
operationButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.dataset.operator);
        calculator.updateDisplay();
        addPressedEffect(button);
    });
});

// Add event listener for equals button
equalsButton.addEventListener('click', () => {
    calculator.compute();
    calculator.updateDisplay();
    addPressedEffect(equalsButton);
});

// Add event listener for clear button
clearButton.addEventListener('click', () => {
    calculator.clear();
    calculator.updateDisplay();
    addPressedEffect(clearButton);
});

// Add event listener for delete button
deleteButton.addEventListener('click', () => {
    calculator.delete();
    calculator.updateDisplay();
    addPressedEffect(deleteButton);
});

// Add event listener for decimal button
decimalButton.addEventListener('click', () => {
    calculator.appendNumber(decimalButton.dataset.decimal);
    calculator.updateDisplay();
    addPressedEffect(decimalButton);
});

// Function to add pressed effect to buttons
function addPressedEffect(button) {
    button.classList.add('pressed');
    setTimeout(() => {
        button.classList.remove('pressed');
    }, 150);
}

// Keyboard support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    
    // Handle numbers
    if (key >= '0' && key <= '9') {
        calculator.appendNumber(key);
        calculator.updateDisplay();
        // Find and animate the corresponding button
        const button = document.querySelector(`[data-number="${key}"]`);
        if (button) addPressedEffect(button);
    }
    
    // Handle decimal point
    if (key === '.' || key === ',') {
        calculator.appendNumber('.');
        calculator.updateDisplay();
        addPressedEffect(decimalButton);
    }
    
    // Handle operations
    if (key === '+') {
        calculator.chooseOperation('+');
        calculator.updateDisplay();
        const button = document.querySelector('[data-operator="+"]');
        if (button) addPressedEffect(button);
    }
    
    if (key === '-') {
        calculator.chooseOperation('-');
        calculator.updateDisplay();
        const button = document.querySelector('[data-operator="-"]');
        if (button) addPressedEffect(button);
    }
    
    if (key === '*') {
        calculator.chooseOperation('×');
        calculator.updateDisplay();
        const button = document.querySelector('[data-operator="×"]');
        if (button) addPressedEffect(button);
    }
    
    if (key === '/') {
        event.preventDefault(); // Prevent browser search
        calculator.chooseOperation('÷');
        calculator.updateDisplay();
        const button = document.querySelector('[data-operator="÷"]');
        if (button) addPressedEffect(button);
    }
    
    // Handle equals
    if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculator.compute();
        calculator.updateDisplay();
        addPressedEffect(equalsButton);
    }
    
    // Handle clear
    if (key === 'Escape' || key.toLowerCase() === 'c') {
        calculator.clear();
        calculator.updateDisplay();
        addPressedEffect(clearButton);
    }
    
    // Handle delete/backspace
    if (key === 'Backspace' || key === 'Delete') {
        calculator.delete();
        calculator.updateDisplay();
        addPressedEffect(deleteButton);
    }
});

// Initialize display
calculator.updateDisplay();
