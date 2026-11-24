# Ticket Board: SE onboarding sandbox

A small Vite + React + TypeScript app that new Post-Sales Solutions Engineers use for the
hands-on weeks of the Storybook & Chromatic onboarding plan. It ships **without Storybook**:
adding it is your first step (H1).

## Run the app

Requires Node.js 20+ and npm 10+.

```bash
npm install
npm run dev        # starts the API on :4010 and the app on :5173
```

`npm run dev` runs two processes: a tiny in-memory API (`server/api.mjs`) and the Vite app.
Storybook does **not** start the API, so any story that loads data has to mock it (H3).

## What's in it

| Component | Where | States worth a story |
| --- | --- | --- |
| `PriorityBadge` | `src/components/PriorityBadge.tsx` | Low, Medium, High, Urgent |
| `TicketCard` | `src/components/TicketCard.tsx` | Open, In progress, Resolved, long title |
| `TicketList` | `src/components/TicketList.tsx` | Loading, Error, Empty, OneItem, ManyItems |
| `NewTicketForm` | `src/components/NewTicketForm.tsx` | Default, validation error, filled (via `play`), submitting |
| `ThemeToggle` | `src/components/ThemeToggle.tsx` | Light, Dark |
| `App` | `src/App.tsx` | Fetches `GET /tickets` and posts `POST /tickets`: success and error (H3) |

Other details you'll use later in the plan:

- **API calls** live in `src/api.ts` and go to `http://localhost:4010` (override with `VITE_API_URL`).
- **Theming**: light and dark themes are CSS variables switched by `data-theme` on `<html>`,
  which makes a good pair of Chromatic modes (T1). The layout also changes below 720px wide.
- **Accessibility**: the app has a few real accessibility violations planted in it. Find them
  with the accessibility addon in H4, fix at least one, and mark a component you haven't fixed as `'todo'`.

## Where it's used in the plan

| Step | What you do here |
| --- | --- |
| H1 | `npm create storybook@latest` in this project |
| H2 | Stories for each meaningful state in the table above |
| H3 | MSW handlers for `GET /tickets` (success, error with delay) on an `App` or `TicketList` story |
| H4 | Interaction test on `NewTicketForm`; accessibility violations found and fixed |
| H5 | Storybook MCP with a coding agent |
| H6–H8 | Push to your own GitHub repo, publish to Chromatic, run it in GitHub Actions, review a change and a regression |
| T1–T4, T9 | Modes (theme, viewport), composition, TurboSnap, quarantine, Playwright/Vitest visual tests |

## Getting started

1. Unzip, then create a new **private** GitHub repo and push this project to it
   (`git init && git add -A && git commit -m "Initial commit"`). Chromatic and GitHub Actions need a real repo.
2. `npm install && npm run dev` and check the app loads with four tickets.
3. Continue with H1.
