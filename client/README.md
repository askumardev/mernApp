# Practice Project Client

This React page is built with Vite. It checks the Express backend at
`/api/health`.

## Run locally

Install the client dependencies and start the Express server in separate
terminals:

```sh
cd client
npm install
npm run dev
```

```sh
cd server
node server.js
```

Open the URL printed by Vite. During development, Vite forwards `/api` requests
to the Express server on port `5000`.

Create a production build with `npm run build`.
