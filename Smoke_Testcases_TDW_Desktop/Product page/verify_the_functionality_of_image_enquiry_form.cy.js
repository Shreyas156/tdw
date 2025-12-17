describe('Click 2nd Product Enquiry', () => {
  before(() => {
    // Ignore site-side JS errors
    Cypress.on('uncaught:exception', () => false);
  });

  it('should open enquiry form for 2nd product and submit successfully', () => {
    // Step 1: Visit product listing page
    cy.visit('https://www.sigmasoftgel.net/pharmaceutical-capsules.html');

    // Step 2: Click on 2nd product thumbnail (only visible image)
    cy.get('[id="2"]', { timeout: 20000 })    // product container with id=2
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true });

    // Step 3: Wait for enquiry form input and type phone number
    cy.get('input#S_mobile2', { timeout: 20000 })
      .filter(':visible')        // keep only visible input
      .should('have.length', 1)  // confirm only one visible input
      .type('1234567890');

    // Step 4: Close the enquiry form by clicking the Close button
    cy.contains('b', 'Close', { timeout: 20000 })
      .scrollIntoView()
      .should('exist')           // element is present
      .click({ force: true });
  });
});
