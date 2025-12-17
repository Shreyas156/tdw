describe('Sigma Softgel: View Products CTA', () => {
  // Ignore uncaught exceptions from application code
  Cypress.on('uncaught:exception', (err, runnable) => {
    // Ignore errors containing 'Cannot set properties of undefined'
    if (err.message.includes("Cannot set properties of undefined")) {
      return false;
    }
    // Let other errors fail the test
  });

  it('Clicks View complete range of products CTA', () => {
    cy.visit('https://www.sigmasoftgel.net/');
    cy.get('.mb-0.mr-3', { timeout: 10000 }).should('be.visible').click();
  });
});

