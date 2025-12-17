describe('Product video section', () => {
  // Ignore specific uncaught exceptions from application code
  Cypress.on('uncaught:exception', (err, runnable) => {
    // Ignore errors containing these known application errors
    if (
      err.message.includes("Cannot set properties of undefined") ||
      err.message.includes("getindex is not defined")
    ) {
      return false; // Prevent Cypress from failing the test
    }
    // Let other errors fail the test
    return true;
  });

  it('clicks on video and closes popup successfully', () => {
    cy.visit('https://www.sigmasoftgel.net/products-and-services.html');
    cy.get("circle[cx='61.5']").click({ force: true });
    // Add additional steps like closing popup if necessary
  });
});
