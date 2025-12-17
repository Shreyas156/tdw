describe('Category Navigation', () => {
  // Ignore uncaught exceptions from application code
  Cypress.on('uncaught:exception', (err, runnable) => {
    // Ignore errors containing 'Cannot set properties of undefined'
    if (err.message.includes("Cannot set properties of undefined")) {
      return false;
    }
    // Let other errors fail the test
  });

  it('Redirects to product page on category click', () => {
    cy.visit('https://www.sigmasoftgel.net/');

    //cy.get("a.d-none.d-sm-flex > span").click();
    //user should redirct to Category page
    cy.get('.ps-section--categories.py-4.d-none.d-md-block');
    cy.get("section.ps-section--categories.py-4.d-none.d-md-block div.row div:nth-child(1) div:nth-child(1)")
.click();


  });
});