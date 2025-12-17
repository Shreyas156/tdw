describe('SigmaSoftgel - Rating & Reviews', () => {
   before(() => {
    Cypress.on('uncaught:exception', () => false); // ignore site errors
  });
  it('Should scroll to rating & reviews section and click View more reviews  CTA', () => {
    // Step 1: Land on page
    cy.visit('https://www.sigmasoftgel.net/products-and-services.html');
    // Step 2: Scroll to rating & reviews section
    cy.contains('Ratings & Reviews')
      .scrollIntoView()
      .should('be.visible');
    // Step 3: Click on "View More Reviews" using XPath
    cy.contains("a[href='testimonial.html'] span", "View All")
  .scrollIntoView()
  .should('be.visible')
  .click();
    // Optional: Assert redirection or popup opens
    cy.url().then((url) => {
      cy.log('Redirected to:', url);
    });
  });
});
