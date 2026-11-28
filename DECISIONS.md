# Project decisions

**English** · [Português (Brasil)](DECISIONS.pt-BR.md)

Record the team's important decisions here. Each entry should be short and state what was decided, the alternatives considered and the reason for the choice.

## Implementation status — 27/11/2026 (`feat/entrepausas-postgres-auth`)

- **Accounts:** Open email registration, email verification, password login, logout, and password reset are implemented. Sessions use secure cookies, CSRF checks, and rate limits. SMTP is required to deliver verification and reset links; the app supports any authenticated SMTP provider.
- **Render email delivery:** Render Free blocks outbound SMTP ports 25, 465, and 587. Gmail SMTP therefore needs a local or paid Render service. A provider that supports port 2525 may work with the current SMTP mailer; an HTTPS email API is another option but needs an integration.
- **Presentation scope:** Journal and study planning remain removed from navigation, screens, and active routes.
- **Persistence:** PostgreSQL stores account-scoped check-ins, pauses, habit goals, hydration, sleep, settings, and chat messages. Previously saved journal and study records remain archived in their existing tables and are neither deleted nor accessible through the app.
- **Local import:** The first account session can import supported habit goals, hydration, and sleep records from browser storage after consent. Old journal and study copies are neither imported nor deleted; they remain archived in the browser.
- **Demo account:** An optional shared demo account is controlled by `DEMO_ACCOUNT_ENABLED`, `DEMO_EMAIL`, and `DEMO_PASSWORD`. It must contain synthetic data and should be disabled when a shared demo is unnecessary.
- **Chat and Gemini:** The server stores conversation turns per account and restores up to the latest 100 in the interface. Gemini receives the latest conversation context and a compact seven-day summary of check-ins, breaks, hydration, and sleep. Users can delete chat history. The Gemini key stays server-side.
- **Node and Vite versions:** Keep Node at `20.12.2` from `.nvmrc`. Front-end declarations are Vite `^5.4.10` (lockfile `5.4.21`) and Vitest `^2.1.9` (lockfile `2.1.9`); do not upgrade these independently of the Node compatibility requirement.
- **Interface:** The desktop sidebar expands on hover and the mobile layout uses a compact menu button. The light/dark theme preference is stored in the browser. During development, `localhost:3000` redirects to Vite at `localhost:5173`; production serves `frontend/dist` from Express.
- **Support and reminders:** CVV 188 and SAMU 192 are user-initiated `tel:` links; calling depends on a compatible device handler. The app does not place calls or dispatch emergency services automatically. The reminder is manual; the automatic 45–60 minute timer is not implemented. The assistant is not a professional or emergency service.
- **CI and local verification:** `.github/workflows/ci.yml` runs install, lint, tests, and builds for both packages on pull requests and pushes to `main`. On 28/11/2026, the updated suites cover water, sleep, weekly metrics, and low-mood check-ins: the front-end suite has 15 tests and the back-end suite has 11 tests.
