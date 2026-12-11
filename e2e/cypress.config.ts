import { defineConfig } from 'cypress';

// Expects the dev server to be running (`npm start`).
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200',
    specPattern: 'src/e2e/**/*.cy.ts',
    supportFile: 'src/support/e2e.ts',
    fixturesFolder: 'src/fixtures',
    screenshotsFolder: '../dist/cypress/screenshots',
    videosFolder: '../dist/cypress/videos',
    video: false,
  },
});
