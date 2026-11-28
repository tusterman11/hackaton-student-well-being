# AI Log

**English** · [Português (Brasil)](AI_LOG.pt-BR.md)

This log records how the team used AI in the process: what we asked, what the AI generated, what we reviewed, and what we kept or changed. Add a new entry every time AI is used.

**Status legend:** Adopted (used as suggested) · Adapted (used with changes) · Rejected (not used) · Pending (still under team review)

All entries below are from the same tool and date unless stated otherwise: Claude (Claude Sonnet 5.5, claude.ai chat), 2026-11-24, asked by the Tech Lead.

## Entries

### 001: Choosing the technology stack
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Context:** Project briefing and README template (Student well-being theme) were shared with the AI.
- **Prompt / purpose:** Asked for guidance on the best technologies for the project and how to start it.
- **What the AI generated:** A recommended stack (Node.js + TypeScript back-end with Fastify or Express, React + Vite + TypeScript front-end with Tailwind, SQLite with Prisma, an AI API called only from the back-end with a fallback of hand-written tips and a safety layer for low check-ins, Vitest, ESLint/Prettier, GitHub Actions), a suggested split of work among 4 people, and a day-by-day plan up to code freeze.
- **What the team reviewed / changed:** The suggested stack did not fit our machines (see entries 006 to 009). We dropped TypeScript, Fastify, Prisma and Tailwind and kept React, Vite (pinned to version 5), Node.js with Express, and SQLite.
- **Status:** Adapted. Justification goes in `DECISIONS.md`.

### 002: Kickoff plan for the Tech Lead
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Told the AI the stack was chosen and that the user is the Tech Lead; asked how to start.
- **What the AI generated:** An ordered kickoff checklist: add collaborators (including the instructor), protect `main`, create the monorepo skeleton and install commands, a CI workflow (lint, test, build on PRs and `main`), initial `DECISIONS.md` and `AI_LOG.md`, a contribution convention (branches, Conventional Commits, no self-merge), an API contract to agree on before coding, and team habits for the week.
- **What the team reviewed / changed:** The install commands depended on the original stack and were replaced by entry 010. The process parts (collaborators, branch protection, CI on PRs and `main`, Conventional Commits, reviewed PRs) are kept. The CI Node version changed from 22 to 20 to match our machines. _Team to confirm._
- **Status:** Adapted

### 003: Generating this AI log
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Asked whether the AI use must be documented in the AI log and asked the AI to generate the log entries from the conversation.
- **What the AI generated:** The first version of this file and its Portuguese version, with entries for the conversation so far. Later updated to include entries 004 to 013.
- **What the team reviewed / changed:** _To be completed by the team. Confirm the entries are accurate and fill in anything the AI could not know._
- **Status:** Pending

### 004: Concept questions (Fastify vs React, GitHub Actions)
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Asked whether Fastify is like React, and whether GitHub Actions is required.
- **What the AI generated:** An explanation that React builds the browser interface while Fastify (like Express) is a server framework that exposes an API. Confirmation that the briefing requires a green GitHub Actions pipeline (build, lint, tests) on PRs and on `main`, with advice to create it on day one.
- **What the team reviewed / changed:** The CI requirement matches the briefing. _Team to confirm._
- **Status:** Adopted

