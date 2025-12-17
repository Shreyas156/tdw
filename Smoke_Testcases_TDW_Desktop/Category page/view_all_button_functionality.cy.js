describe('Products and Services Page', () => {
  beforeEach(() => {
    cy.on('uncaught:exception', (err, runnable) => {
      // Prevent Cypress from failing the test on uncaught exceptions
      return false;
    });
  });

  it('should click on Pharmaceutical Tablets View All CTA', () => {
    cy.visit('https://www.sigmasoftgel.net/products-and-services.html');

    // Use CSS selector equivalent to the XPath
    cy.get("a[href='pharmaceutical-tablets.html'] > span")
      .contains('View All')
      .should('be.visible')
      .click();

    cy.url().should('include', 'pharmaceutical-tablets.html');
  });
});
