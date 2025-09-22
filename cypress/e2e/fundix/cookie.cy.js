describe('Fundix.pro Cookie Tests', () => {
  beforeEach(() => {
    cy.visit('https://www.fundix.pro/');
  });

  // Helper function — gets the cookie banner and saves it as an alias
  const getCookieBanner = () => {
    return cy
      .get('#__next .bwPEqT', { timeout: 15000 })
      .as('cookieBanner');
  };

  it('COOKIE-01: Cookie Consent Banner Display', () => {
    getCookieBanner().should('be.visible');

    cy.get('@cookieBanner').within(() => {
      // Check the header
      cy.contains('h5', 'Cookies acceptance').should('be.visible');

      // Check the beginning of the description (not the whole line!)
      cy.contains('p', 'We use cookies to make your experience')
        .should('be.visible');

      // Check the policy link
      cy.contains('a', 'cookie policy')
        .should('have.attr', 'href', '/uploads/Cookies-Policy.pdf')
        .should('have.attr', 'target', '_blank')

      // Check buttons — specified selectors
      cy.contains('a', 'Allow cookies').should('be.visible');
      cy.contains('a', 'Deny all').should('be.visible');
    });
  });

  it('COOKIE-02: Cookie window closes after button "Deny all"', () => {
    getCookieBanner();
    cy.get('@cookieBanner').contains('a', 'Deny all').click();

    // Check that cookie is NOT set
    cy.getCookie('cookieInfo___UUID_SHORT__').should('not.exist');

    // Check that banner disappeared
    cy.get('@cookieBanner').should('not.exist');
  });

  it('COOKIE-03: Cookie window closes after button "Allow cookies"', () => {
    getCookieBanner();
    cy.get('@cookieBanner').contains('a', 'Allow cookies').click();

    // Check that cookie is set with value 'true'
    cy.getCookie('cookieInfo___UUID_SHORT__')
      .should('exist')
      .and('have.property', 'value', 'true');

    // Check that banner disappeared
    cy.get('@cookieBanner').should('not.exist');
  });

  it('COOKIE-04: Cookie policy link is correct', () => {
    getCookieBanner();
    cy.get('@cookieBanner').contains('a', 'cookie policy')
      .should('have.attr', 'href', '/uploads/Cookies-Policy.pdf')
      .should('have.attr', 'target', '_blank')
  });
});