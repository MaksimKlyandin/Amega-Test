describe('Fundix.pro Footer Tests', () => {
  beforeEach(() => {
    cy.visit('https://www.fundix.pro/')
    // Scroll to the footer before each test
    cy.scrollTo('bottom')
  })

  it('FOOTER-01: Footer Elements Display', () => {
    cy.get('footer').should('be.visible')
    cy.get('footer img[alt="Logo"]').should('be.visible')
    cy.get('footer').within(() => {
      cy.contains('Home').should('be.visible')
      cy.contains('How it works').should('be.visible')
      cy.contains('Why us').should('be.visible')
      cy.contains('FAQ').should('be.visible')
      cy.contains('Legal documents').should('be.visible')
      cy.get('img[alt="Google play"]').should('be.visible')
    })
  })

  it('FOOTER-02: Logo Navigation', () => {
    // Click on the logo in the footer
    cy.get('footer img[alt="Logo"]').click()
    // Check that the page has scrolled to the top
    cy.window().its('scrollY').should('equal', 0)
  })

  it('FOOTER-03: "Home" Menu Item Navigation', () => {
    // Click on the Home menu item in the footer
    cy.get('footer').contains('Home').click()
    // Check that the page has scrolled to the top
    cy.window().its('scrollY').should('equal', 0)
  })

  it('FOOTER-04: "How it works" Menu Item Navigation', () => {
    // Click on the How it works menu item in the footer
    cy.get('footer').contains('How it works').click()
    // Check that the page has scrolled to the correct section
    cy.get('#works').should('be.visible')
    cy.get('#works h2').should('contain', 'Prove. Trade. Earn.')
  })

  it('FOOTER-05: "Why us" Menu Item Navigation', () => {
    // Click on the Why us menu item in the footer
    cy.get('footer').contains('Why us').click()
    // Check that the page has scrolled to the correct section
    cy.get('#why').should('be.visible')
    cy.get('#why h2').should('contain', 'Why choose Fundix')
  })

  it('FOOTER-06: "FAQ" Menu Item Navigation', () => {
    // Click on the FAQ menu item in the footer
    cy.get('footer').contains('FAQ').click()
    // Check that the page has scrolled to the correct section
    cy.get('#faq').should('be.visible')
    cy.get('#faq h2').should('contain', 'Frequently asked questions')
  })

  it('FOOTER-07: "Legal documents" Menu Item Navigation', () => {
    // Click on the Legal documents menu item in the footer
    cy.get('footer').contains('Legal documents').click()
    // Check that the page has navigated to the legal-documents page
    cy.url().should('include', '/legal-documents')
  })

  it('FOOTER-08: "Get it on Google play" Button Navigation', () => {
    // Check the Google play buttons link in the footer
    cy.get('footer a[href*="play.google.com"]').should('have.attr', 'href')
      .and('include', 'play.google.com/store/apps/details?id=com.amega.fundix')
    
    // Check that the link opens in a new tab
    cy.get('footer a[href*="play.google.com"]').should('have.attr', 'target', '_blank')
  })

  it('FOOTER-09: Legal Information and Copyright Text Display', () => {
    // Check for legal information
    cy.get('footer').should('contain', 'Fundix is a brand owned and operated by Amega Capital Ltd.')
    cy.get('footer').should('contain', 'Amega Capital Ltd is a company incorporated under the registered number 2023-00075')
    cy.get('footer').should('contain', 'Our services are unavailable to American residents and/or citizens')
    
    // Check for copyright
    cy.get('footer').should('contain', '©2024 All Rights Reserved')
  })
})