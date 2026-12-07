// node practice/d1/arr_ops.js

const fruits = ['apple', 'banana', 'orange']
console.log('Create array:', fruits)

console.log('Access fruits[0]:', fruits[0])

console.log('Before update:', fruits)
fruits[1] = 'pear'
console.log('After updating index 1 to pear:', fruits)

console.log('Before push:', fruits)
fruits.push('grape')
console.log('After push(grape):', fruits)

console.log('Before unshift:', fruits)
fruits.unshift('mango')
console.log('After unshift(mango):', fruits)

const lastFruit = fruits.pop()
console.log(`Removed from end with pop(): ${lastFruit}`)
console.log('Array after pop():', fruits)

const firstFruit = fruits.shift()
console.log(`Removed from start with shift(): ${firstFruit}`)
console.log('Array after shift():', fruits)

const removedFruits = fruits.splice(1, 1)
console.log('Removed at index 1 with splice(1, 1):', removedFruits)
console.log('Array after splice():', fruits)

console.log('Array length:', fruits.length)
console.log('Contains apple:', fruits.includes('apple'))

console.log('Remaining fruits:')
for (const fruit of fruits) {
  console.log(fruit)
}