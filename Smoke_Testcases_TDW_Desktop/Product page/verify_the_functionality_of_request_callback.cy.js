/// <reference types="cypress" />

describe('Request Call Back Popup Flow', () => {
  before(() => {
    // Ignore uncaught exceptions from the site during the test
    Cypress.on('uncaught:exception', () => false);
  });

  it('should open Request Call Back popup, fill details and close it', () => {
    cy.visit('https://www.sigmasoftgel.net/pharmaceutical-capsules.html');

    // Click Request Callback CTA button inside span with class ml5
    cy.contains('span.ml5', 'Request Callback')
      .scrollIntoView()
      .click({ force: true });

    // Wait for popup container with id int_fd_err to appear and be visible
    cy.get('#int_fd_err', { timeout: 20000 }).should('be.visible');

    // Open country dropdown and select US inside the popup container
    cy.get('#int_fd_err').within(() => {
      cy.get('.selected-flag').click();

      cy.get('li.country_ctry.preferred')
        .contains('United States Of America')
        .should('be.visible')
        .click({ force: true });

      cy.get('#S_email', { timeout: 10000 })
        .should('be.visible')
        .type('john@example.com', { force: true })
        .should('have.value', 'john@example.com');
    });

    // Handle full name input globally to find and type
    cy.get('body').then(($body) => {
      const selectors = [
        'input#fullnamefs',
        'input[name="fullname"]',
        'input[id*="name"]',
        'input[placeholder*="Name"]',
        'input[type="text"]'  // broad fallback
      ];

      let found = false;

      for (const selector of selectors) {
        const el = $body.find(selector);
        if (el.length && Cypress.dom.isVisible(el)) {
          found = true;
          cy.get(selector, { timeout: 10000 })
            .should('be.visible')
            .clear({ force: true })
            .type('Naveen', { force: true })
            .should('have.value', 'Naveen');
          break;
        }
      }

      if (!found) {
        throw new Error('Full name input element not found with any of the selectors');
      }
    });

    // Mobile field's parent div may be hidden - so remove 'display:none' style before typing
    cy.get('#mobilefield_zoom_dataform').then($el => {
      if ($el.css('display') === 'none') {
        // Force show the container for testing
        $el.css('display', 'block');
      }
    });

    // Fill mobile number field inside popup container after making it visible forcibly
    cy.get('#int_fd_err')
      .find('#S_mobile2', { timeout: 10000 })
      .should('exist')
      .clear({ force: true })
      .type('1333444555', { force: true })
      .should('have.value', '1333444555');

    // Close the popup by clicking close button
    cy.get('#closebtn', { timeout: 10000 }).click({ force: true });
  });
});
