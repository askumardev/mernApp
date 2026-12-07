# MERN Practice Project

A learning project with a React client and an Express server. The client calls
the server's health endpoint; database features are not connected yet.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## First-time setup

Install dependencies separately in each app directory:

```sh
cd server
npm install
```

In another terminal:

```sh
cd client
npm install
```

## Run in development

Start the Express API in one terminal:

```sh
cd server
node server.js
```

Start the React/Vite client in a second terminal:

```sh
cd client
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`). Keep both
servers running while using the app. Vite forwards `/api` requests to Express
on port `5000`.

## Useful URLs

- React app: `http://localhost:5173`
- Express homepage: `http://localhost:5000`
- API health check: `http://localhost:5000/api/health`

## Build and lint the client

Run these commands from `client/`:

```sh
npm run build
npm run lint
```

The production build is written to `client/dist`. The current Express server
does not serve that build; development uses Vite as a separate server.

## Project layout

- `client/` — React application and Vite configuration
- `server/` — Express API and static practice homepage
- `routemap.md` — learning roadmap

The client and server have separate `package.json` files. Run npm commands
from the corresponding directory. The root-level `package.json` is not needed
for the development steps above.

## Troubleshooting

- If port `5000` is already in use, stop the other server before starting
  Express.
- If the client reports that the API is offline, make sure the Express server
  is running on port `5000`.
- If `node server.js` cannot find the file, first change into the `server/`
  directory.
