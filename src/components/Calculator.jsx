import { useState } from 'react'
import { calculate } from '../calculator.js'

function Calculator() {
  const [firstNumber, setFirstNumber] = useState('')
  const [secondNumber, setSecondNumber] = useState('')
  const [operation, setOperation] = useState('add')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const left = firstNumber.trim()
    const right = secondNumber.trim()

    if (left === '' || right === '') {
      setResult(null)
      setError('Введіть обидва числа')
      return
    }

    try {
      setError('')
      setResult(calculate(operation, Number(left), Number(right)))
    } catch (err) {
      setResult(null)
      setError(err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Перше число
        <input
          type="number"
          step="any"
          value={firstNumber}
          onChange={(event) => setFirstNumber(event.target.value)}
        />
      </label>
      <label>
        Операція
        <select
          aria-label="Операція"
          value={operation}
          onChange={(event) => setOperation(event.target.value)}
        >
          <option value="add">add</option>
          <option value="subtract">subtract</option>
          <option value="multiply">multiply</option>
          <option value="divide">divide</option>
          <option value="power">^ піднести до степеня</option>
        </select>
      </label>
      <label>
        Друге число
        <input
          type="number"
          step="any"
          value={secondNumber}
          onChange={(event) => setSecondNumber(event.target.value)}
        />
      </label>
      <button type="submit">Обчислити</button>
      {result !== null && <p role="status">Результат: {result}</p>}
      {error && (
        <p role="alert" className="error">
          Помилка: {error}
        </p>
      )}
    </form>
  )
}

export default Calculator
