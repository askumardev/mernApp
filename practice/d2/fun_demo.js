// node practice/d2/fun_demo.js

console.log("-------Function declaration----------")
// Function declaration
function greet(name) {
  return `Hello, ${name}!`
}
console.log(greet('Satish'))
//---------------------------------

console.log("-------Function with a default parameter----------")
// Function with a default parameter
function add(firstNumber, secondNumber = 0) {
  return firstNumber + secondNumber
}
console.log('Addition with default value:', add(10))
console.log('Addition with valid parameters:', add(10, 5))
//--------------------------

console.log("-------Function expression----------")
// Function expression
const multiply = function (firstNumber, secondNumber) {
  return firstNumber * secondNumber
}
console.log('Multiplication:', multiply(6, 4))
//--------------------------------------------

console.log("-------Arrow Function----------")
// Arrow function
const square = (number) => number * number
console.log('Square:', square(7))