// describe('Pharmaceutical Capsules Product Flow', () => {
//   before(() => {
//     Cypress.on('uncaught:exception', () => false); // Ignore site JS errors
//   });

//   it('Should complete product enquiry flow', () => {
//     // Step 1: Visit the Pharmaceutical Capsules page
//     cy.visit('https://www.sigmasoftgel.net/pharmaceutical-capsules.html');

//     // Step 2: Click on "Get Latest Price"
//     cy.contains('Get Latest Price', { matchCase: false })
//       .first()
//       .scrollIntoView()
//       .click({ force: true });

//     // Step 3: Close popup (pick first visible close button)
//     cy.get('#closebtn, [id*="close"]', { timeout: 10000 })
//       .should('be.visible')
//       .first()
//       .click({ force: true });

//     // Step 4: Click on "Yes! I am interested"
//     cy.get('#prdcont1')
//       .contains('Yes! I am interested')
//       .scrollIntoView()
//       .click({ force: true });

//     // Step 5: Close popup again (first visible)
//     cy.get('#closebtn, [id*="close"]', { timeout: 10000 })
//       .should('be.visible')
//       .first()
//       .click({ force: true });

//     // Step 6: Open dropdown using CSS selector approximating the XPath
//     cy.get("span.d-none.d_arw svg path[d*='M5.00003 4']")
//       .click({ force: true });

//     // Step 7: Pick 2nd item from dropdown list using CSS selector
//     cy.get('ul > li').eq(1)
//       .click({ force: true });
//   });
// });



describe('Pharmaceutical Capsules Product Flow', () => {
  before(() => {
    Cypress.on('uncaught:exception', () => false);
  });

  it('Should complete product enquiry flow', () => {
    // Step 1: Visit the Pharmaceutical Capsules page
    cy.visit('https://www.sigmasoftgel.net/pharmaceutical-capsules.html');

    // Step 2: Click on "Get Latest Price"
    cy.contains('Get Latest Price', { matchCase: false })
      .first()
      .scrollIntoView()
      .click({ force: true });

    // Step 3: FIX - Filter to find ONLY the visible close button
    cy.get('#closebtn, [id*="close"]')
      .filter(':visible')        // Ignore the hidden video close buttons
      .first()                   // Pick the first one that is actually shown
      .click({ force: true });

    // Step 4: Click on "Yes! I am interested"
    cy.get('#prdcont1')
      .contains('Yes! I am interested')
      .scrollIntoView()
      .click({ force: true });

    // Step 5: FIX - Apply the same filter logic here
    cy.get('#closebtn, [id*="close"]')
      .filter(':visible')
      .first()
      .click({ force: true });

    // Step 6: Open dropdown
    cy.get("span.d-none.d_arw svg path[d*='M5.00003 4']")
      .click({ force: true });

    // Step 7: Pick 2nd item from dropdown list
    cy.get('ul > li').eq(1)
      .click({ force: true });
  });
});