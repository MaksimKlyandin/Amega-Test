describe('Fundix.pro Body Content Tests', () => {
  beforeEach(() => {
    cy.visit('https://www.fundix.pro/')
  })

  it('BODY-01: Top Section. Content Check', () => {
    // Check main heading
    cy.get('section.bxZDuT h1').should('contain', 'Join our free internship and access trading capital')
    
    // Check subheading
    cy.get('section.bxZDuT p').should('contain', 'Unlock up to $10M in funding by demonstrating your trading talent')
  })

  it('BODY-01: Top Section. Google play button check', () => {
    // Check Google Play button
    cy.get('section.bxZDuT a[href*="play.google.com/store/apps/details"]')
      .should('have.attr', 'href', 'https://play.google.com/store/apps/details?id=com.amega.fundix')
      .should('have.attr', 'target', '_blank')
  })


  it('BODY-02: Top section. Benefits Cards Check', () => {
    // Check Free internship card
    cy.get('section.bxZDuT .sc-16349341-8').within(() => {
      cy.contains('Free').should('be.visible')
      cy.contains('internship').should('be.visible')
      cy.contains('You bring the skill, we cover the risk').should('be.visible')
    })
    
    // Check Transparency card
    cy.get('section.bxZDuT .sc-16349341-9').within(() => {
      cy.contains('Transparency is #1 priority').should('be.visible')
      cy.contains('No hidden commissions, no surprises').should('be.visible')
      cy.get('img[src*="/svg/image-b.svg"]').should('be.visible')
    })
    
    // Check Funded capital card
    cy.get('section.bxZDuT .sc-16349341-10').within(() => {
      cy.contains('Funded capital').should('be.visible')
      cy.contains('$').should('be.visible')
      cy.get('img[src*="/svg/arrow.svg"]').should('be.visible')
    })
    
    // Check Build your personal wealth card
    cy.get('section.bxZDuT .sc-16349341-11').within(() => {
      cy.contains('Build your personal wealth').should('be.visible')
      cy.contains('Stay profitable and get funded with up to').should('be.visible')
      cy.contains('$10 million').should('be.visible')
      cy.get('img[src*="/svg/image-d.svg"]').should('be.visible')
    })
  })

  it('BODY-03: Top section. Key Metrics Cards Check', () => {
    // Check all metrics cards
    cy.get('section.bxZDuT .sc-16349341-24').should('have.length', 4)
    
    // Check individual metrics
    cy.get('section.bxZDuT .sc-16349341-24').eq(0).within(() => {
      cy.contains('up to $10M').should('be.visible')
      cy.contains('Funded account').should('be.visible')
    })
    
    cy.get('section.bxZDuT .sc-16349341-24').eq(1).within(() => {
      cy.contains('24/7').should('be.visible')
      cy.contains('Instant withdrawals').should('be.visible')
    })
    
    cy.get('section.bxZDuT .sc-16349341-24').eq(2).within(() => {
      cy.contains('Zero').should('be.visible')
      cy.contains('Participation costs').should('be.visible')
    })
    
    cy.get('section.bxZDuT .sc-16349341-24').eq(3).within(() => {
      cy.contains('∞').should('be.visible')
      cy.contains('Internship attempts').should('be.visible')
    })
  })

  it('BODY-04: "Prove. Trade. Earn." Section Check', () => {
    // Check section heading
    cy.get('#works h2').should('contain', 'Prove. Trade. Earn.')
    
    // Check Step 1
    cy.get('#works .sc-7a490e8c-3').eq(0).within(() => {
      cy.contains('Step 1').should('be.visible')
      cy.contains('Pass free internship').should('be.visible')
      cy.contains('Show your skills, prove your potential, and qualify for funding.').should('be.visible')
      cy.get('img[src*="/svg/step/internship.svg"]').should('be.visible')
    })
    
    // Check Step 2
    cy.get('#works .sc-7a490e8c-3').eq(1).within(() => {
      cy.contains('Step 2').should('be.visible')
      cy.contains('Get funded').should('be.visible')
      cy.contains('Receive your funded account and start trading with our capital.').should('be.visible')
      cy.get('img[src*="/svg/step/funded.svg"]').should('be.visible')
    })
    
    // Check Step 3
    cy.get('#works .sc-7a490e8c-3').eq(2).within(() => {
      cy.contains('Step 3').should('be.visible')
      cy.contains('Earn as you trade').should('be.visible')
      cy.contains('Trade successfully and keep the profits you earn.').should('be.visible')
      cy.get('img[src*="/svg/step/trade.svg"]').should('be.visible')
    })
    
    // Check Get funded button
    cy.get('#works .sc-7a490e8c-5 a').should('contain', 'Get funded')
      .should('have.attr', 'href', '/')
    cy.get('#apply-beta p').should('contain', 'YOUR JOURNEY STARTS HERE')

  })

  it('BODY-05: Internship Conditions Check', () => {
    // Check section heading
    cy.contains('.LiOU:nth-of-type(1) h2', 'Internship conditions').should('be.visible')
    
    // Check Basics section
    cy.contains('h4', 'Basics').should('be.visible')
    cy.contains('Capital').should('be.visible').next().should('contain', '$100,000')
    cy.contains('Duration').should('be.visible').next().should('contain', '4 weeks')
    cy.contains('Attempts').should('be.visible').next().should('contain', 'Unlimited')
    cy.contains('Leverage').should('be.visible').next().should('contain', '1:1')
    
    // Check Performance section
    cy.contains('h4', 'Performance').should('be.visible')
    cy.contains('Profit target').should('be.visible').next().should('contain', '$1,000')
    cy.contains('Weekly profit target').should('be.visible').next().should('contain', '$250')
    cy.contains('Weekly drawdown limit').should('be.visible').next().should('contain', '-$1,000')
    
    // Check note about drawdown
    cy.contains('* Drawdown is based on your equity at the start of each trading week').should('be.visible')
    
    // Check Start for free button
    cy.contains('a', 'Start for free').should('be.visible')
      .should('have.attr', 'href', '/')
    cy.get('#apply-beta p').should('contain', 'YOUR JOURNEY STARTS HERE')
    
  })

  it('BODY-06: Funded Account Terms Check', () => {
    // Check section heading
    cy.contains('.LiOU:nth-of-type(2) h2', 'Funded account terms').should('be.visible')
    
    // Check Basics section
    cy.contains('Initial funded capital').should('be.visible').next().should('contain', '$100,000')
    cy.contains('Capital weekly increase').should('be.visible').next().should('contain', '+$100,000')
    cy.contains('Profit split').should('be.visible').next().should('contain', '20% of the profit')
    cy.contains('Leverage').should('be.visible').next().should('contain', '1:1')
    
    // Check Get funded button
    cy.contains('a', 'Get funded').should('be.visible')
      .should('have.attr', 'href', '/')
    cy.get('#apply-beta p').should('contain', 'YOUR JOURNEY STARTS HERE')
  })

  it('BODY-07: Why Choose Fundix Section Check', () => {
    // Scroll to the Why Choose Fundix section
    cy.get('#why').scrollIntoView()
    
    // Check section heading
    cy.get('#why h2').should('contain', 'Why choose Fundix')
    
    // Check comparison table headers
    cy.get('#why').within(() => {
      cy.contains('Fundix').should('be.visible')
      cy.contains('Others').should('be.visible')
      
      // Check some key comparison points
      cy.contains('Free internships').should('be.visible')
      cy.contains('Number of internships').should('be.visible')
      cy.contains('Cool-off period').should('be.visible')
      cy.contains('Capital').should('be.visible')
      cy.contains('Payouts').should('be.visible')
    })
  })

  it('BODY-08: Apply Beta Section Check', () => {
    // Scroll to the Apply Beta section
    cy.get('#apply-beta').scrollIntoView()
    
    // Check section heading and content
    cy.get('#apply-beta p').should('contain', 'YOUR JOURNEY STARTS HERE')
    cy.get('#apply-beta h2').should('contain', "Your skills, our capital. Let’s grow together.")
    
    // Check Google Play button
    cy.get('#apply-beta a[href*="play.google.com"]')
      .should('have.attr', 'href', 'https://play.google.com/store/apps/details?id=com.amega.fundix')
      .should('have.attr', 'target', '_blank')
  })


})