### 005: MVP scope suggestion
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Asked what to put in the MVP scope.
- **What the AI generated:** The six minimum MVP items from the briefing cut to their smallest working size, safety rules (low check-in skips free-form AI text and shows support resources, a visible notice about the app's limits, a human tone review of the AI before the demo), an explicit out-of-scope list, and open decisions to settle (login or anonymous device ID, one check-in per day, interface language).
- **What the team reviewed / changed:** _To be completed by the team. Support contact numbers suggested by the AI must be checked before publishing. Final scope goes in `DECISIONS.md`._
- **Status:** Pending

### 006: Prisma errors and Node version requirement
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Reported the error from `prisma init --datasource-provider sqlite`, then the error from installing Prisma 7.
- **What the AI generated:** The first command (from entry 001) was written for Prisma 7, but the CLI had become version 8, so it failed. After a web search of the Prisma docs, the AI recommended pinning Prisma 7. That install then failed because Prisma requires Node.js 20.19+, 22.12+ or 24+, and our machines have Node 20.12.2.
- **What the team reviewed / changed:** We found both problems from the real CLI and npm error messages, which showed the AI's first command was outdated. We dropped Prisma and use plain SQL with SQLite instead.
- **Status:** Rejected

### 007: Workarounds for the Node restriction
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Reported that we cannot install Node on the lab PCs (admin blocked), and asked about using Node through VS Code and for an alternative to Prisma.
- **What the AI generated:** Options: portable Node zip, VS Code terminal PATH setting, GitHub Codespaces, Drizzle ORM with SQLite, and Python with Flask as a simpler alternative.
- **What the team reviewed / changed:** The portable Node attempt did not work on our PC. We decided to stay on the Node 20.12.2 already installed and pick compatible package versions instead of changing tools.
- **Status:** Rejected

### 008: Simplifying the stack to what the team knows
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Context:** Project briefing and README template (Student well-being theme) were shared with the AI.
- **Prompt / purpose:** Asked for the simplest possible version, in any language, using what we already know (JavaScript and a little SQLite), and asked whether TypeScript was possible.
- **What the AI generated:** A simple setup with plain JavaScript, Express, `better-sqlite3`, Node's built-in test runner and an ESLint config, plus the point that TypeScript only needs a working Node.
- **What the team reviewed / changed:** We chose JavaScript (no TypeScript), Express and SQLite with plain SQL.
- **Status:** Adopted

### 009: React and Vite version requirements
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat), with a web search of the Vite documentation
- **Prompt / purpose:** Asked which version React requires.
- **What the AI generated:** An explanation that React has no Node requirement, but Vite does: Vite 7 needs Node 20.19+ or 22.12+, while Vite 5 works on Node 18 and 20+. It recommended scaffolding with Vite 5.
- **What the team reviewed / changed:** We decided on React with Vite, JavaScript, HTML, CSS and SQLite. The actual project later used Vite 7.3.8 and Vitest 3.2.4, which require Node compatibility checks with the lab environment.
- **Status:** Adopted

### 010: Step-by-step setup walkthrough
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Asked for a guided, fresh-start setup for the final stack.
- **What the AI generated:** Clean-slate steps, root files, the Express back-end skeleton with a health endpoint and a test, the React/Vite front-end with an `/api` proxy, a GitHub Actions workflow for both folders, the first PR and branch-protection steps, and team onboarding steps.
- **What the team reviewed / changed:** The back-end was set up as described. The back-end test failed on the first run (entry 011). _Team to complete after the front-end and CI are verified._
- **Status:** Pending

### 011: Debugging the failing back-end test
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Reported that the back-end test failed after following entry 010.
- **What the AI generated:** A list of likely causes (the `better-sqlite3` native module not loading, `localhost` resolving differently on Windows, the test not exiting, wrong file name) and a more robust version of the test that uses `127.0.0.1` and always closes the server. The exact error was not available to the AI.
- **What the team reviewed / changed:** The team found the real cause: the installed `better-sqlite3` version was not supported by Node 20.12.2, so the test failed when loading the database (the first cause the AI listed). The team downgraded `better-sqlite3` to 12.4.1 and the test now passes. The version should be pinned without `^` and recorded in `DECISIONS.md`.
- **Status:** Adapted (the AI listed the cause among several possibilities; the team confirmed it and chose the fix)

### 012: Pinning the SQLite package version
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Reported that the failing test was caused by a `better-sqlite3` version unsupported by Node 20.12.2, fixed by downgrading to 12.4.1.
- **What the AI generated:** Advice to pin the exact version without `^`, commit `package-lock.json`, have teammates use `npm ci`, check that CI installs it, and record the reason in `DECISIONS.md`. It also updated entry 011 of this log with the real cause and fix.
- **What the team reviewed / changed:** _To be completed by the team. Confirm that `package.json` pins `better-sqlite3` at 12.4.1 and that CI installs it correctly._
- **Status:** Pending

### 013: Commit messages for the setup phases
- **Date:** 2026-11-24
- **Who:** Tech Lead
- **Tool:** Claude (Claude Sonnet 5.5, claude.ai chat)
- **Prompt / purpose:** Asked what commit message to use after finishing the root files and back-end setup.
- **What the AI generated:** Two Conventional Commits messages (`chore: add gitignore and nvmrc` and `feat(backend): scaffold express server with health endpoint and sqlite`), a `git status` check to avoid committing `node_modules` and the database file, and a short guide to the message format.
- **What the team reviewed / changed:** _To be completed by the team._
- **Status:** Pending

