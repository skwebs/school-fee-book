# School Fee Book

A reusable School Fee Management System built with Next.js App Router and TypeScript. Google Sheets is the session-specific financial data store; Google Drive holds each session workbook in one configured parent folder. All Google API calls are server-side.

## Runtime

- Node.js 24.x
- npm 10+
- Next.js 16.5.3

Use the repository's `.nvmrc` when switching Node versions with nvm.

## Local setup

```bash
nvm use
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The non-sensitive health endpoint is available at http://localhost:3000/api/health.

Before Google integration is enabled, configure the service-account email, private key, fixed Drive parent folder ID, and master template spreadsheet ID in `.env.local`. Never commit `.env.local` or expose Google credentials through `NEXT_PUBLIC_*` variables.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Architecture constraints

- One independent workbook per academic session.
- Create session workbooks by copying the configured template into the fixed Drive parent folder.
- Keep Google Sheets ranges and Drive file operations inside server-only data-access modules.
- Keep monthly tuition and vehicle charges as immutable billing snapshots.
- Store individual payment transactions; reversals remain in history.
- Keep the class-sheet monthly columns in the specified Fee / Vehicle / Payment / Balance order and preserve the four summary columns.
- Do not add a database, ORM, queue, or Apps Script without a demonstrated requirement. Any Apps Script must be standalone and separate from workbooks.
- Do not implement student image upload in the initial release; preserve an extension path without changing existing financial column positions.

See the project architecture blueprint and fresh-development prompt attached to the project for the complete product specification and acceptance criteria.
