describe('erkjbro-tech', () => {
  beforeEach(() => {
    cy.stubContentful();
  });

  it('renders the portfolio from Contentful', () => {
    cy.visit('/');
    cy.wait('@contentful');

    cy.get('h1').should('have.text', 'Erik J Brown');
    cy.contains('strong', 'e2e fixture');
    cy.contains('a', 'GitHub').should(
      'have.attr',
      'href',
      'https://github.com/erkjbro',
    );
  });

  it('navigates to the About page', () => {
    cy.visit('/');
    cy.contains('nav a', 'About Me').click();

    cy.location('pathname').should('eq', '/about');
    cy.get('h1').should('have.text', 'About me!');
  });

  it('toggles dark mode', () => {
    cy.visit('/', {
      onBeforeLoad(win) {
        cy.stub(win, 'matchMedia').callsFake((query: string) => ({
          matches: false,
          media: query,
          addEventListener: () => undefined,
          removeEventListener: () => undefined,
        }));
      },
    });

    cy.get('#darkmode-toggle').should('not.be.checked');
    cy.get('nav').then(($nav) => {
      const lightBackground = getComputedStyle($nav[0]).backgroundColor;
      cy.get('#darkmode-toggle').check();
      cy.get('#darkmode-toggle').should('be.checked');
      cy.get('nav').should(($navAfter) => {
        expect(getComputedStyle($navAfter[0]).backgroundColor).not.to.eq(
          lightBackground,
        );
      });
    });
  });
});
