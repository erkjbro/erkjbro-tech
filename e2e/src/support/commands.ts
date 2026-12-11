declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Stub the Contentful Delivery API with the portfolio fixture. */
      stubContentful(): Chainable<null>;
    }
  }
}

Cypress.Commands.add('stubContentful', () => {
  cy.intercept(
    { method: 'GET', hostname: 'cdn.contentful.com', pathname: /\/entries$/ },
    { fixture: 'portfolio-entry.json' },
  ).as('contentful');
});

export {};
