describe('About Us CTA test', () => {
  // Ignore uncaught exceptions from application code
  Cypress.on('uncaught:exception', (err) => {
    // Ignore errors containing 'Cannot set properties of undefined'
    if (err.message.includes("Cannot set properties of undefined")) {
      return false;
    }
    // Let other errors fail the test
    return true;
  });

  it('Clicks on About Us CTA and redirects to Profile page', () => {
    cy.visit('https://www.sigmasoftgel.net/');
    cy.contains('a', 'About Us').click();

    // user should redirect to Profile page by clicking on About Us button
    cy.url().should('include', '/profile');
  });
});