### 014: Front-end debugging and responsive layout
- **Date:** 2026-11-25
- **Who:** Matheus Epifanio de Souza (Presentation Lead)
- **Tool:** OpenAI Codex (coding assistant)
- **Prompt / purpose:** Asked for help diagnosing the blank localhost page, then requested a responsive desktop/mobile layout and a larger daily reflection field prepared for a future AI integration, without adding the AI integration yet.
- **What the AI generated:** A front-end review found that `App.jsx` imported `BreaksView`, while `BreaksView.jsx` exported a duplicate `GardenView`; a dedicated breaks screen was added. The front end was made responsive, with a full-window desktop layout and no page scrollbar at desktop widths. The single-line note input became a 1,000-character textarea with a counter, and its draft is kept when switching tabs. The page title and language metadata were also updated. No AI connection was added.
- **What the team reviewed / changed:** Matheus confirmed the mobile layout looked good and asked for the desktop layout to use the full screen without scrolling. The desktop layout was adjusted to match that feedback. The production build completed successfully after the changes; the team should still review the desktop appearance at its target screen sizes.
- **Status:** Adapted

### 015: Gemini chat integration for the student support companion
- **Date:** 2026-11-25
- **Who:** Matheus Epifanio de Souza (Presentation Lead)
- **Tool:** OpenAI Codex (coding assistant)
- **Prompt / purpose:** Asked how to configure a Gemini API key safely and connect a supportive Portuguese chat in the front end to a server-side prompt. The desired companion should suggest small, optional campus-friendly actions and point students to the professional contacts in the Support section when they feel distressed.
- **What the AI generated:** Added a “Conversa” screen and `POST /api/chat` using Node's built-in `fetch` and Google's Gemini API. The server owns the fixed system prompt, limits message/history sizes, keeps the API key out of the browser, and returns support guidance for distress or urgent-risk messages. Added `backend/.env.example`, Node's `.env` loading for local development, and a Vite `/api` proxy. The interface explains that messages should not contain identifying details.
- **What the team reviewed / changed:** Matheus described the companion's tone and examples (such as asking whether a water fountain is nearby), and asked for professional contacts to be recommended during distress. The prompt was constrained to avoid diagnoses, avoid assuming local campus knowledge, and distinguish emotional support from emergencies. No real API key was shared or committed. Front-end and back-end builds passed. A later live verification showed that the configured key is not valid and that the provider fallback remains active until it is replaced.
- **Status:** Adapted (code implemented; live Gemini call pending a valid local key)

### 016: Vitest setup and essential front-end tests
- **Date:** 2026-11-25
- **Who:** Matheus Epifanio de Souza
- **Tool:** GitHub Copilot in VS Code
- **Prompt / purpose:** Asked for a test analysis and then requested only the most necessary Vitest tests for the front end.
- **What the AI generated:** A focused test plan, Vitest configuration for the Vite project, Testing Library setup, five integration tests in `src/App.test.jsx`, and package-script and dependency adjustments. The tests cover main-view navigation, check-in submission and feedback, automatic support navigation for low mood, break registration, and chat API error handling.
- **What the team reviewed / changed:** The team kept Vitest instead of Jest because the project uses Vite and kept the suite limited to high-value MVP behaviors. Vitest 5 and jsdom 29 were replaced with Node 20-compatible versions (Vitest 3.2.4 and jsdom 26.1.0). The test setup includes DOM cleanup and a browser `scrollIntoView` shim. Assertions and navigation selectors were adjusted to avoid duplicate text matches and ambiguous queries. The final suite has five passing tests.
- **Status:** Adapted

### 017: EntrePausas rebrand and visual experience updates
- **Date:** 2026-11-26
- **Who:** Matheus Epifanio de Souza (Presentation Lead)
- **Tool:** OpenAI Codex (coding assistant)
- **Prompt / purpose:** Over the conversation, requested a switch from Claude to Gemini without changing Node or Vite versions; a front end inspired by the supplied designs and responsive on phones; a local back-end root that opens the current Vite front end; hover-responsive desktop navigation; a compact mobile menu; dark mode; improved dark-mode readability; and a product rename to EntrePausas with the Gemini assistant named Interlude.
- **What the AI generated:** Updated the chat privacy text and removed the unused Anthropic SDK. Reworked the visual layer, added browser-local water, journal, goals, sleep and study screens, expandable desktop navigation and a floating mobile menu, plus a browser-persisted theme switch. The local server root redirects to Vite during development and continues serving `frontend/dist` in production. Updated the brand in the front end, READMEs and decisions; the Gemini prompt identifies its assistant as Interlude. Browser-storage keys were migrated while preserving existing values. No Node or Vite version was changed.
- **What the team reviewed / changed:** The user gave several rounds of feedback on responsiveness, sidebar expansion/collapse, hover highlighting, square home-header corners, dark mode, the mobile menu's green color, and dark-text contrast. The implementation was refined to match. The front-end build was not confirmed in this conversation because the process produced no output and had to be stopped.
- **Status:** Adapted

