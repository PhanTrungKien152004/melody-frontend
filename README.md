# Melody Frontend

Melody is a music streaming platform built as a portfolio project with a production-oriented
frontend foundation. This repository contains the React client, organized around feature-based
modules and shared infrastructure so that product capabilities can be added without coupling UI,
server state, and HTTP transport concerns.

## Project Overview

The frontend currently provides the application shell and technical foundation for Melody. It
includes routing, responsive layouts, design tokens, server-state infrastructure, an Axios client,
environment validation, and code-quality tooling.

The repository does **not** yet provide a complete music streaming product. Authentication,
catalog data, playlists, favorites, profile management, backend integration, and audio playback
remain planned MVP work.

## Current Development Status

The Frontend Foundation milestone is complete. The application currently includes:

- A responsive main application layout and a separate authentication layout.
- Lazy-loaded placeholder pages for home, search, library, liked songs, profile, authentication,
  and music detail routes.
- Centralized route configuration with not-found and route error states.
- A shared dark-purple design system built with Tailwind CSS v4.
- TanStack Query configuration, hierarchical query keys, cache policies, and HTTP-aware retry
  behavior.
- A centralized Axios instance with environment-based configuration and normalized API errors.
- TypeScript strict mode, ESLint, Prettier, Tailwind class sorting, and production build scripts.

The current pages demonstrate navigation and layout behavior only. They do not fetch real catalog
data or implement business workflows.

## Technology Stack

| Category        | Technology                            |
| --------------- | ------------------------------------- |
| UI              | React 19.3, React DOM 19.3            |
| Language        | TypeScript 6.0 in strict mode         |
| Build tooling   | Vite 8.4                              |
| Styling         | Tailwind CSS 4.3, Inter Variable      |
| Routing         | React Router 7.18 using a data router |
| Server state    | TanStack Query 5.108                  |
| HTTP client     | Axios 1.22                            |
| Code quality    | ESLint 10.17, Prettier 3.10           |
| Package manager | pnpm                                  |

## Frontend Architecture

Melody uses a feature-based architecture with responsibility-based shared layers:

- `app/` composes application-wide providers, router configuration, and environment settings.
- `layouts/` owns persistent application shells and renders child routes through `Outlet`.
- `features/` groups pages and future business logic by product domain.
- `components/shared/` contains reusable application components with no feature-specific business
  logic.
- `lib/` contains shared infrastructure such as the Axios client, normalized API errors, query
  configuration, query keys, and route constants.
- `types/` contains contracts shared across multiple features.
- `styles/` contains global styles and semantic design tokens.

Application-wide providers wrap the router, allowing future providers such as an audio engine or
authentication session to persist across route transitions. Cross-layer imports use the `@/`
alias, while closely related files use relative imports.

Feature modules should depend on shared components and infrastructure. Shared layers must not
import feature business logic, and feature modules must not depend on the application composition
layer.

## Project Structure

```text
src/
├── app/
│   ├── config/          # Validated application environment
│   ├── providers/       # Application-wide React providers
│   ├── router/          # Data router, route tree, and lazy pages
│   └── App.tsx
├── assets/              # Source-controlled static assets
├── components/
│   └── shared/          # Shared loaders, errors, and fallback pages
├── features/
│   ├── auth/
│   ├── favorites/
│   ├── music/
│   ├── playlists/
│   ├── profile/
│   └── search/
├── layouts/             # Main and authentication layouts
├── lib/                 # HTTP, query, and routing infrastructure
├── styles/
│   └── globals.css      # Tailwind import and semantic design tokens
├── types/               # Shared API and environment types
└── main.tsx              # React entry point
```

## Prerequisites

Install the following tools before working with the project:

- Node.js `20.19+` or `22.12+`.
- pnpm `11.x` recommended.
- Git.

The Node.js requirement follows the engine range used by the installed Vite 8 toolchain.

## Installation Using pnpm

After cloning the repository, install dependencies from the frontend directory:

```bash
cd melody-frontend
pnpm install
```

Use the committed `pnpm-lock.yaml` to keep dependency resolution consistent. Do not replace it with
an npm or Yarn lockfile.

