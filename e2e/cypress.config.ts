import { defineConfig } from 'cypress';

// `npm run e2e` serves a production build here and `npm run e2e:open` the dev
// server, both in `e2e` mode (see .env.e2e).
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4300',
    specPattern: 'src/e2e/**/*.cy.ts',
    supportFile: 'src/support/e2e.ts',
    fixturesFolder: 'src/fixtures',
    screenshotsFolder: '../dist/cypress/screenshots',
    videosFolder: '../dist/cypress/videos',
    video: false,
  },
});
