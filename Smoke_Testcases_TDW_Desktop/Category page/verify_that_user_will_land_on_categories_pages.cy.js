describe('Categories Page Test', () => {
  // Ignore uncaught exceptions from application code
  Cypress.on('uncaught:exception', (err) => {
    if (err.message.includes("Cannot set properties of undefined")) {
      return false;
    }
    return true;
  });

  it('Navigates to categories page from product and services link', () => {
    cy.visit('https://www.sigmasoftgel.net/');

    // Scroll to top if needed
    cy.scrollTo('top');

    // Click the Products & Services link by text
    cy.contains('a', 'Products & Services', { timeout: 10000 }).click();

    // Validate URL includes /products-and-services.html or correct path
    cy.url().should('include', '/products-and-services.html');
  });
});
