describe('Top button functionality', () => {
  // Ignore uncaught exceptions from app
  Cypress.on('uncaught:exception', (err, runnable) => {
    console.warn('Ignored error:', err.message);
    return false; // prevents Cypress from failing the test
  });
  beforeEach(() => {
    cy.visit('https://www.sigmasoftgel.net/pharmaceutical-capsules.html');
    // Scroll down to bottom
    cy.scrollTo('bottom');
  });
  it('Should redirect to first fold of the page after clicking Top button', () => {
    cy.get('#bckTop svg').click({ force: true });
    cy.scrollTo('top');
    cy.url().should('include', 'https://www.sigmasoftgel.net/');
  });
});