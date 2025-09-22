describe('Fundix.pro Header Tests', () => {
  beforeEach(() => {
    cy.visit('https://www.fundix.pro/')
  })

  it('HEADER-01: Header Elements Display', () => {
    cy.get('header').should('be.visible')
    cy.get('header img[alt="Logo"]').should('be.visible')
    cy.get('header').within(() => {
      cy.contains('Home').should('be.visible')
      cy.contains('How it works').should('be.visible')
      cy.contains('Why us').should('be.visible')
      cy.contains('FAQ').should('be.visible')
      cy.contains('Get funded').should('be.visible')
    })
  })

  it('HEADER-02: Logo Navigation', () => {
    // Scroll down the page
    cy.scrollTo('bottom')
    // Check that the page has scrolled down
    cy.window().its('scrollY').should('be.gt', 500);
    cy.wait(0)
    // Click on the logo
    cy.get('header img[alt="Logo"]').click()
    // Check that the page has scrolled to the top
    cy.window().its('scrollY').should('equal', 0)
  })

  it('HEADER-03: "Home" Menu Item Navigation', () => {
    // Scroll down the page
    cy.scrollTo('bottom')
    // Check that the page has scrolled down
    cy.window().its('scrollY').should('be.gt', 500);
    // Click on the Home menu item
    cy.get('header').contains('Home').click()
    // Check that the page has scrolled to the top
    cy.window().its('scrollY').should('equal', 0)
  })

  it('HEADER-04: "How it works" Menu Item Navigation', () => {
    // Click on the How it works menu item
    cy.get('header').contains('How it works').click()
    // Check that the page has scrolled down
    cy.window().its('scrollY').should('be.gt', 500);
    cy.wait(0)
    // Check that the page has scrolled to the correct section
    cy.get('#works').should('be.visible')
    cy.get('#works h2').should('contain', 'Prove. Trade. Earn.')
  })

  it('HEADER-05: "Why us" Menu Item Navigation', () => {
    // Click on the Why us menu item
    cy.get('header').contains('Why us').click()
    // Check that the page has scrolled down
    cy.window().its('scrollY').should('be.gt', 500);
    cy.wait(0)
    // Check that the page has scrolled to the correct section
    cy.get('#why').should('be.visible')
    cy.get('#why h2').should('contain', 'Why choose Fundix')
  })

  it('HEADER-06: "FAQ" Menu Item Navigation', () => {
    // Click on the FAQ menu item
    cy.get('header').contains('FAQ').click()
    // Check that the page has scrolled down
    cy.window().its('scrollY').should('be.gt', 500);
    cy.wait(0)
    // Check that the page has scrolled to the correct section
    cy.get('#faq').should('be.visible')
    cy.get('#faq h2').should('contain', 'Frequently asked questions')
  })

  it('HEADER-07: "Get funded" Button Check', () => {
    // Click on the Get funded button
    cy.get('header').contains('Get funded').click()
    // Check that the page has scrolled down
    cy.window().its('scrollY').should('be.gt', 500);
    cy.wait(0)
    // Check that the page has scrolled to the correct section
    cy.get('#apply-beta').should('be.visible')
    cy.get('#apply-beta p').should('contain', 'YOUR JOURNEY STARTS HERE')
  })

  it('HEADER-08: Sticky Header on Scroll Down', () => {
    // Scroll down the page
    cy.scrollTo(0, 500)
    // Check that the header remains visible
    cy.get('header').should('be.visible')
    // Check that the header has fixed positioning
    cy.get('header').should('have.css', 'position', 'fixed')
    cy.get('header').should('have.css', 'top', '0px')
  })
})