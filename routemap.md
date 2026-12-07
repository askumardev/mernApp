# MERN Learning Roadmap

Follow the phases in order. For each one, build the small exercise and make
sure you can explain what the code does before moving on.

## Where this project is now

- The Express server serves a static practice homepage from
  `server/public/index.html`.
- `GET /api/health` is the current API endpoint in `server/server.js`.
- MongoDB and Mongoose are listed as server dependencies, but the app does not
  connect to a database yet.
- There is no React frontend yet.

## 1. Web fundamentals

Learn:

- HTML structure and semantic elements
- CSS selectors, box model, Flexbox, and responsive layouts
- Browser devtools and how a browser requests a page

Practice: improve the current homepage and make sure it works on a phone-sized
screen.

## 2. JavaScript essentials

Learn:

- Variables, functions, arrays, objects, and modules
- Array methods, destructuring, and modern JavaScript syntax
- Promises, `async`/`await`, `try`/`catch`, and JSON
- DOM events and using `fetch`

Practice: write a small browser script that fetches `/api/health` and displays
the result on the homepage.

## 3. Git, npm, and project basics

Learn:

- Git status, add, commit, branches, and pushing changes
- `package.json`, npm scripts, dependencies, and lockfiles
- Environment variables and why secrets should not be committed

Practice: make a small change, commit it, and confirm `node_modules` stays
ignored by Git.

## 4. HTTP and REST

Learn:

- Request and response, URLs, headers, and JSON
- HTTP methods: `GET`, `POST`, `PUT`/`PATCH`, and `DELETE`
- Status codes, REST resource URLs, and CORS

Practice: sketch endpoints for a task list, such as `GET /api/tasks` and
`POST /api/tasks`, before implementing them.

## 5. Node.js and Express

Learn:

- Node modules, the event loop, and asynchronous I/O
- Express routes, middleware, request parameters, and response methods
- Input validation, centralized error handling, and configuration

Practice: build task routes in the existing server. Keep route handlers small
and return consistent JSON and status codes.

## 6. MongoDB and Mongoose

Learn:

- Documents, collections, CRUD operations, and basic queries
- Mongoose connections, schemas, models, validation, and indexes
- Referencing documents versus embedding related data

Practice: connect the server to a local or hosted MongoDB database using an
environment variable, then persist tasks instead of keeping them in memory.

## 7. Build a complete API

Add to the task API:

- Create, list, view, update, and delete tasks
- Validation and useful error responses
- Filtering or pagination once basic CRUD works

Test each endpoint independently with an API client or automated tests before
building the UI.

## 8. React

Learn:

- Components, JSX, props, state, and event handlers
- Forms and controlled inputs
- Effects and fetching data
- Client-side routing after you understand component basics

Practice: create a `client/` frontend with a task list, add-task form, and
loading/error states.

## 9. Connect React and Express

Learn:

- Calling the API from React
- Handling loading, success, empty, and error states
- CORS during development, or serving the built frontend from Express

Practice: create, edit, complete, and delete tasks through the API and confirm
changes persist after a page refresh.

## 10. Authentication and application safety

Learn:

- Password hashing and registration/login flows
- Authentication versus authorization
- Protecting routes and associating records with their owner
- Validating untrusted input and keeping credentials in environment variables

Practice: add accounts only after the task app works without authentication.
Never store plain-text passwords or commit secrets.

## 11. Testing, deployment, and maintenance

Learn:

- Unit tests for functions and API tests for routes
- Debugging with logs and browser/server devtools
- Production environment variables, build steps, and deployment logs
- Updating dependencies and keeping a clear README

Practice: deploy the app, verify the health endpoint, and test the main task
flow in the deployed version.

## Useful documentation

- [MDN Learn Web Development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [Node.js Learn](https://nodejs.org/en/learn)
- [Express Guide](https://expressjs.com/en/guide/routing.html)
- [MongoDB Documentation](https://www.mongodb.com/docs/)
- [React Learn](https://react.dev/learn)