## Environment Configuration

The repository includes `.env.example` and a non-secret `.env.development` configuration:

```dotenv
VITE_API_BASE_URL=/api/v1
VITE_API_TIMEOUT=15000
API_PROXY_TARGET=http://localhost:3000
```

| Variable            | Required | Purpose                                                                                 |
| ------------------- | -------- | --------------------------------------------------------------------------------------- |
| `VITE_API_BASE_URL` | Yes      | Browser-facing base URL for API requests. Accepts a same-origin path or an HTTP(S) URL. |
| `VITE_API_TIMEOUT`  | No       | Axios timeout in milliseconds. Defaults to `15000` and must be greater than zero.       |
| `API_PROXY_TARGET`  | No       | Development-only Vite proxy target. Defaults to `http://localhost:3000`.                |

Create `.env.local` for machine-specific overrides. Local environment files are ignored by Git and
must not contain secrets intended for a trusted backend environment.

Variables prefixed with `VITE_` are embedded into browser code at build time and must be treated as
public. `API_PROXY_TARGET` is read only by the Vite configuration and is not exposed through the
application environment. A production build must receive an appropriate `VITE_API_BASE_URL`; the
development proxy is not available after deployment.

## Development Server

Start the Vite development server:

```bash
pnpm dev
```

Vite normally serves the application at `http://localhost:5173` and prints the effective address in
the terminal. Requests beginning with `/api` are proxied to `API_PROXY_TARGET` without rewriting the
path. A backend is not required to inspect the current placeholder pages, but API requests will
require a compatible backend service.

## Available Scripts

| Command             | Description                                                            |
| ------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`          | Start the Vite development server with hot module replacement.         |
| `pnpm build`        | Run the TypeScript build check and create the production bundle.       |
| `pnpm preview`      | Serve the generated production bundle locally. Run `pnpm build` first. |
| `pnpm typecheck`    | Type-check application and Vite configuration projects.                |
| `pnpm lint`         | Run ESLint with warnings treated as failures.                          |
| `pnpm lint:fix`     | Apply safe ESLint fixes and fail if warnings remain.                   |
| `pnpm format`       | Format supported files with Prettier.                                  |
| `pnpm format:check` | Verify formatting without modifying files.                             |
| `pnpm check`        | Run type checking, linting, and formatting verification.               |

Before opening a pull request, run:

```bash
pnpm check
pnpm build
```

## Git Workflow

The repository uses `dev` as the integration branch. Create focused branches from the latest
`dev` commit and keep each branch limited to one feature, fix, or infrastructure task.

Suggested branch prefixes:

- `feat/` for product capabilities.
- `fix/` for bug fixes.
- `chore/` for tooling and infrastructure.
- `refactor/` for behavior-preserving structural changes.

Recommended workflow:

1. Update the local `dev` branch.
2. Create a focused working branch.
3. Implement and validate the change with `pnpm check` and `pnpm build`.
4. Review the diff for unrelated files, generated artifacts, and environment secrets.
5. Open a pull request into `dev` with a concise summary and validation evidence.

Do not commit `.env.local`, credentials, generated `dist/` files, or dependency changes unrelated
to the task.

## Development Roadmap

### Completed: Frontend Foundation

- Clean Vite boilerplate and feature-based folder structure.
- TypeScript and Vite path alias configuration.
- Tailwind CSS v4 design tokens and responsive layout foundation.
- ESLint, Prettier, EditorConfig, and workspace tooling.
- React Router data router, layouts, lazy pages, and error boundaries.
- TanStack Query provider, cache policies, query keys, and retry strategy.
- Axios client, environment validation, development proxy, and API error normalization.

### Planned: Melody MVP

- Authentication and session lifecycle.
- Backend API integration and typed feature DTOs.
- Music catalog, artist, album, and search experiences.
- User library, playlists, favorites, and profile workflows.
- Application-scoped audio engine and music player controls.
- Automated unit, integration, and browser testing.
- Production delivery and operational configuration.

Roadmap items describe intended work and should not be interpreted as implemented functionality.
