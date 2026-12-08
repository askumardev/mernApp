# `var`, `let`, and `const` in JavaScript

## Comparison

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function or global | Block | Block |
| Redeclaration | Allowed in the same scope | Not allowed in the same scope | Not allowed in the same scope |
| Reassignment | Allowed | Allowed | Not allowed |
| Hoisting | Hoisted and initialized as `undefined` | Hoisted but not initialized | Hoisted but not initialized |
| Temporal Dead Zone | No | Yes | Yes |
| Global object property | Yes, in browsers | No | No |
| Modern usage | Mainly legacy code | Mutable variables | Default choice |

## 1. `var`

`var` is function-scoped or globally scoped. Variables declared with `var` can be reassigned and redeclared.

```javascript
var course = 'JavaScript'
var course = 'MERN Stack' // Redeclaration is allowed

course = 'Full Stack Development' // Reassignment is allowed
```

### Function scope example

```javascript
function printMessage() {
  var message = 'Hello'
  console.log(message)
}

printMessage()
// console.log(message) // Error: message is not defined
```

### Hoisting example

```javascript
console.log(score) // undefined

var score = 100
```

JavaScript effectively processes it like:

```javascript
var score
console.log(score)
score = 100
```

Because `var` ignores block scope, it can cause unexpected behavior:

```javascript
for (var index = 0; index < 3; index++) {
  // The loop continues
}

console.log(index) // 3
```

## 2. `let`

`let` is block-scoped. It allows reassignment but prevents redeclaration in the same scope.

```javascript
let studentCount = 25
studentCount = 30 // Reassignment is allowed
```

This redeclaration is invalid:

```javascript
let studentCount = 25
let studentCount = 30 // SyntaxError
```

### Block scope example

```javascript
if (true) {
  let status = 'active'
  console.log(status) // active
}

console.log(status) // ReferenceError: status is not defined
```

Use `let` when a variable's value must change:

```javascript
let currentPage = 1
currentPage++
console.log(currentPage) // 2
```

## 3. `const`

`const` is block-scoped and cannot be reassigned.

```javascript
const courseName = 'MERN Stack'
courseName = 'JavaScript' // TypeError
```

Every `const` variable must be initialized when it is declared:

```javascript
const userId // SyntaxError
```

Use `const` for values that should not be assigned another value:

```javascript
const PI = 3.14159
const API_URL = 'https://api.example.com'
```

### Important: `const` does not make objects or arrays immutable

A `const` variable stores a reference to the object or array. The reference cannot change, but the referenced object or array can be modified.

```javascript
const student = {
  name: 'Satish',
  course: 'MERN'
}

student.course = 'Full Stack' // Allowed
console.log(student)
```

```javascript
const colors = ['red', 'green']
colors.push('blue') // Allowed
console.log(colors)
```

This reassignment is invalid because it replaces the entire object or array:

```javascript
const colors = ['red', 'green']
colors = ['blue'] // TypeError
```

## 4. Scope comparison

```javascript
function scopeExample() {
  var a = 1

  if (true) {
    var b = 2
    let c = 3
    const d = 4

    console.log(a, b, c, d)
  }

  console.log(a) // 1
  console.log(b) // 2
  console.log(c) // ReferenceError
  console.log(d) // ReferenceError
}
```

- `a` is available throughout `scopeExample()`.
- `b` is available throughout `scopeExample()` because `var` ignores the `if` block.
- `c` and `d` are available only inside the `if` block.

## 5. Temporal Dead Zone

A `let` or `const` variable remains in the Temporal Dead Zone from the start of its scope until its declaration is executed.

```javascript
console.log(userName) // ReferenceError

let userName = 'Satish'
```

This happens with `const` too:

```javascript
console.log(API_KEY) // ReferenceError

const API_KEY = 'key'
```

Unlike `var`, reading these variables before declaration throws an error instead of returning `undefined`.

## 6. Example: `var` versus `let`

```javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100)
}
```

Output:

```text
3
3
3
```

With `let`, each loop iteration receives a separate binding:

```javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100)
}
```

Output:

```text
0
1
2
```

## 7. General recommendation

Use declarations in this priority:

1. `const` — for values that should keep the same binding.
2. `let` — for values that need reassignment.
3. `var` — normally avoid it in modern JavaScript.

Example:

```javascript
const course = 'MERN Stack'
let progress = 0
const students = []

progress++
students.push('Satish')
```
