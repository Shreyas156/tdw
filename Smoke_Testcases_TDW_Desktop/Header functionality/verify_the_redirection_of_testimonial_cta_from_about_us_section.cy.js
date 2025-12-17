// Cypress.on('uncaught:exception', (err) => {
//   if (
//     err.message.includes('Cannot set properties of undefined') ||
//     err.message.includes('imgset_zoom is not defined') ||
//     err.message.includes('getindex is not defined')
//   ) {
//     // ignore this site bug so Cypress continues the test
//     // eslint-disable-next-line no-console
//     console.warn('Ignored app error:', err.message);
//     return false;
//   }
//   // other unexpected errors will still fail the test
// });

// describe('SigmaSoftgel Site Navigation Flow', () => {
//   it('should navigate: About Us -> Contact popup -> close -> Testimonial -> open/close product video', () => {
//     // Step 1: Land on URL
//     cy.visit('https://www.sigmasoftgel.net/');

//     // Step 2: Click on About Us
//     cy.contains('a', 'About Us').scrollIntoView().click({ force: true });

//     // Step 3: Click on Contact Us button
//     cy.get('a.ps-btn.ps-btn--warning.get-q-btn')
//       .contains('Contact Us')
//       .scrollIntoView()
//       .click({ force: true });

//     // Step 4: Wait for contact popup and close it
//     cy.get('p#closebtn').click({ force: true });

//     // Step 5: Click on Testimonial
//     cy.contains('a', 'Testimonial').scrollIntoView().click({ force: true });

//     // Step 6: Click on first product video
//     cy.get("img[alt='Pharmaceutical Distributor In India']")
//       .scrollIntoView()
//       .click({ force: true });

//     // Step 7: Close video lightbox
//     cy.get('#close_vid').scrollIntoView().click({ force: true });

//     // Final check: lightbox is closed
//     cy.get('body').should('not.have.class', 'mfp-open');
//   });
// });

Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('Cannot set properties of undefined') ||
    err.message.includes('imgset_zoom is not defined') ||
    err.message.includes('getindex is not defined') ||
    // NEW: Ignore the syntax error caused by broken script loading
    err.message.includes("Unexpected token '<'")
  ) {
    // ignore this site bug so Cypress continues the test
    // eslint-disable-next-line no-console
    console.warn('Ignored app error:', err.message);
    return false;
  }
  // other unexpected errors will still fail the test
  return true;
});

describe('SigmaSoftgel Site Navigation Flow', () => {
  it('should navigate: About Us -> Contact popup -> close -> Testimonial -> open/close product video', () => {
    // Your existing test steps...
    cy.visit('https://www.sigmasoftgel.net/');

    cy.contains('a', 'About Us').scrollIntoView().click({ force: true });

    cy.get('a.ps-btn.ps-btn--warning.get-q-btn')
      .contains('Contact Us')
      .scrollIntoView()
      .click({ force: true });

    cy.get('p#closebtn').click({ force: true });

    cy.contains('a', 'Testimonial').scrollIntoView().click({ force: true });

    cy.get("img[alt='Pharmaceutical Distributor In India']")
      .scrollIntoView()
      .click({ force: true });

    cy.get('#close_vid').scrollIntoView().click({ force: true });

    cy.get('body').should('not.have.class', 'mfp-open');
  });
});
