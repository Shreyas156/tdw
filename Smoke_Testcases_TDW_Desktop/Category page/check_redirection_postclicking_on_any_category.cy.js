describe('Redirection to Category page by clicking on Products & Services in header ', () => {
  // Ignore uncaught exceptions from application code
  Cypress.on('uncaught:exception', (err) => {
    // Ignore errors containing 'Cannot set properties of undefined'
    if (err.message.includes("Cannot set properties of undefined")) {
      return false;
    }
    // Let other errors fail the test
    return true;
  });

  it('Clicks on Products & Services in header', () => {
    cy.visit('https://www.sigmasoftgel.net/');
cy.contains('a', 'Products & Services').click();
// user should redirect to Category page by clicking on Products & Services button

  });
});


