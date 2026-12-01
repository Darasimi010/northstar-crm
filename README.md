# Northstar CRM — frontend product demo

Northstar is a redesigned real-estate CRM concept built with React, TypeScript, Vite, Ant Design, and Recharts. It includes a public marketing site, mock authentication, and a multi-view CRM workspace.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Demo access

The sign-in form is intentionally simulated. It is prefilled with:

- Email: `demo@northstar.app`
- Password: `northstar`

You can also use **Continue with demo account**, or sign up with any details. No backend, real account, or password service is involved.

## Product areas

- **Marketing site:** responsive landing page, product positioning, feature previews, workflow explanation, and demo CTA.
- **Authentication:** mock sign-in and sign-up with clear demo disclosure.
- **Overview:** pipeline, active lead, closed revenue, and win-rate metrics; revenue trend, pipeline distribution, recent activity, team performance, and upcoming tasks.
- **Leads:** searchable and filterable directory, sortable records, multi-select bulk stage updates, CSV export, create, update, and delete.
- **Pipeline:** drag-and-drop opportunities across stages, quick stage actions, and lost-opportunity summary.
- **Tasks:** create, complete, filter, and delete follow-up tasks.
- **Reports:** revenue trend, lead source breakdown, stage distribution, and team opportunity value.
- **Settings:** editable local profile and illustrative workspace preferences.

## Demo data and persistence

Sample leads and tasks are provided locally. Changes to leads, tasks, and profile details are persisted in `localStorage` in the current browser. Use the browser's site-data controls to reset the demo. Historical chart data is illustrative and is not connected to a live data source.

## Frontend-only limitations

Authentication is not secure authentication. There is no server, database, email delivery, role-based permission enforcement, or real-time collaboration. Exported CSV files are generated in the browser. The demo is designed to communicate the product experience and interaction model, not to be deployed as a production CRM without backend services and security controls.
