describe('Fundix.pro FAQ Tests', () => {
  beforeEach(() => {
    cy.visit('https://www.fundix.pro/')
    // Scroll to FAQ block
    cy.get('#faq').scrollIntoView()
  })

  // Tests for FAQ block display
  it('FAQ-00-DisplayBlock: Display of FAQ block', () => {
    // Check header
    cy.get('#faq h2').should('contain', 'Frequently asked questions')
    
    // Check visible questions
    cy.contains('#faq button', 'How do I get started?').should('be.visible')
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').should('be.visible')
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').should('be.visible')
    cy.contains('#faq button', "What happens if I don't pass the internship?").should('be.visible')
    cy.contains('#faq button', 'Is trading available on weekends?').should('be.visible')
    
    // Check Show more button
    cy.contains('#faq button', 'Show more').should('be.visible')
  })

  it('FAQ-00-ShowMore-FirstClick: Check first click of Show more button', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Check visible questions after first click
    cy.contains('#faq button', 'How do I get started?').should('be.visible')
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').should('be.visible')
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').should('be.visible')
    cy.contains('#faq button', "What happens if I don't pass the internship?").should('be.visible')
    cy.contains('#faq button', 'Is trading available on weekends?').should('be.visible')
    cy.contains('#faq button', 'Is holding available on weekends?').should('be.visible')
    cy.contains('#faq button', 'When do I receive my payout?').should('be.visible')
    cy.contains('#faq button', 'What is the withdrawal process?').should('be.visible')
    cy.contains('#faq button', 'How is the maximum drawdown calculated?').should('be.visible')
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?').should('be.visible')
    
    // Check that Show more button is still visible
    cy.contains('#faq button', 'Show more').should('be.visible')
  })

  it('FAQ-00-ShowMore-SecondClick: Check second click of Show more button', () => {
    // Click on Show more button twice
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Check visible questions after second click
    cy.contains('#faq button', 'Do you have a scaling program?').should('be.visible')
    cy.contains('#faq button', 'Do I need to invest any money?').should('be.visible')
    cy.contains('#faq button', 'During what hours can I trade?').should('be.visible')
    
    // Check that Show more button is no longer visible
    cy.contains('#faq button', 'Show more').should('not.exist')
  })

  // Tests for expand and collapse questions
  it('FAQ-01-ExpandCollapse-01: How do I get started?', () => {
    // Check that question is collapsed
    cy.contains('#faq button', 'How do I get started?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'How do I get started?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'How do I get started?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'How do I get started?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'How do I get started?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-02: Are there any hidden rules or strategies?', () => {
    // Check that question is collapsed
    cy.contains('#faq button', 'Are there any hidden rules or strategies?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'Are there any hidden rules or strategies?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'Are there any hidden rules or strategies?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-03: I reached my profit target earlier - can I become funded right away?', () => {
    // Check that question is collapsed
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-04: What happens if I don\'t pass the internship?', () => {
    // Check that question is collapsed
    cy.contains('#faq button', "What happens if I don’t pass the internship?")
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', "What happens if I don’t pass the internship?").click()
    
    // Check that answer is visible
    cy.contains('#faq button', "What happens if I don’t pass the internship?")
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', "What happens if I don’t pass the internship?").click()
    
    // Check that answer is hidden
    cy.contains('#faq button', "What happens if I don’t pass the internship?")
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-05: Is trading available on weekends?', () => {
    // Check that question is collapsed
    cy.contains('#faq button', 'Is trading available on weekends?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'Is trading available on weekends?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'Is trading available on weekends?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'Is trading available on weekends?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'Is trading available on weekends?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-06: Is holding available on weekends?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Check that question is collapsed
    cy.contains('#faq button', 'Is holding available on weekends?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'Is holding available on weekends?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'Is holding available on weekends?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'Is holding available on weekends?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'Is holding available on weekends?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-07: When do I receive my payout?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Check that question is collapsed
    cy.contains('#faq button', 'When do I receive my payout?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'When do I receive my payout?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'When do I receive my payout?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'When do I receive my payout?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'When do I receive my payout?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-08: What is the withdrawal process?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Check that question is collapsed
    cy.contains('#faq button', 'What is the withdrawal process?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'What is the withdrawal process?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'What is the withdrawal process?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'What is the withdrawal process?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'What is the withdrawal process?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-09: How is the maximum drawdown calculated?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Check that question is collapsed
    cy.contains('#faq button', 'How is the maximum drawdown calculated?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'How is the maximum drawdown calculated?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'How is the maximum drawdown calculated?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'How is the maximum drawdown calculated?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'How is the maximum drawdown calculated?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-10: How is the weekly drawdown calculated during internship?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Check that question is collapsed
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-11: Do you have a scaling program?', () => {
    // Click on Show more button twice
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Check that question is collapsed
    cy.contains('#faq button', 'Do you have a scaling program?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'Do you have a scaling program?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'Do you have a scaling program?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'Do you have a scaling program?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'Do you have a scaling program?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-12: Do I need to invest any money?', () => {
    // Click on Show more button twice
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Check that question is collapsed
    cy.contains('#faq button', 'Do I need to invest any money?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'Do I need to invest any money?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'Do I need to invest any money?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'Do I need to invest any money?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'Do I need to invest any money?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-13: During what hours can I trade?', () => {
    // Click on Show more button twice
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Check that question is collapsed
    cy.contains('#faq button', 'During what hours can I trade?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Click on question to expand
    cy.contains('#faq button', 'During what hours can I trade?').click()
    
    // Check that answer is visible
    cy.contains('#faq button', 'During what hours can I trade?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Click on question to collapse
    cy.contains('#faq button', 'During what hours can I trade?').click()
    
    // Check that answer is hidden
    cy.contains('#faq button', 'During what hours can I trade?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  // Tests for content verification
  it('FAQ-02-ContentVerification-01: How do I get started?', () => {
    // Click on question to expand
    cy.contains('#faq button', 'How do I get started?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'How do I get started?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Getting started is easy. Just follow 3 simple steps:')
      .and('contain', 'Download the app from the Play Store and sign up')
      .and('contain', 'Verify your account')
      .and('contain', 'Start your internship straight from the app')
      .and('contain', 'Please note, that at the moment we only provide our services to individuals')
  })

  it('FAQ-02-ContentVerification-02: Are there any hidden rules or strategies?', () => {
    // Click on question to expand
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'Are there any hidden rules or strategies?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Not at all. We try to keep things as simple and transparent as possible')
      .and('contain', 'all rules are clearly stated in the length of one page')
      .and('contain', 'As for strategies, you can use whichever works best for you!')
  })

  it('FAQ-02-ContentVerification-03: I reached my profit target earlier - can I become funded right away?', () => {
    // Click on question to expand
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'No. You must complete the full 4-week internship')
      .and('contain', 'each week must show a positive Weekly PnL of $250 or more')
      .and('contain', 'We value consistency')
  })

  it('FAQ-02-ContentVerification-04: What happens if I don\'t pass the internship?', () => {
    // Click on question to expand
    cy.contains('#faq button', "What happens if I don’t pass the internship?").click()
    
    // Check content of answer
    cy.contains('#faq button', "What happens if I don’t pass the internship?")
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'If you don’t pass the internship on your first try, don’t worry: all you have to do is try again! There’s no limit on how many times you can try, and practice makes perfect!')
  })

  it('FAQ-02-ContentVerification-05: Is trading available on weekends?', () => {
    // Click on question to expand
    cy.contains('#faq button', 'Is trading available on weekends?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'Is trading available on weekends?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Trading on weekends is not possible')
      .and('contain', 'as the markets are closed during that time')
  })

  it('FAQ-02-ContentVerification-06: Is holding available on weekends?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Click on question to expand
    cy.contains('#faq button', 'Is holding available on weekends?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'Is holding available on weekends?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Yes, but only funded users are allowed to hold their positions during the weekends')
      .and('contain', 'It is not allowed for Internship users')
      .and('contain', 'open positions of internship users are automatically closed on Friday')
  })

  it('FAQ-02-ContentVerification-07: When do I receive my payout?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Click on question to expand
    cy.contains('#faq button', 'When do I receive my payout?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'When do I receive my payout?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Payouts are made during the weekend')
      .and('contain', 'provided your trading week results in a positive PnL')
  })

  it('FAQ-02-ContentVerification-08: What is the withdrawal process?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Click on question to expand
    cy.contains('#faq button', 'What is the withdrawal process?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'What is the withdrawal process?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'If you have a balance in your Fundix wallet')
      .and('contain', 'you can request a withdrawal at any time')
      .and('contain', 'The minimum withdrawal amount is $1')
      .and('contain', 'All withdrawals are made with crypto')
  })

  it('FAQ-02-ContentVerification-09: How is the maximum drawdown calculated?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Click on question to expand
    cy.contains('#faq button', 'How is the maximum drawdown calculated?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'How is the maximum drawdown calculated?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Maximum Drawdown is defined as 1% of the initial equity')
      .and('contain', 'It remains fixed for each cycle')
      .and('contain', 'regardless of current account balance')
  })

  it('FAQ-02-ContentVerification-10: How is the weekly drawdown calculated during internship?', () => {
    // Click on Show more button
    cy.contains('#faq button', 'Show more').click()
    
    // Click on question to expand
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'The Weekly Drawdown is defined as a fixed $1,000 loss')
      .and('contain', 'This limit resets every Monday')
  })

  it('FAQ-02-ContentVerification-11: Do you have a scaling program?', () => {
    // Click on Show more button twice
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Click on question to expand
    cy.contains('#faq button', 'Do you have a scaling program?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'Do you have a scaling program?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Yes, we do!')
      .and('contain', 'your capital will be automatically increased by $100,000')
  })

  it('FAQ-02-ContentVerification-12: Do I need to invest any money?', () => {
    // Click on Show more button twice
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Click on question to expand
    cy.contains('#faq button', 'Do I need to invest any money?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'Do I need to invest any money?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Not at all. No money is required from you')
      .and('contain', 'The only thing we ask you to invest, is your time and knowledge')
  })

  it('FAQ-02-ContentVerification-13: During what hours can I trade?', () => {
    // Click on Show more button twice
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Click on question to expand
    cy.contains('#faq button', 'During what hours can I trade?').click()
    
    // Check content of answer
    cy.contains('#faq button', 'During what hours can I trade?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'November - March')
      .and('contain', 'Forex markets open on Sunday')
      .and('contain', 'April - October')
  })
})