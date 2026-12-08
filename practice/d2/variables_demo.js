// node practice/d2/variables_demo.js

// const is used for values that should not be reassigned.
const courseName = 'MERN Stack'
const studentCount = 25

// let is used for values that may change.
let isEnrolled = false
isEnrolled = true

// var is function-scoped; let and const are preferred in modern JavaScript.
var legacyValue = 'This uses var'

console.log('Course:', courseName)
console.log('Student count:', studentCount)
console.log('Is enrolled:', isEnrolled)
console.log('Legacy value:', legacyValue)

// Different JavaScript variable data types.
const stringValue = 'Hello'
const numberValue = 42
const booleanValue = true
const undefinedValue = undefined
const nullValue = null
const arrayValue = ['red', 'green', 'blue']
const objectValue = { name: 'Satish', role: 'developer' }

console.log('String:', typeof stringValue)
console.log('Number:', typeof numberValue)
console.log('Boolean:', typeof booleanValue)
console.log('Undefined:', typeof undefinedValue)
console.log('Null:', typeof nullValue)
console.log('Array:', typeof arrayValue)
console.log('Object:', typeof objectValue)

// The variable binding is constant, but an object's properties can change.
objectValue.role = 'full-stack developer'
console.log('Updated object:', objectValue)