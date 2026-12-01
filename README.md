# Northstar CRM

> **Frontend Product Demo** — A real-estate Customer Relationship Management (CRM) web application built with React, TypeScript, Vite, Ant Design, and Recharts.

Northstar CRM provides an end-to-end client-side product experience spanning a public marketing site, simulated authentication, and a six-module CRM workspace for managing leads, opportunity pipelines, follow-up tasks, and revenue analytics.

---

## Table of Contents

- [Overview](#overview)
- [Key Capabilities](#key-capabilities)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Available Scripts](#available-scripts)
- [Demo Access](#demo-access)
- [Project Structure](#project-structure)
- [Data Model & Persistence](#data-model--persistence)
- [Scope & Limitations](#scope--limitations)

---

## Overview

Northstar CRM is designed to demonstrate a modern, cohesive real-estate sales workflow in the browser without requiring backend infrastructure. All interactions, from lead creation and Kanban stage transitions to CSV exports and profile updates, execute locally with immediate UI feedback and browser-level persistence.

---

## Key Capabilities

### Public Experience & Onboarding

- **Marketing Site:** Responsive landing page featuring product positioning, interactive feature previews, workflow breakdowns, and direct authentication entry points.
- **Simulated Authentication:** Sign-in and sign-up flows with client-side validation, prefilled demo credentials, one-click demo access, and explicit prototype disclosure.

### CRM Workspace

- **Global Workspace Shell:** Persistent sidebar navigation, global lead search (matching across name, company, and email), notification center, and modal workflows for creating leads and tasks.
- **Overview Dashboard:** Executive KPI cards (open pipeline value, active leads, closed revenue, win rate), revenue trend visualization, stage distribution, team performance, recent activity, and upcoming tasks.
- **Leads Directory:** Full-text search, filtering by pipeline stage and assigned agent, sorting (recent activity, deal value, name), multi-select bulk stage updates, record creation/deletion, and client-side CSV export (`northstar-leads.csv`).
- **Pipeline Board:** Interactive drag-and-drop Kanban board across active stages (`New`, `Contacted`, `Qualified`, `Proposal`, `Won`), owner filtering, and real-time stage/deal-size summaries.
- **Task Management:** Follow-up task tracking with completion progress indicator, status filtering, creation, completion toggling, and deletion.
- **Reports & Insights:** Multi-chart analytics covering revenue trends, lead acquisition sources, stage distribution, and opportunity value by team member.
- **Workspace Settings:** Editable local user profile (`name`, `email`, `company`) and illustrative workspace preferences (currency, week start day, notification toggles, table density).

---

## Technology Stack

| Layer              | Technology          | Version    | Purpose                                                     |
| :----------------- | :------------------ | :--------- | :---------------------------------------------------------- |
| **Framework**      | React               | `^18.3.1`  | Component architecture and UI state                         |
| **Language**       | TypeScript          | `~5.6.2`   | Strict static typing (`strict`, `noUncheckedIndexedAccess`) |
| **Build Tool**     | Vite                | `^6.0.0`   | Fast HMR dev server and production bundling                 |
| **UI Library**     | Ant Design (`antd`) | `^5.22.0`  | Design system components, forms, modals, and theme tokens   |
| **Icons**          | `@ant-design/icons` | `^5.5.0`   | Standard workspace iconography                              |
| **Visualization**  | Recharts            | `^3.7.0`   | Responsive area, bar, line, and pie charts                  |
| **Date Utilities** | Day.js              | `^1.11.13` | Date formatting and picker integration                      |

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** (included with Node.js)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev
```

### Available Scripts

| Command           | Description                                                                                    |
| :---------------- | :--------------------------------------------------------------------------------------------- |
| `npm run dev`     | Starts the Vite development server on port `3000` and opens the browser.                       |
| `npm run build`   | Runs TypeScript type-checking (`tsc -b`) followed by the Vite production build (`vite build`). |
| `npm run preview` | Serves the production `dist/` bundle locally for verification.                                 |

---

## Demo Access

The authentication screen is simulated for demonstration purposes and comes prefilled with default credentials:

- **Email:** `demo@northstar.app`
- **Password:** `northstar`

You may also sign in with any password of at least four characters, use the **Continue with demo account** action, or create a temporary local profile via the sign-up tab.

---

## Project Structure

```text
zenith-lead-dashboard/
├── public/
│   └── northstar.svg          # Brand favicon and vector mark
├── src/
│   ├── data/
│   │   └── data.ts            # Seed dataset (25 leads, 5 tasks, 4 agents, revenue trend)
│   ├── App.css                # Application, marketing, and responsive layout styles
│   ├── App.tsx                # Marketing site, auth flow, workspace shell, and CRM views
│   ├── main.tsx               # React entry point and Ant Design ConfigProvider theme
│   └── vite-env.d.ts          # Vite client type declarations
├── index.html                 # Document shell and Google Fonts (DM Sans, Manrope)
├── package.json               # Project manifest and dependencies
├── tsconfig.json              # Strict TypeScript compiler configuration
└── vite.config.ts             # Vite server and plugin configuration
```

---

## Data Model & Persistence

Seed data is defined in `src/data/data.ts` and includes 25 sample real-estate leads across six stages (`New`, `Contacted`, `Qualified`, `Proposal`, `Won`, `Lost`), five initial follow-up tasks, four sales agents, and a six-month historical revenue series.

Mutations to leads, tasks, profile details, and session state are persisted automatically in the browser's `localStorage`:

| Key                      | Purpose                                        |
| :----------------------- | :--------------------------------------------- |
| `northstar-demo-session` | Tracks active demo session state               |
| `northstar-demo-leads`   | Persists lead records and stage updates        |
| `northstar-demo-tasks`   | Persists follow-up tasks and completion status |
| `northstar-demo-profile` | Persists active user profile metadata          |

To reset the workspace to its initial seed state, clear site data / `localStorage` in your browser developer tools.

---

## Scope & Limitations

This repository is a **frontend-only product demonstration** and is not intended for production deployment without backend integration:

- **No Backend or Database:** All records reside in memory and `localStorage`; there is no server-side persistence or multi-user synchronization.
- **Simulated Authentication:** Login and sign-up flows do not enforce real security, token validation, or role-based access control (RBAC).
- **Illustrative Analytics & Preferences:** Historical revenue trend series (`revenueTrend`) and workspace preference controls (currency, week start, notification checkboxes, compact tables) are illustrative and do not alter live backend behavior.
- **Client-Side Exports:** CSV exports are generated directly in the browser from the currently filtered lead list.
