# Erik J Brown - Portfolio Site

React + Vite + styled-components, with content from Contentful.

### Sites associated with this project (currently hosted on Amplify):

- [erikjbrown.tech](https://erikjbrown.tech) for production
- [dev.erikjbrown.tech](https://dev.erikjbrown.tech) for staging

## Setup

Node version is pinned in `.nvmrc` (run `nvm use`). Amplify build settings live in `amplify.yml`,
which overrides the build spec in the Amplify console.

Contentful credentials are read from `VITE_CONTENT_SPACE_ID` and `VITE_CONTENT_API_KEY`
(e.g. in a git-ignored `.env.local`).

## Scripts

| Command             | Description                                         |
| ------------------- | --------------------------------------------------- |
| `npm start`         | Dev server at http://localhost:4200                 |
| `npm run build`     | Production build to `dist/`                         |
| `npm run preview`   | Serve the production build at http://localhost:4300 |
| `npm test`          | Unit tests (Vitest)                                 |
| `npm run typecheck` | TypeScript check (app, Vite config, e2e)            |
| `npm run lint`      | ESLint (`eslint.config.js`)                         |
| `npm run format`    | Prettier (`format:check` to check only)             |
| `npm run e2e`       | Cypress smoke tests against a production build      |
| `npm run e2e:ci`    | Same, in Chrome (used by CI)                        |
| `npm run e2e:open`  | Cypress UI against the dev server                   |

The e2e scripts start their own server on port 4300 in `e2e` mode (`.env.e2e`) and stub
Contentful with `e2e/src/fixtures/portfolio-entry.json`, so they need no credentials.

## CI

GitHub Actions ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs on pull requests into
and pushes to `dev` and `main`: typecheck, lint, Prettier check, unit tests and build in one job, and `npm run e2e`
in another. Amplify deploys separately; a successful Amplify build doesn't mean these checks pass.

## Layout

```
src/
  app/              routes and pages
  components/
    layout/         header, footer, page layout
    ui/             spinner, modal, theme context
  lib/contentful/   Contentful client and content types
e2e/                Cypress tests
```

Import from `src` with the `@/` alias, e.g. `import { Spinner } from "@/components/ui"`.
