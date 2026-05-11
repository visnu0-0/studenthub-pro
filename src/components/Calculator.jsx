import { useState } from 'react'
import '../styles/Calculator.css'

function Calculator() {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState(null)
  const [operation, setOperation] = useState(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const handleNumberClick = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num))
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? String(num) : display + num)
    }
  }

  const handleDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
  }

  const handleOperation = (nextOperation) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const result = calculate(previousValue, inputValue, operation)
      setDisplay(String(result))
      setPreviousValue(result)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = (prev, current, op) => {
    switch (op) {
      case '+':
        return prev + current
      case '-':
        return prev - current
      case '*':
        return prev * current
      case '/':
        return prev / current
      case '%':
        return prev % current
      default:
        return current
    }
  }

  const handleEquals = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const result = calculate(previousValue, inputValue, operation)
      setDisplay(String(result))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(true)
    }
  }

  const handleClear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const handleDelete = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1))
    } else {
      setDisplay('0')
    }
  }

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1))
  }

  return (
    <div className="calculator-container">
      <div className="calculator-card">
        <h1>🧮 Calculator</h1>
        <div className="calculator">
          <div className="display">{display}</div>
          <div className="buttons-grid">
            <button onClick={handleClear} className="btn btn-function">AC</button>
            <button onClick={handleDelete} className="btn btn-function">DEL</button>
            <button onClick={handleToggleSign} className="btn btn-function">+/-</button>
            <button onClick={() => handleOperation('/')} className="btn btn-operator">÷</button>

            <button onClick={() => handleNumberClick(7)} className="btn btn-number">7</button>
            <button onClick={() => handleNumberClick(8)} className="btn btn-number">8</button>
            <button onClick={() => handleNumberClick(9)} className="btn btn-number">9</button>
            <button onClick={() => handleOperation('*')} className="btn btn-operator">×</button>

            <button onClick={() => handleNumberClick(4)} className="btn btn-number">4</button>
            <button onClick={() => handleNumberClick(5)} className="btn btn-number">5</button>
            <button onClick={() => handleNumberClick(6)} className="btn btn-number">6</button>
            <button onClick={() => handleOperation('-')} className="btn btn-operator">−</button>

            <button onClick={() => handleNumberClick(1)} className="btn btn-number">1</button>
            <button onClick={() => handleNumberClick(2)} className="btn btn-number">2</button>
            <button onClick={() => handleNumberClick(3)} className="btn btn-number">3</button>
            <button onClick={() => handleOperation('+')} className="btn btn-operator">+</button>

            <button onClick={() => handleNumberClick(0)} className="btn btn-number btn-zero">0</button>
            <button onClick={handleDecimal} className="btn btn-number">.</button>
            <button onClick={handleEquals} className="btn btn-equals">=</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Calculator
