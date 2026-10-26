# GoDaddy Node.js Hosting

The `engine/` folder is the single-app root for this deployment profile. It serves the complete UI from `public/` and runs a lightweight backend from `godaddy-server.js`. The standard engine remains available through `npm run start:engine`, and its TypeScript build remains `npm run build:engine`.

## Prepare

From `engine/`, run:

```powershell
npm run prepare:godaddy
npm run build
```

`prepare:godaddy` builds the Vite UI from the sibling `ui/` folder and copies the result into `engine/public/`. The GoDaddy `build` script checks that the prebuilt HTML and its referenced entry assets are present; the hosting platform does not need the UI source or Vite packages.

## Backend scope

The GoDaddy server supports `GET /api/ping`, `GET /api/current-user`, and `GET /api/deployment-profile`. The full UI remains in the build. Other `/api` calls return HTTP `501` with a limited-profile message; workflow execution, agent commands, repository operations, onboarding installs, settings/security mutations, and token usage/telemetry are not run on GoDaddy.

## Package for hosting

Use the contents of `engine/` as the ZIP root. Include `package.json`, `package-lock.json`, `.npmrc`, `godaddy-server.js`, `scripts/`, and the generated `public/` directory. Exclude `node_modules/`, `.git/`, `.env`, and `spadd-engine.exe`. Keep the ZIP under 100 MB. Do not upload `node_modules`; GoDaddy installs production dependencies itself.

The app uses `process.env.PORT` and binds to `0.0.0.0`. Secrets belong in the hosting environment, not in the ZIP. Update the app in Node.js Hosting using Git sync or a ZIP upload in the hosting UI.