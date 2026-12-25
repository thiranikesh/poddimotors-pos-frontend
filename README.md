# Podii Motors POS: frontend

React screens for the Podii Motors shop system. The Spring Boot backend is in `../podii-motors`, and the specification is in `../docs`.

## Set up for development

You need Node.js 22 or newer, and the backend running on `http://localhost:8080` (see its README).

```
npm install
npm run dev
```

Open `http://localhost:5173`. Use `localhost` and not `127.0.0.1`, because the backend accepts requests only from this address.

## Commands

| Command | Use |
|---|---|
| `npm run dev` | Development server |
| `npm test` | Tests |
| `npm run lint` | ESLint |
| `npm run build` | Production build into `dist/` |

## Install in the shop

The shop does not need this folder. `build-release.ps1` in the backend builds these files into the application. The backend README has the steps.

## Printing

Bills print through the browser print window. In the print window, choose the correct printer once, set the margins to "Default", and turn off "Headers and footers". The 80mm receipt sets its own paper size.
