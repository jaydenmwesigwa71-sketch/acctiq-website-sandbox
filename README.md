# ACCTIQ — Investor Preview

A mobile-first React + Vite frontend prototype for ACCTIQ, a Uganda-focused business finance and tax-document workspace.

## Design direction

- A refined light-first fintech interface: crisp white surfaces, warm near-white canvas, deep ink typography and a restrained evergreen accent.
- Mobile-first information hierarchy: one clear business snapshot, horizontally swipeable key metrics, evenly spaced workspace shortcuts and a compact recent-activity list.
- Swipeable metric cards on phones; clickable shortcut cards lead to their relevant workspaces.
- Persistent mobile navigation, touch-friendly buttons, safe-area spacing and a slide-in navigation drawer.
- In-app navigation history: browser/device Back and the page-level Back control return to the previous ACCTIQ workspace instead of leaving the app.
- Higher-contrast typography, clearer form controls, larger touch targets and improved small-screen navigation.
- Consistent visual system for typography, spacing, cards, tables, forms, dialogs, status indicators and interaction feedback.
- Investor-preview labels identify the dashboard's sample workspace data.
- Subtle elevation, hairline borders, generous whitespace, restrained color and responsive touch targets.
- The dashboard prioritises calm scanning and progressive disclosure instead of stacking every metric above the fold.

## Included workspaces

- Overview dashboard with financial summary cards, activity chart, cash movement and task shortcuts
- AI assistant interface with prompt suggestions and local demonstration responses
- Transaction register with search, filters, CSV export and transaction entry
- Starter chart of accounts and journal preview
- Banking and reconciliation workspaces
- Customer invoices and supplier bills with status updates
- Expense register and contact list
- Inventory catalogue, payroll workspace and Uganda tax preparation centre
- Document library, reports, notifications and business settings
- Responsive desktop/mobile layout, slide-in navigation, modals and toast feedback

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Prototype limitations — important for investor demonstrations

This is a frontend prototype, not production accounting software. Dashboard entries are sample/demo records. Records are stored in browser localStorage and are not synced, encrypted by an application backend, backed up, or shared across devices. Uploaded files are only listed in the local document library; file contents are not uploaded or parsed. The assistant uses scripted local responses and is not connected to an AI model.

The journal, inventory, payroll, tax, bank and reconciliation screens are workspace demonstrations. They do not implement validated double-entry posting, tax calculations, payroll calculations, statutory filings, live bank connections, EFRIS integration, authentication, role-based permissions, server-side storage, audit logs or backups. Do not present demo figures as actual business results or statutory calculations.

Before production, implement a secure backend, authentication, authorization, encrypted storage, audit logging, backup/restore, validated accounting engine, tax rules engine, document processing pipeline and tested integrations.
