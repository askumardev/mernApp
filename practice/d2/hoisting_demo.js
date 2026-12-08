// node practice/d2/hoisting_demo.js

console.log('====================')
console.log('1. var hoisting')
console.log('====================')

console.log('Before declaration:', hoistedVar)
// hoistedVar is hoisted and initialized with undefined.
var hoistedVar = 10
console.log('After declaration:', hoistedVar)

// var can be redeclared in the same function/global scope.
var hoistedVar = 20
console.log('After var redeclaration:', hoistedVar)

function varScopeExample() {
  var functionValue = 'available throughout this function'

  if (true) {
    var blockIgnoredByVar = 'var ignores block scope'
  }

  console.log(functionValue)
  console.log(blockIgnoredByVar)
}

varScopeExample()

try {
  console.log(blockIgnoredByVar)
} catch (error) {
  console.log('Outside var function scope:', error.name)
  console.log('Reason:', error.message)
}


console.log('\n====================')
console.log('2. let hoisting and TDZ')
console.log('====================')

// Reading let before its declaration throws ReferenceError.
try {
  console.log(tdzLet)
} catch (error) {
  console.log(error.name + ':', error.message)
}

let tdzLet = 30
console.log('After declaration:', tdzLet)

// let cannot be redeclared in the same scope.
// let tdzLet = 40
// SyntaxError: Identifier 'tdzLet' has already been declared

// let is block-scoped.
if (true) {
  let blockLet = 'available only in this block'
  console.log(blockLet)
}

try {
  console.log(blockLet)
} catch (error) {
  console.log(error.name + ':', error.message)
}

// let can be reassigned.
let reassignedValue = 1
reassignedValue = 2
console.log('Reassigned let:', reassignedValue)


console.log('\n====================')
console.log('3. const hoisting and TDZ')
console.log('====================')

// Reading const before its declaration throws ReferenceError.
try {
  console.log(tdzConst)
} catch (error) {
  console.log(error.name + ':', error.message)
}

const tdzConst = 50
console.log('After declaration:', tdzConst)

// const cannot be redeclared.
// const tdzConst = 60
// SyntaxError: Identifier 'tdzConst' has already been declared

// const must be initialized at declaration.
// const missingValue
// SyntaxError: Missing initializer in const declaration

// const cannot be reassigned.
try {
  tdzConst = 60
} catch (error) {
  console.log(error.name + ':', error.message)
}

// const prevents reassignment of the binding, not mutation of an object.
const user = { name: 'Satish' }
user.name = 'Amit'
console.log('Mutated const object:', user)

// This replaces the binding and is also a TypeError.
try {
  // user = { name: 'Rahul' }
  const objectReplacement = () => {
    user = { name: 'Rahul' }
  }
  objectReplacement()
} catch (error) {
  console.log(error.name + ':', error.message)
}


console.log('\n====================')
console.log('4. Shadowing')
console.log('====================')

let shadowedName = 'outer'

{
  let shadowedName = 'inner'
  console.log('Inside block:', shadowedName)
}

console.log('Outside block:', shadowedName)


console.log('\n====================')
console.log('5. Illegal var/let shadowing')
console.log('====================')

// let and const cannot be redeclared in the same scope.
// var value = 1
// let value = 2
// SyntaxError: Identifier 'value' has already been declared

// var can be used alongside let in nested scopes.
var nestedValue = 'outer var'

{
  let nestedValue = 'inner let'
  console.log(nestedValue)
}

console.log(nestedValue)


console.log('\n====================')
console.log('6. Function hoisting')
console.log('====================')

console.log('Function declaration:', declaredFunction())

function declaredFunction() {
  return 'function declaration works before initialization'
}

try {
  console.log(functionExpression())
} catch (error) {
  console.log(error.name + ':', error.message)
}

var functionExpression = function () {
  return 'function expression'
}

console.log('Function expression:', functionExpression())

try {
  console.log(arrowFunction())
} catch (error) {
  console.log(error.name + ':', error.message)
}

let arrowFunction = () => 'arrow function'
console.log('Arrow function:', arrowFunction())