### 018: Documentation aligned with the working project
- **Date:** 2026-11-26
- **Who:** Matheus Epifanio de Souza
- **Tool:** Copilot SDK
- **Prompt / purpose:** Update project documentation to match the implemented application and explicitly document the working CI workflow.
- **What the AI generated:** Updated the English and Portuguese project READMEs, added root READMEs, updated the front-end README, and corrected the implementation status, test counts, API routes, and CI/CD sections in the documentation.
- **What the team reviewed / changed:** The code was verified locally before the documentation update: 8 back-end tests and 5 front-end tests pass, both linters pass, and both builds pass. The team should keep the Gemini key and live-provider status as environment-specific information rather than a committed secret.
- **Status:** Adapted

### 019: Account-based PostgreSQL, persistent chat, and documentation refresh
- **Date:** 2026-11-27
- **Who:** Matheus Epifanio de Souza (Presentation Lead)
- **Tool:** OpenAI Codex (coding assistant)
- **Prompt / purpose:** Asked how public sign-up and Render persistence should work, requested that Interlude retain chat history and use the account's weekly routine data, asked to bring only `docs/` from `main`, and then asked to align the docs with the active Node/Vite versions and record undocumented changes.
- **What the AI generated:** Added a PostgreSQL migration for per-account chat messages, endpoints to load and clear the signed-in account's history, server-side turn persistence, and a compact seven-day summary of check-ins, pauses, hydration, sleep, habits, and focus for Gemini. Diary text is excluded from the Gemini context. The chat UI restores saved messages, exposes a clear-history action, and explains the data sent to Gemini. Updated the bilingual README and decisions documents with the account/PostgreSQL architecture, SMTP setup, Render configuration, and locked Node/Vite versions. Documented Gmail SMTP as an alternative to Brevo, the Render Free SMTP port block, SMTP on alternate port 2525, and HTTPS email APIs. Added a Mailjet SMTP example for Render Free, including its SMTP variables and sender-verification requirement.
- **What the team reviewed / changed:** The user clarified that Node 20.12.2 must be retained and that Vite must remain on the compatible Vite 5 line. Docs were synchronized from the fetched `main` commit before being corrected for this branch. Render Free blocks ports 25, 465, and 587; a provider's SMTP on 2525 may work, but it was not tested. No tests or live SMTP/Gemini verification were run during this update; the Render deployment still needs real credentials.
- **Status:** Adapted; local and production verification pending

### 020: Documentation status and support-call behavior
- **Date:** 2026-11-27
- **Who:** Matheus Epifanio de Souza
- **Tool:** Copilot SDK in VS Code
- **Prompt / purpose:** Asked to review and update the project documentation, including clarifying whether the SAMU 192 and CVV 188 features actually place calls.
- **What the AI generated:** Updated bilingual project/decision documentation and the front-end README to reflect the PostgreSQL account architecture, current test counts, manual-only reminder, and the behavior of support phone links. The CVV and SAMU links are `tel:` links that require a user action and a compatible device call handler; the app does not automatically call or dispatch emergency services.
- **What the team reviewed / changed:** Confirmed the behavior against `SupportView.jsx` and `ChatView.jsx`. A clean frontend `npm ci` restored the Vite version in the lockfile (5.4.21); the frontend build and tests passed, as did backend tests, lint, and build. SMTP delivery, live Gemini requests, and production deployment remain unverified.
- **Status:** Adapted

### 021: Login password visibility toggle
- **Date:** 2026-11-27
- **Who:** João Queiros
- **Tool:** Copilot SDK in VS Code
- **Prompt / purpose:** Improve the login screen with a password hidden by default and a show/hide control without changing authentication. During visual iterations, the user requested several mascot variants based on references and ultimately asked to remove the mascot.
- **What the AI generated:** Added eye icons to the existing password field, toggling its type between `password` and `text`. Authentication logic and calls were preserved. Added login-test assertions for hidden and revealed states. Temporary mascot versions were removed; the final screen has no mascot.
- **What the team reviewed / changed:** The team confirmed the `feat/entrepausas-postgres-auth` branch and requested that the changes be sent to GitHub. Commit `a6b9c82` was created and pushed. Front-end lint and build passed. The test suite could not run because local `jsdom` was version 29.1.1 while the project requires version 26 (`^26.1.0`); execution failed while loading a CommonJS/ESM dependency.
- **Status:** Adapted; authentication preserved; tests pending correction of local dependencies

