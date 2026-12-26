# ACCTIQ Professional — Frontend Prototype

A substantially expanded React + Vite business finance workspace prototype.

## Included workspaces
- Overview dashboard with financial summary cards, activity chart, cash movement and task shortcuts
- AI assistant interface with a plus-only composer, prompt suggestions and local demonstration responses
- Transaction register with search, filters, CSV export and transaction entry
- Starter chart of accounts and journal preview
- Banking and reconciliation workspaces
- Customer invoices and supplier bills with status updates
- Expense register and contact list
- Inventory catalogue, payroll workspace and Uganda tax preparation centre
- Document library, reports, notifications and business settings
- Responsive desktop/mobile layout, transitions, modals and toast feedback

## Run
Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

## Important limitations
This is a frontend prototype, not production accounting software. Records are stored in browser localStorage and are not synced, encrypted by an application backend, backed up, or shared across devices. Uploaded files are only listed in the local document library; file contents are not uploaded or parsed. The assistant uses scripted local responses and is not connected to an AI model.

The journal, inventory, payroll, tax, bank and reconciliation screens are workspace demonstrations. They do not implement validated double-entry posting, tax calculations, payroll calculations, statutory filings, live bank connections, EFRIS integration, authentication, role-based permissions, server-side storage, audit logs or backups. Verify accounting and tax treatment with qualified professionals and current URA/NSSF guidance before relying on any figures.

Before production, implement a secure backend, authentication, authorization, encrypted storage, audit logging, backup/restore, validated accounting engine, tax rules engine, document processing pipeline and tested integrations.
