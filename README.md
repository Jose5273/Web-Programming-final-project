# Academic Portal

Academic Portal is the seventh-semester Web Programming project at Universidad Central del Ecuador. It aims to give students one place to access academic information, course grades, and attendance.

## Objectives and current scope

- Establish a shared application shell and navigation for academic screens.
- Define common TypeScript contracts for users, grades, attendance, and courses.
- Give feature owners a consistent foundation for forms, UI demonstrations, and future API integration.

The Prototype Foundation includes the Next.js App Router, a responsive application shell, a home page, and placeholder dashboard, grades, attendance, and login pages. Chakra UI and TanStack Query providers and the Emotion style registry are configured. The sidebar includes a link to the planned showcase page.

Authentication, database persistence, domain API routes, form workflows, rendering demonstrations, communication protocols, and OWASP controls are planned work.

## Technology stack

| Area | Declared tools and current use |
| --- | --- |
| Application | Next.js 16.5.0, React and React DOM 19.3.1, and TypeScript 5 |
| Styling | Tailwind CSS 4.3.3 with its Turbopack loader, plus configured Chakra UI and Emotion. Material UI is installed for future use. |
| Forms and validation | React Hook Form, Hook Form Resolvers, Formik, and Yup are installed. The current pages are placeholders. |
| State and data fetching | TanStack Query provides shared client context. Zustand is installed for future client state. |
| Linting | ESLint 10 and the Next.js ESLint configuration |

## Local setup

Use Git, Node.js 24.22.0, and npm 11.19.1. Dependency installation requires access to the npm registry. Next.js also fetches Geist fonts from Google when compiling the root layout.

```sh
git clone https://github.com/Web-Programming-uce/Web-Programming-final-project.git
cd Web-Programming-final-project
npm ci
npm run dev
```

Open `http://localhost:3000`. On Windows PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

The frontend calls a separate API in `backend/`. Start it in a second terminal:

```sh
cd backend
npm ci
cp .env.example .env   # optional; the defaults work locally
npm run dev            # http://localhost:4000
```

The frontend reads the API address from `NEXT_PUBLIC_API_URL` (default `http://localhost:4000`). To change it, copy `.env.example` to `.env.local` in the repository root. Fill only the variables required by each integration. The template lists the planned server-side `DATABASE_URL` and `NEXTAUTH_SECRET` and the public `NEXT_PUBLIC_API_URL`. Keep local secrets out of version control. The existing `.env*` rule ignores the template and local environment files.

## npm scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create a production build. |
| `npm run start` | Serve the production build after building. |
| `npm run lint` | Run ESLint. |

## Folder structure

```text
backend/                 Express API (deployed on Render)
.github/workflows/       CI and GitHub Pages deployment
render.yaml              Render Blueprint for the API
public/                  Static assets
src/
  app/                   Root layout, providers, styles, and route pages
    attendance/          Attendance placeholder
    dashboard/           Dashboard placeholder
    grades/              Grades placeholder
    login/               Login placeholder
  components/layout/     Application shell, header, sidebar, and footer
  docs/                  Architecture documentation
  lib/                   Reserved for shared utilities
  types/                 Shared TypeScript domain interfaces
```

## Deployment

| Part | Host | How it deploys |
| --- | --- | --- |
| Frontend (static export of the Next.js app) | GitHub Pages | `.github/workflows/deploy-pages.yml` runs on every push to `main`. |
| API (`backend/`) | Render (free web service) | `render.yaml` Blueprint. Render deploys `main` after the GitHub Actions checks pass. |

`.github/workflows/ci.yml` runs lint, build, type check, and backend tests on every pull request and on pushes to `develop` and `main`.

One-time setup:

1. In `backend/`, run `npm install` once and commit the generated `package-lock.json`.
2. On Render, create a Blueprint from this repository. It reads `render.yaml`. Note the service URL, for example `https://academic-portal-api.onrender.com`.
3. In GitHub, open Settings > Pages and set Source to **GitHub Actions**.
4. In GitHub, open Settings > Secrets and variables > Actions > Variables and create `NEXT_PUBLIC_API_URL` with the Render URL, with no trailing slash.
5. Make sure `CORS_ORIGIN` in `render.yaml` (or in the Render dashboard) matches the Pages origin, for example `https://web-programming-uce.github.io`.
6. Push to `main`. The site is served at `https://<user-or-org>.github.io/<repository-name>/`.

Notes:

- Render's free web service spins down after 15 minutes without traffic, so the first request after a pause can take about a minute.
- The API stores data in memory, so grades created through `POST /api/grades` are lost whenever the service restarts. A database is planned work.
- `NEXT_PUBLIC_API_URL` is inlined at build time. After changing the variable, rerun the Pages workflow.

## Team responsibilities

| Team member | Responsibility |
| --- | --- |
| Darwin Toapanta | Architecture and technical documentation |
| Jostin Lemache | Next.js foundation and application shell |
| Jose Cuadro | React Hook Form components |
| Jordan Sanchez Velarde | Formik, Zustand and UI library showcase |
| Dennis Bermeo | API routes and TanStack Query |

## Contributing

- Work on the existing `WP-<number>-...` branch for the assigned item and coordinate changes with the relevant owner.
- Keep code, identifiers, comments, and documentation in English. Use `npm ci` to install locked dependencies and keep unrelated changes out of the diff.
- Before handing off, run lint and build, then run `npx --no-install tsc --noEmit` with the generated Next.js types available. Check that the application opens locally.

See the [architecture documentation](src/docs/architecture.md) for domain assumptions, directory ownership, and integration details.
