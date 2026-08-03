# Query: Find all orphan API endpoints which are not called by UI
Date: 2026-07-21 21:11:52

## Summary
- **Total endpoints:** 46 (across 8 controllers)
- **Called by UI:** 26
- **Orphans:** 20

## Orphan Endpoints (not called by React UI)

### [REPOS] — 8 endpoints (entire RepoController is UI-orphaned)
- `GET /api/repos` — list all repos
- `GET /api/repos/:repoId` — get single repo
- `POST /api/repos` — register new repo
- `POST /api/repos/:repoId/clone` — clone repo
- `POST /api/repos/:repoId/pull` — pull latest
- `POST /api/repos/:repoId/speckit/init` — initialise SpecKit
- `POST /api/repos/:repoId/spadd/:step` — run a SDD step
- `GET /api/repos/:repoId/jobs` — list jobs for repo

### [JOBS] — 2 endpoints (entire JobController is UI-orphaned)
- `GET /api/jobs/:jobId` — get job status
- `GET /api/jobs/:jobId/logs` — get job logs

### [SPADD] — 3 endpoints
- `POST /api/spadd/execute` — trigger SDD execution (core workflow engine)
- `GET /api/spadd/integrations/azure-devops/config` — read AzDO config
- `POST /api/spadd/integrations/azure-devops/config` — write AzDO config

### [SECURITY] — 4 read-only orphans (writes are called by UI)
- `GET /api/security/domain` — read domain name
- `GET /api/security/users` — list users
- `GET /api/security/roles` — list roles
- `GET /api/security/config-file` — raw config file

### [SETTINGS / CONFIGURE] — 2 config-file readers
- `GET /api/settings/config-file` — raw settings config
- `GET /api/configure/config-file` — raw configure config

### [MISC]
- `GET /api/ping` — health check (expected to be headless)

## Analysis
- All **RepoController** and **JobController** endpoints are completely unused by the UI.
  These appear to be a **CLI/backend API** consumed by the engine itself or external tooling.
- `POST /api/spadd/execute` is the core SDD workflow trigger — absence from UI suggests
  execution is orchestrated programmatically, not from a Run button in the React app.
- Security GET endpoints are missing from UI (UI sends mutations but never fetches the
  lists to populate its own tables) — possibly a bug or the UI derives state differently.
- `GET /api/ping` is a standard health check not expected in UI code.
