# School Fee Book

A reusable school fee management UI foundation built with Next.js App Router, TypeScript, Tailwind CSS 4 and shadcn/ui conventions.

The product is intentionally school-agnostic. Each school configures its own name, address, contact details, academic session and currency in Settings. No individual school's identity is embedded in the application.

## Navigation
- Primary navigation stays in the desktop sidebar and mobile drawer, grouped into Students, Academics, Fee Setup, Billing, Reports and Administration.
- Secondary navigation stays in the desktop sidebar and moves to the fixed mobile bottom tabs: Dashboard, Collect Fee and Dues.
- Desktop sidebar is 260px wide, collapsible and configurable on the left or right.
- Mobile drawer uses CSS viewport breakpoints, not user-agent detection.
- Light, dark and system themes are supported.

## Included modules
Dashboard, student register, enrollments, classes and sections, academic sessions, fee heads, fee structure, demand bills, payments, receipts, outstanding dues, collection and due reports, users and roles, and school settings.

## Scope note
This is a UI prototype with sample figures and student records. It does not yet include a database, authentication, payment gateway, official receipt generation, import/export processing, audit history or multi-school tenant isolation. School settings are stored in browser localStorage only. Do not use sample records as real financial data.

## Run locally
Requirements: Node.js 20.9+ and npm 10+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run lint
npm run build
```

Edit src/lib/navigation.ts to update navigation and src/lib/sample-data.ts to update example records. A production multi-school implementation must persist school profiles server-side and tenant-scope all students, bills, payments, receipts and reports.
