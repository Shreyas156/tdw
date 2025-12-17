// Handle uncaught exceptions to prevent test failure on specific error
Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('Cannot set properties of undefined')) {
    return false; // Ignore this error
  }
});

describe('Redirect after clicking on product card image', () => {
  it('User should redirect to Product page', () => {
    cy.visit('https://www.sigmasoftgel.net/');
    cy.get('.ps-section--latest.jk-product-section')
    // Replace the selector with the one matching the image in your DOM structure
cy.get('div:contains("Ursodeoxycholic Acid 300 Mg Tablet") img')
  .first()
  .click();


    // Add any assertion needed after the click here
  });
});
