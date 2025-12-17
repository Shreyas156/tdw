describe('Product navigation flow', () => {
  before(() => {
    Cypress.on('uncaught:exception', () => false); // ignore uncaught exceptions
  });

  it('Should land on homepage and click a product', () => {
    cy.visit('https://www.sigmasoftgel.net/');

    // Using CSS selector instead of xpath for better compatibility
    cy.get('div.ps-page.ps-layout h2 > a')
      .first()
      .scrollIntoView()
      .click({ force: true });

    // Updated URL assertion to allow hash fragments
    cy.url().should('match', /.+\.html(#.*)?$/);
  });
});
