# ACCTIQ Website

Responsive React + Vite frontend for the ACCTIQ business finance workspace.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder.
3. Open a terminal in the `acctiq-website` folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Deploy on Vercel

1. Create a GitHub repository and upload the contents of this folder.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Vercel should detect Vite automatically.
5. Use `npm run build` as the build command and `dist` as the output directory.
6. Deploy.

You can also deploy the `dist` folder to Netlify or another static hosting provider.

## Current prototype capabilities

- Responsive five-section navigation: Chat, Notifications, Dashboard, Library and Account.
- Chat messages and quick-action prompts (demonstration responses only).
- Expandable business obligation notifications and completion toggles.
- Dashboard overview placeholders and monthly/yearly selector.
- Local document selection and category filtering.
- Editable account and business profile fields.

## Important: before using with real business data

This is a frontend prototype. It does not yet include:
- Authentication and user accounts.
- Secure server-side document storage or backups.
- AI model integration or retrieval-augmented generation.
- OCR and document validation.
- Accounting database, ledger engine or tax computation.
- URA/EFRIS, bank or mobile-money integrations.
- Audit logs, role permissions or production-grade security.

Do not upload confidential business or taxpayer records to this prototype. Browser-selected files are listed in the current page only; they are not uploaded to a secure server.
