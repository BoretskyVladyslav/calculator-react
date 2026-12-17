import { describe, expect, it } from 'vitest'
import { add, calculate, divide, multiply, power, subtract } from './calculator.js'

describe('calculator', () => {
  it('додає два додатні числа', () => {
    expect(add(2, 3)).toBe(5)
  })

  it('віднімає з відʼємним результатом', () => {
    expect(subtract(2, 5)).toBe(-3)
  })

  it('множить на нуль', () => {
    expect(multiply(7, 0)).toBe(0)
  })

  it('ділить з дробовим результатом', () => {
    expect(divide(1, 4)).toBe(0.25)
  })

  it('підносить до степеня', () => {
    expect(power(2, 3)).toBe(8)
  })

  it('підносить до нульового степеня', () => {
    expect(power(5, 0)).toBe(1)
  })

  it('кидає помилку при діленні на нуль', () => {
    expect(() => divide(1, 0)).toThrow('нуль')
  })

  it('кидає помилку для невідомої операції', () => {
    expect(() => calculate('sqrt', 2, 3)).toThrow('sqrt')
  })

  it.each([
    ['add', 2, 3, 5],
    ['subtract', 2, 5, -3],
    ['multiply', 7, 0, 0],
    ['divide', 1, 4, 0.25],
    ['power', 2, 4, 16],
  ])('calculate(%s, %s, %s) = %s', (op, a, b, expected) => {
    expect(calculate(op, a, b)).toBe(expected)
  })
})
