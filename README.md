# ACCTIQ 2.0 prototype

ACCTIQ is a React + Vite business finance workspace prototype.

## What's new
- Transaction register for income and expenses, with create, search, filter and delete.
- Dashboard totals calculated from entered transactions.
- Reports with date-period filters and CSV export.
- CSV export from the transaction register.
- Browser-local persistence for transactions, business profile, document listings and completed reminders.
- Updated workspace navigation and contextual prototype assistant responses.

## Run locally
Requires Node.js 18+.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Important prototype limitations
- All app records are stored in the browser's `localStorage`; they are not synced, backed up, encrypted by an application backend, or shared between devices.
- Uploaded files are only listed in the Library. The actual file contents are not uploaded or parsed.
- Chat responses are local scripted responses, not an AI integration.
- There is no authentication, server-side authorization, database, bank connection, URA/EFRIS integration, tax engine, or statutory accounting validation.
- Currency display is currently UGX. Confirm the intended operating country/currency before production use.
- Do not enter real sensitive financial, tax, employee, or customer data in this prototype.

Before production, add a secure backend, authentication and role-based access, encrypted storage, audit logs, backups, validated accounting/tax logic, and tested integrations.
