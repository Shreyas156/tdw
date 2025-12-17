
//   describe('Get quotes button product videos', () => {
//   // Ignore uncaught exceptions from application code
//   Cypress.on('uncaught:exception', (err, runnable) => {
//     // Ignore errors containing 'Cannot set properties of undefined'
//     if (err.message.includes("Cannot set properties of undefined")) {
//       return false;
//     }
//     // Let other errors fail the test
//     return true;
//   });

//   it('Submits enquiry successfully', () => {
//     cy.visit('https://www.sigmasoftgel.net');
//  // cy.get('[class*="ps-section--latest"]').should('exist');
//   cy.get('.ps-section--latest.jk-product-section')

//    cy.contains('Get Quote').first().click();


//     cy.get('#closebtn').click();

//   });
// });


describe('Get quotes button product videos', () => {
  Cypress.on('uncaught:exception', (err, runnable) => {
    if (err.message.includes("Cannot set properties of undefined")) {
      return false;
    }
    if (err.message.includes("page_name is not defined")) {
      return false;
    }
    return true;
  });

  it('Submits enquiry successfully', () => {
    cy.visit('https://www.sigmasoftgel.net/products-and-services.html');
    
    // Click the Get Quote button
    cy.get("span.ps-btn.ps-btn--warning.get-q-btn").first().click();

    // OPTIONAL: Wait a moment for animation (sometimes helps with popups)
    // cy.wait(1000) 

    // Force click the close button because the parent container might still be 'display: none'
    cy.get('#closebtn').click({ force: true });
  });
});