# Proxio Solutions — Website

Institutional website for **Proxio Solutions**, available at [proxiosolutions.com](https://proxiosolutions.com).

Built with React 19, TypeScript and Vite, with internationalization (i18n) support, client-side routing and static deployment via GitHub Pages.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Local Development](#local-development)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Deploy](#deploy)
- [Contributing](#contributing)

---

## Tech Stack

| Layer      | Technology              |
| ---------- | ----------------------- |
| Framework  | React 19                |
| Language   | TypeScript 5.9          |
| Build Tool | Vite 8                  |
| Styles     | Tailwind CSS 4          |
| Routing    | React Router DOM 7      |
| i18n       | i18next + react-i18next |
| Icons      | Lucide React            |
| Email      | EmailJS                 |
| Linting    | ESLint 9 + Prettier     |

---

## Prerequisites

- **Node.js** >= 20 ([download](https://nodejs.org))
- **npm** >= 10 (included with Node.js)
- Access to the required environment variables (see below)

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/proxio-solutions/website.git
cd website

# 2. Install dependencies
npm install
```

---

## Environment Variables

Create a `.env` file in the project root based on `.env.example`:

```bash
cp .env.example .env
```

| Variable                   | Description         | Required |
| -------------------------- | ------------------- | -------- |
| `VITE_EMAILJS_SERVICE_ID`  | EmailJS service ID  | Yes      |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID | Yes      |
| `VITE_EMAILJS_PUBLIC_KEY`  | EmailJS public key  | Yes      |

Two feature flags live in the committed `.env` (development) and `.env.production` (the deploy):

| Variable                      | Effect when `true`                                                                 |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| `VITE_SHOW_URBI`              | Full Urbi presentation: Home section with screens and demo, project card with link |
| `VITE_ENABLE_CASE_STUDY_URBI` | The `/case-studies/urbi` page (only with `VITE_SHOW_URBI` on as well)              |

`VITE_SHOW_URBI` is off in both while Urbi has no clients to show; Projects then shows a short card.

> Variables prefixed with `VITE_` are exposed to the client. Never place secrets without this prefix in Vite environment variables.

---

## Local Development

```bash
npm run dev
```

The development server will be available at `http://localhost:5173` with Hot Module Replacement (HMR) enabled.

---

## Available Scripts

| Command           | Description                                                                      |
| ----------------- | -------------------------------------------------------------------------------- |
| `npm run dev`     | Starts the development server                                                    |
| `npm run build`   | Compiles TypeScript, builds the bundle and pre-renders each route to static HTML |
| `npm run preview` | Serves the production bundle locally                                             |
| `npm run lint`    | Runs ESLint across all files                                                     |

---

## Project Structure

```
website/
├── public/             # Static files (favicon, og images, etc.)
├── src/
│   ├── assets/         # Images, fonts and other assets
│   ├── components/     # Reusable components (Navbar, Footer, SEO…)
│   ├── config/         # Global configuration
│   ├── hooks/          # Custom React hooks
│   ├── i18n/           # Translation files (PT, EN, …)
│   ├── pages/          # Application pages
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   ├── CaseStudyUrbi.tsx
│   │   ├── PrivacyPolicy.tsx
│   │   └── NotFound.tsx
│   ├── services/       # External service integrations (EmailJS, etc.)
│   ├── App.tsx         # Root component and route configuration
│   ├── main.tsx        # Application entry point
│   └── index.css       # Global styles (Tailwind base)
├── .env.example        # Environment variables template
├── CNAME               # Custom domain (GitHub Pages)
├── eslint.config.js    # ESLint configuration
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # Base TypeScript configuration
└── package.json
```

---

## Deploy

The site is automatically published via **GitHub Pages** from the `main` branch.

The production bundle is generated with:

```bash
npm run build
```

The generated files are placed in the `dist/` folder and served as a static site. The `CNAME` file defines the custom domain `proxiosolutions.com`.

### Pre-rendering

`npm run build` also renders every route to static HTML, in Portuguese (`/privacy-policy`) and in English (`/en/privacy-policy`), so the first paint does not wait for the JavaScript bundle:

1. `vite build` produces the client bundle in `dist/`.
2. `vite build --ssr src/entry-server.tsx` produces a Node build of the same routes (`src/routes.tsx`).
3. `scripts/prerender.mjs` renders each page in `prerenderPages` (`src/entry-server.tsx`) with React Router's static handler and writes `dist/<route>.html` (served by GitHub Pages at `/<route>`), `dist/<route>/index.html` (for directory-only static servers) and a plain `dist/404.html` shell.

The language is part of the URL (`src/i18n/paths.ts`): English pages live under `/en`, and old `?lang=en` links are moved there on load. In the browser, `src/main.tsx` hydrates the pre-rendered HTML when it belongs to the current URL; otherwise (the 404 shell, a moved `?lang=` link) it renders from scratch. To add a page, add its route in `pages()` in `src/routes.tsx` and its path and source file to `pages` in `src/entry-server.tsx`; it is rendered in both languages (Insights articles are added automatically from `src/content/insights.ts`). Code that touches `window`/`document` must run inside effects, since pages are also rendered in Node.

---

## Contributing

The full rules are in [`.claude/rules/git-workflow.md`](.claude/rules/git-workflow.md). In short:

1. Branch from `dev`: `git switch dev && git pull && git switch -c feat/<short-slug>`
   (types: `feat`, `fix`, `perf`, `refactor`, `style`, `docs`, `test`, `build`, `ci`, `chore`)
2. Commit with [Conventional Commits](https://www.conventionalcommits.org/): `feat(contact): add a project brief`
3. Open a Pull Request into `dev`; test there, then release with a PR from `dev` into `main`

---
