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
    cy.get("a:contains('View More Reviews')")
  .scrollIntoView()
  .click();
    // Optional: Assert redirection or popup opens
    cy.url().then((url) => {
      cy.log('Redirected to:', url);
  
    cy.get("select[id='sortValue']").select('Oldest First');
  });
  });
});