### 022: Refining Interlude's prompts and check-in tips
- **Date:** 2026-11-27
- **Who:** Matheus Epifanio de Souza
- **Tool:** Copilot SDK in VS Code
- **Prompt / purpose:** Asked whether Interlude's system prompt meets the student well-being MVP brief and requested clearer guidance for check-in-based tips, gentle language, short campus breaks, and referral to real support without conducting care.
- **What the AI generated:** Revised the chat system prompt to make its role, use of factual check-in/weekly context, brief response style, optional single pause suggestion, non-clinical limits, and support-routing guidance explicit. Refined the check-in tip prompt and fallback messages to avoid commands and stacked activities. Low mood still routes to support resources without generating a free-form tip.
- **What the team reviewed / changed:** Confirmed the behavior against the server's low-mood and urgent-support paths. The free-text check-in note is not sent to the tip generator. The team still needs to review real Gemini outputs before the presentation; no live Gemini request was run for this change.
- **Status:** Adapted; human review of generated responses pending

### 023: Removing the Studies feature
- **Date:** 2026-11-28
- **Who:** Matheus Epifanio de Souza
- **Tool:** GitHub Copilot in VS Code
- **Prompt / purpose:** Matheus requested removal of the Studies feature because it will no longer be integrated into the project and also requested that the main documentation reflect this scope.
- **What the AI generated:** Removed the Studies tab and route, the `StudyView` import and rendering branch, and the `StudyView.jsx` and `StudyView.css` source files. Updated frontend navigation tests and aligned bilingual documentation with the final presentation scope. Historical archived study records remain untouched and are not imported or accessible through the app.
- **What the team reviewed / changed:** The active interface no longer exposes Studies, and old archived records remain preserved rather than deleted.
- **Status:** Adopted

### 024: Mobile login visual improvement
- **Date:** 2026-11-28
- **Who:** Matheus Epifanio de Souza
- **Tool:** GitHub Copilot in VS Code
- **Prompt / purpose:** Refine the login screen visually on mobile while keeping the desktop layout unchanged.
- **What the AI generated:** Updated only the authentication mobile breakpoints in `frontend/src/styles/theme.css`. The illustration banner received a larger, more readable mobile composition, and the form, fields, links, privacy text, and safe-area spacing were adjusted for 760 px and 420 px widths. Desktop authentication styles and post-login screens were unchanged.
- **What the team reviewed / changed:** Matheus reviewed the mobile result and confirmed that the login screen looked improved.
- **Status:** Adopted

### 025: Fixing daily hydration progress
- **Date:** 2026-11-28
- **Who:** Matheus Epifanio de Souza
- **Tool:** GitHub Copilot in VS Code
- **Prompt / purpose:** Investigate why a registered water amount did not increase today's hydration total or percentage.
- **What the AI generated:** Added normalized date handling in `frontend/src/components/PersonalViews.jsx` for ISO timestamps, PostgreSQL dates, and Brazilian date strings. Today's total uses `date` and falls back to `created_at` and a front-end test verifies 250 ml updates immediately.
- **What the team reviewed / changed:** The hydration progress case passed in the 14-test front-end suite.
- **Status:** Adopted

### 026: Weekly data normalization and low-mood save behavior
- **Date:** 2026-11-28
- **Who:** Matheus Epifanio de Souza
- **Tool:** GitHub Copilot in VS Code
- **Prompt / purpose:** Verify that water and sleep records update the weekly view and ensure low-mood or low-energy check-ins are saved without automatically navigating to Support.
- **What the AI generated:** Added normalized date handling to `frontend/src/components/GardenView.jsx` for weekly water totals and today's sleep count. Removed automatic Support navigation after check-in submission in `frontend/src/App.jsx`. Preserved Support routing in chat only. Added coverage for weekly water/sleep and low-mood check-ins.
- **What the team reviewed / changed:** Low-mood check-ins now save and remain on the home screen. The front-end suite has 15 tests and the back-end suite has 11 tests.
- **Status:** Adopted

## Review notes

_Use this section for team-level observations. Draft observations from the conversation so far, to be confirmed or edited by the team:_

- The AI's first stack suggestion assumed newer tool versions than our lab machines support. Real error messages (Prisma CLI, Node version check) were what showed this.
- A command the AI gave for Prisma was for an outdated version, so commands from AI must be checked against current documentation and our actual Node version.
- Prompt and fallback language were refined in entry 021; the team still needs to test real responses and review generated outputs before the demo.
