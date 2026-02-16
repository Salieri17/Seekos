# Seekos

Seekos is a hybrid-ready astronomy platform scaffold with a research dossier UX and modular architecture. This repository includes a React + Ionic frontend and a Node.js + Express backend with role-based auth scaffolding and per-user data isolation abstractions.

## Workspace
- Frontend: apps/frontend
- Backend: apps/backend
- Shared types: packages/shared
- Documentation: docs

## Quick Start
1. Install dependencies
   - `npm install`
2. Run the frontend
   - `npm run dev:frontend`
3. Run the backend
   - `npm run dev:backend`

## Notes
- Storage is in-memory placeholders and should be replaced with persistent storage.
- Auth uses a simple token map for scaffolding purposes only.
- See docs for architecture, modules, API, and scaling plans.
