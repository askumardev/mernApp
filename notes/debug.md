# Debugging JavaScript in Chrome

Chrome DevTools helps you find JavaScript errors, inspect variable values,
pause execution, and step through code one line at a time.

## 1. Open Chrome DevTools

Open a local page in Chrome, then use one of these methods:

- Press `F12`
- Press `Ctrl+Shift+I`
- Press `Cmd+Option+I` on macOS
- Right-click the page and select **Inspect**
- Open the Chrome menu and select **More Tools > Developer Tools**

The main DevTools panels are:

| Panel | Purpose |
|---|---|
| Elements | Inspect HTML and CSS |
| Console | View logs and run JavaScript |
| Sources | Debug JavaScript files |
| Network | Inspect page requests and responses |
| Application | Inspect storage, cookies, and service workers |

## 2. Open the project in the browser

You can open `index.html` directly in Chrome, or serve the project with a local
development server.

To serve a simple static project from the terminal:

```bash
python3 -m http.server 5500
```

Then open:

```text
http://localhost:5500
```

Using a server is safer for most web projects because browser behavior is more
representative of a deployed website.

## 3. Use the Console

Open the **Console** panel to view output from `console.log()`:

```javascript
const name = 'Satish'
console.log(name)
```

Useful console methods include:

```javascript
console.log('Normal message')
console.info('Information message')
console.warn('Warning message')
console.error('Error message')

console.table([
  { name: 'Satish', course: 'MERN' },
  { name: 'Amit', course: 'JavaScript' }
])
```

You can also type JavaScript directly in the Console and press `Enter`:

```javascript
2 + 3
document.querySelector('h3')
```

Press `Shift+Enter` inside the Console when entering a multi-line expression.

## 4. Read Console errors

When code throws an error, Chrome displays the error type, message, file name,
and line number in the Console.

Example:

```javascript
const total = 10
total = 20
```

This produces a `TypeError: Assignment to constant variable.` The file and line
number shown in DevTools identify where the reassignment occurred.

Common browser error types include:

| Error | Meaning |
|---|---|
| `ReferenceError` | A variable or function is not defined or is in the Temporal Dead Zone |
| `TypeError` | A value is used incorrectly |
| `SyntaxError` | JavaScript syntax cannot be parsed |
| `RangeError` | A value is outside an allowed range |

## 5. Use the Sources panel

Open **Sources**, expand the page or workspace, and select a JavaScript file.
Chrome will display the source code and line numbers.

Source maps and a local workspace can make debugging easier:

1. Open **Sources**.
2. Select **Filesystem**.
3. Choose **Add folder**.
4. Select the project directory.
5. Allow Chrome DevTools to connect to the folder.

This lets you edit local files from DevTools and keep browser debugging and
source files synchronized.

## 6. Set breakpoints

A breakpoint pauses JavaScript execution at a selected line.

1. Open **Sources**.
2. Find the JavaScript file.
3. Click in the line-number area.
4. A blue marker indicates an active breakpoint.
5. Refresh or trigger the code again.
6. Execution pauses at the breakpoint.

Example:

```javascript
function calculateTotal(price, quantity) {
  const total = price * quantity
  return total
}

calculateTotal(500, 2)
```

Set a breakpoint on:

```javascript
const total = price * quantity
```

When execution pauses, move to the **Scope** panel to inspect `price`,
`quantity`, and `total`.

## 7. Conditional breakpoints

Right-click a line number and choose **Add conditional breakpoint**.
The code pauses only when the condition is true.

Example:

```javascript
for (let index = 0; index < 10; index++) {
  console.log(index)
}
```

Set the condition:

```text
index === 5
```

Execution pauses only when `index` equals `5`.

## 8. Debugging controls

When execution is paused, use the controls at the top-right of the Sources
panel:

| Control | Action |
|---|---|
| Resume | Continue execution until the next breakpoint |
| Step over | Run the current line and move to the next line |
| Step into | Enter the function called on the current line |
| Step out | Finish the current function and return to its caller |
| Step | Advance to the next executable statement |
| Deactivate breakpoints | Temporarily disable all breakpoints |

### Step over

Use this for a normal function call when you do not need to inspect the
function's internal lines.

### Step into

Use this when you need to inspect the implementation of the called function.

### Step out

