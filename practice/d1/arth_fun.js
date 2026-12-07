// node practice/d1/arth_fun.js

function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber
}

function subtract(firstNumber, secondNumber) {
  return firstNumber - secondNumber
}

function multiply(firstNumber, secondNumber) {
  return firstNumber * secondNumber
}

function divide(firstNumber, secondNumber) {
  if (secondNumber === 0) {
    throw new RangeError('Cannot divide by zero')
  }

  return firstNumber / secondNumber
}

function remainder(firstNumber, secondNumber) {
  return firstNumber % secondNumber
}

function power(firstNumber, secondNumber) {
  return firstNumber ** secondNumber
}

const firstNumber = 12
const secondNumber = 4

console.log(`Addition: ${add(firstNumber, secondNumber)}`)
console.log(`Subtraction: ${subtract(firstNumber, secondNumber)}`)
console.log(`Multiplication: ${multiply(firstNumber, secondNumber)}`)
console.log(`Division: ${divide(firstNumber, secondNumber)}`)
console.log(`Remainder: ${remainder(firstNumber, secondNumber)}`)
console.log(`Power: ${power(firstNumber, secondNumber)}`)