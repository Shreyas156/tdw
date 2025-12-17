Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false prevents Cypress from failing the test
  return false;
});

describe('SigmaSoftgel Enquiry Form Flow', () => {
  it('should submit enquiry form and navigate to home', () => {
    // Step 1: Visit enquiry URL
    cy.visit('https://www.sigmasoftgel.net/enquiry.html')

    // Step 2: (Optional) Click on Contact Us if necessary for test flow
    // cy.contains('a', 'Contact Us').click()

    // Step 3: Enter details, forcing action if field is hidden
    cy.get('#S_mobile_enq')
      .clear({ force: true })
      .type('0000000000', { force: true }) // Mobile

    cy.get('#Description_field')
      .clear()
      .type('This is a test requirement') // Requirement

    cy.get('#fullname_enq')
      .clear()
      .type('Naveen') // Name

    // Step 4: Click the Submit button
    cy.get('button.ps-btn.ps-btn--warning')
      .should('be.visible')
      .click()

    // Step 5: Click on Home in footer
    cy.get('footer')
      .find('a')
      .contains('Home')
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true })

    // Step 6: Verify that URL is the homepage
    cy.url().should('eq', 'https://www.sigmasoftgel.net/')
  })
})
