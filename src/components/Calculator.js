import React, { useState, useEffect } from 'react';
import '../styles/Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [theme, setTheme] = useState('default');
  const [history, setHistory] = useState([]);

  const playSound = (type) => {
    // Efeitos sonoros podem ser adicionados depois
    console.log(`Playing ${type} sound`);
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
    playSound('clear');
  };

  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
    playSound('click');
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
    playSound('click');
  };

  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);
      
      setDisplay(String(newValue));
      setPreviousValue(newValue);
      
      const historyEntry = `${currentValue} ${getOperationSymbol(operation)} ${inputValue} = ${newValue}`;
      setHistory(prev => [historyEntry, ...prev.slice(0, 4)]);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
    playSound('operation');
  };

  const calculate = (firstValue, secondValue, operation) => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '*':
        return firstValue * secondValue;
      case '/':
        return secondValue !== 0 ? firstValue / secondValue : 'Erro';
      default:
        return secondValue;
    }
  };

  const getOperationSymbol = (op) => {
    switch (op) {
      case '+': return '+';
      case '-': return '−';
      case '*': return '×';
      case '/': return '÷';
      default: return '';
    }
  };

  const toggleTheme = () => {
    const themes = ['default', 'dark', 'pastel', 'neon'];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
    playSound('theme');
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);
    if (previousValue !== null && operation) {
      const result = calculate(previousValue, inputValue, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
      playSound('equals');
    }
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
    playSound('click');
  };

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key >= '0' && e.key <= '9') inputNumber(e.key);
      if (e.key === '.') inputDecimal();
      if (e.key === '+') performOperation('+');
      if (e.key === '-') performOperation('-');
      if (e.key === '*') performOperation('*');
      if (e.key === '/') performOperation('/');
      if (e.key === 'Enter' || e.key === '=') handleEquals();
      if (e.key === 'Escape') clear();
      if (e.key === 'Backspace') handleBackspace();
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [display, waitingForNewValue, previousValue, operation]);

  return (
    <div className={`calculator-container theme-${theme}`}>
      <div className="calculator-header">
        <h1> Calculadora</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          🎨 Trocar Tema
        </button>
      </div>

      <div className="calculator">
        <div className="display-container">
          <div className="operation-display">
            {previousValue !== null && `${previousValue} ${getOperationSymbol(operation)}`}
          </div>
          <div className="display">{display}</div>
        </div>

        <div className="buttons-grid">
          <button className="btn clear" onClick={clear}>C</button>
          <button className="btn backspace" onClick={handleBackspace}>⌫</button>
          <button className="btn operation" onClick={() => performOperation('/')}>÷</button>
          <button className="btn operation" onClick={() => performOperation('*')}>×</button>

          <button className="btn number" onClick={() => inputNumber(7)}>7</button>
          <button className="btn number" onClick={() => inputNumber(8)}>8</button>
          <button className="btn number" onClick={() => inputNumber(9)}>9</button>
          <button className="btn operation" onClick={() => performOperation('-')}>−</button>

          <button className="btn number" onClick={() => inputNumber(4)}>4</button>
          <button className="btn number" onClick={() => inputNumber(5)}>5</button>
          <button className="btn number" onClick={() => inputNumber(6)}>6</button>
          <button className="btn operation" onClick={() => performOperation('+')}>+</button>

          <button className="btn number" onClick={() => inputNumber(1)}>1</button>
          <button className="btn number" onClick={() => inputNumber(2)}>2</button>
          <button className="btn number" onClick={() => inputNumber(3)}>3</button>
          <button className="btn equals" onClick={handleEquals} rowSpan={2}>=</button>

          <button className="btn number zero" onClick={() => inputNumber(0)}>0</button>
          <button className="btn decimal" onClick={inputDecimal}>.</button>
        </div>
      </div>

      {history.length > 0 && (
        <div className="history">
          <h3>📚 Histórico</h3>
          <ul>
            {history.map((entry, index) => (
              <li key={index}>{entry}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="calculator-footer">
        <p>✨ Use seu teclado também! ✨</p>
      </div>
    </div>
  );
};

export default Calculator;