# EntrePausas Front-end

React + Vite application for the EntrePausas student well-being experience.

## Available screens

- Home check-in and AI tip
- Break logging
- Garden-style weekly summary
- Interlude chat
- Support resources
- Water, habits, and sleep views

The check-in and break services call the Express API. Supported wellness entries are account-scoped or stored in browser `localStorage` according to the active implementation. Old journal and study data are not exposed or migrated.

## Development

```bash
npm install
npm run dev
```

Vite runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:3000`.

## Verification

```bash
npm test
npm run lint
npm run build
```

The front-end suite currently contains five Vitest/Testing Library integration tests.