Use this when you have finished inspecting a function and want to return to
the code that called it.

## 9. Inspect variables

When execution pauses:

- Open **Scope** to view local and global variables.
- Hover over a variable in the source code.
- Use **Watch** to track a specific expression.
- Type variable or expression names into the Console.

Example watch expressions:

```text
total
price * quantity
user.name
```

## 10. Watch expressions

The **Watch** section lets you observe values after every execution step.

To add a watch:

1. Open **Watch** in the Sources panel.
2. Select **+**.
3. Enter an expression.
4. Continue debugging.

## 11. Pause on exceptions

In **Sources**, open the pause controls and enable:

- **Pause on uncaught exceptions**
- **Pause on caught exceptions** when useful

This pauses execution before an exception is hidden or handled, so you can
inspect the call stack and relevant variables.

Be careful with **Pause on caught exceptions** because libraries and frameworks
may catch many expected errors.

## 12. Inspect the call stack

The **Call Stack** panel shows which function calls led to the paused line.

Use it to:

- Confirm the execution path
- Identify the caller
- Move to earlier stack frames
- Inspect each frame's local variables

Selecting a frame moves the debugger to the associated source location.

## 13. Debug events

Set an event breakpoint to pause when a browser event occurs.

In **Sources**:

1. Open **Event Listener Breakpoints**.
2. Expand **Mouse**, **Keyboard**, or another event category.
3. Select an event such as `click`.
4. Trigger the event on the page.

This is useful for locating the JavaScript function that responds to a button
click or form submission.

## 14. Use break on DOM changes

Right-click an element in **Elements** and choose:

- **Break on subtree modifications**
- **Break on attribute modifications**
- **Break on node removal**

Execution pauses when JavaScript changes the selected element.

This helps debug unexpected DOM updates.

## 15. Inspect Network requests

Open **Network** to debug API calls.

For a request:

1. Select it from the request list.
2. Open **Headers** to inspect the URL, method, status, and headers.
3. Open **Payload** or **Request** to inspect sent data.
4. Open **Preview** or **Response** to inspect returned data.
5. Open **Timing** to inspect where the request spent time.

Use **Preserve log** when navigating or reloading can hide earlier requests.
Use **Disable cache** while testing to ensure Chrome receives fresh resources.

## 16. Debug fetch requests

Example:

```javascript
async function loadHealth() {
  try {
    const response = await fetch('/api/health')
    console.log('Status:', response.status)

    const data = await response.json()
    console.log('Response:', data)
  } catch (error) {
    console.error('Request failed:', error)
  }
}

loadHealth()
```

In DevTools:

- Check **Network** for the request.
- Confirm the HTTP method and status code.
- Inspect the response body.
- Inspect the Console for error messages.
- Set a breakpoint before and after `await fetch()`.

## 17. Debug local storage

Open **Application > Local Storage** to inspect stored values.

JavaScript example:

```javascript
localStorage.setItem('theme', 'dark')
console.log(localStorage.getItem('theme'))
```

Use **Application > Session Storage** for values that belong to the current
browser session.

To remove test data:

```javascript
localStorage.removeItem('theme')
localStorage.clear()
```

## 18. Recommended debugging process

1. Reproduce the issue.
2. Read the Console error.
3. Find the relevant file and line number.
4. Add a breakpoint before the suspicious code.
5. Inspect variables in **Scope**.
6. Use **Step over**, **Step into**, or **Step out**.
7. Test one change at a time.
8. Remove temporary logs and breakpoints.
9. Refresh and verify the correct behavior.

## 19. Common debugging mistakes

- Adding logs everywhere instead of reducing the code scope
- Editing the wrong JavaScript file
- Forgetting to refresh the browser after changing files
- Assuming a value without inspecting it
- Not checking the browser cache
- Ignoring failed or blocked network requests
- Fixing the error message without finding the root cause
- Leaving `console.log()` statements in production code unnecessarily

## 20. Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `F12` | Open DevTools |
| `Ctrl+Shift+I` | Open DevTools |
| `Ctrl+Shift+C` | Open element selection mode |
| `F8` | Resume or pause script execution |
| `F10` | Step over |
| `F11` | Step into |
| `Shift+F11` | Step out |
| `Ctrl+P` | Open a file in Sources |

On macOS, replace `Ctrl` with `Cmd` for many shortcuts.