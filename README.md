# CPS Prompt Library

A web application for **Northeastern University’s College of Professional Studies (CPS)** that allows faculty and students to discover, share, and manage AI prompts used in teaching and learning. The library supports browsing by program and use case, submitting new prompts for review, and administrative moderation.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Backend (Supabase) Requirements](#backend-supabase-requirements)
- [Available Scripts](#available-scripts)
- [Features & User Flows](#features--user-flows)
- [Architecture & Data Flow](#architecture--data-flow)
- [License](#license)

---

## Overview

The **CPS Prompt Library** provides:

- **Public browsing** of approved AI prompts with search and filters (program, user type, use case).
- **Authenticated contribution** so users can submit prompts for moderation.
- **Admin tools** to approve, reject, or delete submissions and to manage admin users.
- **Ethics** content and links to institutional AI ethics and governance resources.

All prompt and user data is stored in **Supabase** (PostgreSQL + Auth). The frontend is a single-page React application with client-side “routes” driven by app state.

---

## Tech Stack

| Category        | Technology |
|----------------|------------|
| **Framework**  | [Create React App](https://create-react-app.dev/) (React 19, react-scripts 5) |
| **Language**   | JavaScript (ES6+) |
| **Styling**    | [Tailwind CSS](https://tailwindcss.com/) 3.x, with custom `neu-red` (#C8102E) |
| **Backend / DB** | [Supabase](https://supabase.com/) (PostgreSQL, Auth, Row Level Security) |
| **Icons**      | [Lucide React](https://lucide-react.dev/) |
| **Testing**    | React Testing Library, Jest (CRA default) |

There is no separate API server; the app talks directly to Supabase from the browser using the official Supabase JS client.

---

## Project Structure

```
prompt-library-prototype/
├── public/
│   ├── index.html          # HTML shell
│   └── manifest.json       # PWA manifest
├── src/
│   ├── App.js              # Root: state, routing, page composition
│   ├── App.css
│   ├── index.js            # Entry point, renders <App />
│   ├── index.css           # Global styles (Tailwind directives)
│   ├── components/
│   │   ├── AdminPanel.js   # Admin UI (prompts + admins)
│   │   ├── layout/
│   │   │   ├── Header.js   # Main nav + auth state
│   │   │   ├── NEBrandBar.js
│   │   │   └── Toast.js
│   │   └── shared/
│   │       ├── FilterChip.js
│   │       ├── FilterSection.js
│   │       └── PromptCard.js
│   ├── lib/
│   │   ├── supabase.js     # Supabase client init
│   │   ├── useAuth.js      # Auth context + profile
│   │   ├── usePrompts.js   # Prompts, filters, submit, views
│   │   └── useAdmin.js     # Admin checks, prompt moderation, admins
│   └── pages/
│       ├── HomePage.js
│       ├── BrowsePage.js
│       ├── DetailPage.js
│       ├── ContributePage.js
│       ├── AuthPage.js
│       └── EthicsPage.js
├── package.json
├── tailwind.config.js      # Theme (e.g. neu-red)
├── postcss.config.js
└── README.md
```

---

## Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** (or yarn)
- A **Supabase** project with the required tables, auth, and (optionally) RLS policies

---

## Installation & Setup

1. **Clone the repository** (or download and extract the project).

2. **Install dependencies:**

   ```bash
   cd prompt-library-prototype
   npm install
   ```

3. **Configure environment variables** (see [Environment Variables](#environment-variables)) by creating a `.env` file in the project root.

4. **Ensure the Supabase project** has the expected schema and (if used) the `increment_views` RPC; see [Backend (Supabase) Requirements](#backend-supabase-requirements).

5. **Start the development server:**

   ```bash
   npm start
   ```

   The app will open at [http://localhost:3000](http://localhost:3000). If port 3000 is in use, the script may prompt to use another port or you can run `PORT=3001 npm start`.

---

## Environment Variables

Create a `.env` file in the root of `prompt-library-prototype` (same level as `package.json`). The app expects:

| Variable | Description | Required |
|----------|--------------|----------|
| `REACT_APP_SUPABASE_URL` | Your Supabase project URL (e.g. `https://xxxxx.supabase.co`) | Yes |
| `REACT_APP_SUPABASE_ANON_KEY` | Supabase anonymous (public) API key | Yes |

These are read by `src/lib/supabase.js`. Restart the dev server after changing `.env`.

**Security:** Do not commit `.env` or expose the anon key in public repos beyond what Supabase intends for client-side use. Restrict access via Supabase Row Level Security (RLS).

---

## Backend (Supabase) Requirements

The frontend assumes the following:

### Tables

- **`prompts`** — id, title, description, prompt_text, user_type, author_id, status (e.g. `pending` / `approved` / `rejected`), video_url, views, created_at, updated_at, and any profile/author fields you join.
- **`programs`** — id, name (and any other fields you use).
- **`use_cases`** — id, name.
- **`prompt_programs`** — prompt_id, program_id (many-to-many).
- **`prompt_use_cases`** — prompt_id, use_case_id (many-to-many).
- **`profiles`** — linked to Supabase Auth (e.g. user_id, full_name, email), with trigger or logic to create/update on sign-up if needed.
- **`admins`** — id, user_id, email, added_by, created_at (or equivalent) for admin users.

### Auth

- Supabase Auth enabled; the app uses email/password sign-in and sign-up.
- Optional: profile creation/update on auth events (e.g. via trigger or Edge Function) so `profiles` stays in sync.

### RPC (optional but used by the app)

- **`increment_views(prompt_id)`** — increments the `views` count for the given prompt. If this is not defined, the “increment views” call from the frontend will fail; you can implement it in SQL or remove the call in `usePrompts.js`.

### Row Level Security (RLS)

- Configure RLS so that:
  - Only approved prompts are readable by anonymous or authenticated users (or adjust to your policy).
  - Only authenticated users can insert into `prompts` (e.g. with status `pending`).
  - Only admins (e.g. users whose id appears in `admins`) can update/delete prompts and manage `admins` and possibly `profiles`, as needed.

Exact column and policy names may differ; the list above reflects how the app uses the backend.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode at [http://localhost:3000](http://localhost:3000) with hot reload. |
| `npm run build` | Builds the app for production into the `build` folder (minified, hashed assets). |
| `npm test` | Runs the test suite (Jest + React Testing Library) in watch mode. |
| `npm run eject` | Ejects from Create React App (one-way). Not required for normal use. |

---

## Features & User Flows

### Public (no login)

- **Home** — Hero, stats (prompt count, programs, videos), search box (focus sends user to Browse), “Popular This Week” prompt cards, “Browse All Prompts” CTA.
- **Browse** — Full list of approved prompts with search and filters (Program, User Type, Use Case); results shown as cards.
- **Detail** — Single prompt: title, description, tags, full prompt text with copy button, author, views, date, optional video link, related prompts.
- **Ethics** — Ethics and governance content and links (e.g. Northeastern AI ethics resources).

### Authenticated users

- **Contribute** — Form to submit a new prompt (title, description, prompt text, programs, user type, use cases, optional video URL). Submissions are stored with status such as `pending` for admin review.
- **Sign out** — Available in the header when logged in.

### Admins

- **Admin** — Visible in the header only when the current user is in the `admins` table. Includes:
  - **Manage Prompts** — List all prompts, filter by status, approve/reject/delete.
  - **Manage Admins** — Add or remove admin users (e.g. by user id and email).

### Auth

- **Sign In / Sign Up** — Email and password; sign-up can collect full name. Profile is loaded from `profiles` and shown in the header (e.g. initial or display name).

---

## Architecture & Data Flow

- **Routing:** The app uses a single `currentPage` state in `App.js` (e.g. `home`, `browse`, `detail`, `contribute`, `auth`, `ethics`, `admin`). There are no URL path-based routes; “navigation” is switching the rendered page component.
- **State:** Global UI state (current page, search, filters, selected prompt, toast, copied id) lives in `App.js`. Data is fetched via hooks and passed down as props.
- **Data & auth:**
  - **Supabase client:** Created once in `src/lib/supabase.js`.
  - **Auth:** `AuthProvider` in `App.js` wraps the app; `useAuth()` exposes user, profile, and sign-in/up/out. Profile is loaded from the `profiles` table.
  - **Prompts:** `usePrompts()` and `useFilterOptions()` in `lib/usePrompts.js` load approved prompts and filter options; `App.js` applies client-side search/filter and passes results to pages.
  - **Admin:** `useIsAdmin()` and other helpers in `lib/useAdmin.js` check and manage admin status and prompt moderation.
- **UI:** Layout (e.g. `NEBrandBar`, `Header`, `Toast`) is shared across pages; shared components (e.g. `PromptCard`, `FilterSection`, `FilterChip`) are used on Browse, Home, and Detail as appropriate.

Changes to “profiles” or backend schema will primarily affect `lib/useAuth.js`, `lib/usePrompts.js`, and `lib/useAdmin.js`, and any components that consume profile or prompt data (e.g. Header, ContributePage, AdminPanel).

---

## License

This project is private and intended for use by Northeastern University College of Professional Studies. All rights reserved.

---

For detailed Create React App documentation (e.g. deployment, env vars, testing), see [Create React App – Getting Started](https://create-react-app.dev/docs/getting-started).
