export function add(a, b) {
  return a + b
}

export function subtract(a, b) {
  return a - b
}

export function multiply(a, b) {
  return a * b
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error('Ділення на нуль неможливе')
  }
  return a / b
}

export function power(a, b) {
  return a ** b
}

const operations = {
  add,
  subtract,
  multiply,
  divide,
  power,
}

export function calculate(op, a, b) {
  const operation = operations[op]
  if (!operation) {
    throw new Error(`Невідома операція: ${op}`)
  }
  return operation(a, b)
}
