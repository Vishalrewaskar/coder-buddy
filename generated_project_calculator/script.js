// script.js

// Wait for DOM to load before accessing elements
document.addEventListener('DOMContentLoaded', () => {
    // Calculator class definition
    class Calculator {
        constructor() {
            this.currentValue = '0';
            this.previousValue = '';
            this.operation = null; // can be '+', '-', '×', '÷'
            this.history = [];
            this.displayElement = document.getElementById('display');
            this.historyElement = document.getElementById('history');
        }

        clear() {
            this.currentValue = '0';
            this.previousValue = '';
            this.operation = null;
        }

        delete() {
            if (this.currentValue.length <= 1) {
                this.currentValue = '0';
            } else {
                this.currentValue = this.currentValue.slice(0, -1);
            }
        }

        appendNumber(number) {
            if (this.currentValue === 'Error') {
                this.currentValue = '';
            }
            if (number === '.' && this.currentValue.includes('.')) return;
            if (this.currentValue === '0' && number !== '.') {
                this.currentValue = number;
            } else {
                this.currentValue += number;
            }
        }

        chooseOperation(op) {
            // Normalize Unicode minus to standard hyphen
            if (op === '−') op = '-';
            if (this.currentValue === '') return;
            if (this.previousValue !== '' && this.operation) {
                // Compute intermediate result
                this.compute();
            }
            this.operation = op;
            this.previousValue = this.currentValue;
            this.currentValue = '0';
        }

        compute() {
            if (!this.operation || this.previousValue === '' || this.currentValue === '') {
                return;
            }
            const prev = parseFloat(this.previousValue);
            const current = parseFloat(this.currentValue);
            let result;
            switch (this.operation) {
                case '+':
                    result = prev + current;
                    break;
                case '-':
                    result = prev - current;
                    break;
                case '×':
                    result = prev * current;
                    break;
                case '÷':
                    if (current === 0) {
                        this.currentValue = 'Error';
                        this.previousValue = '';
                        this.operation = null;
                        this.updateDisplay();
                        return;
                    }
                    result = prev / current;
                    break;
                default:
                    return;
            }
            // Add history before updating currentValue
            const entry = `${this.previousValue} ${this.operation} ${this.currentValue}`;
            this.addHistoryEntry(entry);
            this.currentValue = result.toString();
            this.previousValue = '';
            this.operation = null;
        }

        updateDisplay() {
            this.displayElement.textContent = this.currentValue;
        }

        addHistoryEntry(entry) {
            this.history.push(entry);
            if (this.history.length > 5) {
                this.history.shift();
            }
            this.historyElement.innerHTML = '';
            this.history.forEach((e) => {
                const div = document.createElement('div');
                div.textContent = e;
                div.className = 'history-entry';
                this.historyElement.appendChild(div);
            });
        }
    }

    const calculator = new Calculator();

    // Digit buttons
    const digitButtons = document.querySelectorAll('[data-digit]');
    digitButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            calculator.appendNumber(btn.dataset.digit);
            calculator.updateDisplay();
        });
    });

    // Operation buttons
    const operationButtons = document.querySelectorAll('[data-operation]');
    operationButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            calculator.chooseOperation(btn.dataset.operation);
            calculator.updateDisplay();
        });
    });

    // Equals button
    const equalsBtn = document.querySelector('[data-function="equals"]');
    if (equalsBtn) {
        equalsBtn.addEventListener('click', () => {
            calculator.compute();
            calculator.updateDisplay();
        });
    }

    // Clear button
    const clearBtn = document.querySelector('[data-function="clear"]');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            calculator.clear();
            calculator.updateDisplay();
        });
    }

    // Delete button
    const deleteBtn = document.querySelector('[data-function="delete"]');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            calculator.delete();
            calculator.updateDisplay();
        });
    }

    // Decimal button via data-function="decimal" if present
    const decimalBtn = document.querySelector('[data-function="decimal"]');
    if (decimalBtn) {
        decimalBtn.addEventListener('click', () => {
            calculator.appendNumber('.');
            calculator.updateDisplay();
        });
    }

    // History toggle button
    const historyToggleBtn = document.querySelector('[data-function="history"]');
    if (historyToggleBtn) {
        historyToggleBtn.addEventListener('click', () => {
            const currentDisplay = calculator.historyElement.style.display;
            calculator.historyElement.style.display = currentDisplay === 'none' || currentDisplay === '' ? 'block' : 'none';
        });
    }
});
