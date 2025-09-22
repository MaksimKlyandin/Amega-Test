describe('Fundix.pro FAQ Tests', () => {
  beforeEach(() => {
    cy.visit('https://www.fundix.pro/')
    // Прокрутка к блоку FAQ
    cy.get('#faq').scrollIntoView()
  })

  // Тесты на отображение блока FAQ
  it('FAQ-00-DisplayBlock: Отображение блока FAQ', () => {
    // Проверка заголовка
    cy.get('#faq h2').should('contain', 'Frequently asked questions')
    
    // Проверка видимых вопросов
    cy.contains('#faq button', 'How do I get started?').should('be.visible')
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').should('be.visible')
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').should('be.visible')
    cy.contains('#faq button', "What happens if I don’t pass the internship?").should('be.visible')
    cy.contains('#faq button', 'Is trading available on weekends?').should('be.visible')
    
    // Проверка кнопки Show more
    cy.contains('#faq button', 'Show more').should('be.visible')
  })

  it('FAQ-00-ShowMore-FirstClick: Проверка первого нажатия кнопки Show more', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка видимых вопросов после первого нажатия
    cy.contains('#faq button', 'How do I get started?').should('be.visible')
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').should('be.visible')
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').should('be.visible')
    cy.contains('#faq button', "What happens if I don’t pass the internship?").should('be.visible')
    cy.contains('#faq button', 'Is trading available on weekends?').should('be.visible')
    cy.contains('#faq button', 'Is holding available on weekends?').should('be.visible')
    cy.contains('#faq button', 'When do I receive my payout?').should('be.visible')
    cy.contains('#faq button', 'What is the withdrawal process?').should('be.visible')
    cy.contains('#faq button', 'How is the maximum drawdown calculated?').should('be.visible')
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?').should('be.visible')
    
    // Проверка, что кнопка Show more все еще видима
    cy.contains('#faq button', 'Show more').should('be.visible')
  })

  it('FAQ-00-ShowMore-SecondClick: Проверка второго нажатия кнопки Show more', () => {
    // Нажатие на кнопку Show more дважды
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка видимых вопросов после второго нажатия
    cy.contains('#faq button', 'Do you have a scaling program?').should('be.visible')
    cy.contains('#faq button', 'Do I need to invest any money?').should('be.visible')
    cy.contains('#faq button', 'During what hours can I trade?').should('be.visible')
    
    // Проверка, что кнопка Show more больше не видима
    cy.contains('#faq button', 'Show more').should('not.exist')
  })

  // Тесты на раскрытие/сворачивание вопросов
  it('FAQ-01-ExpandCollapse-01: How do I get started?', () => {
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'How do I get started?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'How do I get started?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'How do I get started?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'How do I get started?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'How do I get started?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-02: Are there any hidden rules or strategies?', () => {
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'Are there any hidden rules or strategies?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'Are there any hidden rules or strategies?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'Are there any hidden rules or strategies?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-03: I reached my profit target earlier - can I become funded right away?', () => {
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-04: What happens if I don\'t pass the internship?', () => {
    // Проверка, что вопрос свернут
    cy.contains('#faq button', "What happens if I don’t pass the internship?")
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', "What happens if I don’t pass the internship?").click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', "What happens if I don’t pass the internship?")
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', "What happens if I don’t pass the internship?").click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', "What happens if I don’t pass the internship?")
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-05: Is trading available on weekends?', () => {
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'Is trading available on weekends?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Is trading available on weekends?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'Is trading available on weekends?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'Is trading available on weekends?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'Is trading available on weekends?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-06: Is holding available on weekends?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'Is holding available on weekends?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Is holding available on weekends?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'Is holding available on weekends?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'Is holding available on weekends?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'Is holding available on weekends?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-07: When do I receive my payout?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'When do I receive my payout?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'When do I receive my payout?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'When do I receive my payout?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'When do I receive my payout?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'When do I receive my payout?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-08: What is the withdrawal process?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'What is the withdrawal process?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'What is the withdrawal process?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'What is the withdrawal process?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'What is the withdrawal process?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'What is the withdrawal process?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-09: How is the maximum drawdown calculated?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'How is the maximum drawdown calculated?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'How is the maximum drawdown calculated?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'How is the maximum drawdown calculated?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'How is the maximum drawdown calculated?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'How is the maximum drawdown calculated?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-10: How is the weekly drawdown calculated during internship?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-11: Do you have a scaling program?', () => {
    // Нажатие на кнопку Show more дважды
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'Do you have a scaling program?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Do you have a scaling program?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'Do you have a scaling program?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'Do you have a scaling program?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'Do you have a scaling program?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-12: Do I need to invest any money?', () => {
    // Нажатие на кнопку Show more дважды
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'Do I need to invest any money?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Do I need to invest any money?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'Do I need to invest any money?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'Do I need to invest any money?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'Do I need to invest any money?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  it('FAQ-01-ExpandCollapse-13: During what hours can I trade?', () => {
    // Нажатие на кнопку Show more дважды
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Проверка, что вопрос свернут
    cy.contains('#faq button', 'During what hours can I trade?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'During what hours can I trade?').click()
    
    // Проверка, что ответ виден
    cy.contains('#faq button', 'During what hours can I trade?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('be.visible')
    
    // Нажатие на вопрос для сворачивания
    cy.contains('#faq button', 'During what hours can I trade?').click()
    
    // Проверка, что ответ скрыт
    cy.contains('#faq button', 'During what hours can I trade?')
      .should('be.visible')
      .parent()
      .find('.sc-6c08b70-4')
      .should('not.be.visible')
  })

  // Тесты на проверку содержимого ответов
  it('FAQ-02-ContentVerification-01: How do I get started?', () => {
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'How do I get started?').click()
    
    // Проверка содержимого ответа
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
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Are there any hidden rules or strategies?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'Are there any hidden rules or strategies?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Not at all. We try to keep things as simple and transparent as possible')
      .and('contain', 'all rules are clearly stated in the length of one page')
      .and('contain', 'As for strategies, you can use whichever works best for you!')
  })

  it('FAQ-02-ContentVerification-03: I reached my profit target earlier - can I become funded right away?', () => {
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'I reached my profit target earlier - can I become funded right away?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'No. You must complete the full 4-week internship')
      .and('contain', 'each week must show a positive Weekly PnL of $250 or more')
      .and('contain', 'We value consistency')
  })

  it('FAQ-02-ContentVerification-04: What happens if I don\'t pass the internship?', () => {
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', "What happens if I don’t pass the internship?").click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', "What happens if I don’t pass the internship?")
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'If you don’t pass the internship on your first try, don’t worry: all you have to do is try again! There’s no limit on how many times you can try, and practice makes perfect!')
  })

  it('FAQ-02-ContentVerification-05: Is trading available on weekends?', () => {
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Is trading available on weekends?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'Is trading available on weekends?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Trading on weekends is not possible')
      .and('contain', 'as the markets are closed during that time')
  })

  it('FAQ-02-ContentVerification-06: Is holding available on weekends?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Is holding available on weekends?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'Is holding available on weekends?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Yes, but only funded users are allowed to hold their positions during the weekends')
      .and('contain', 'It is not allowed for Internship users')
      .and('contain', 'open positions of internship users are automatically closed on Friday')
  })

  it('FAQ-02-ContentVerification-07: When do I receive my payout?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'When do I receive my payout?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'When do I receive my payout?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Payouts are made during the weekend')
      .and('contain', 'provided your trading week results in a positive PnL')
  })

  it('FAQ-02-ContentVerification-08: What is the withdrawal process?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'What is the withdrawal process?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'What is the withdrawal process?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'If you have a balance in your Fundix wallet')
      .and('contain', 'you can request a withdrawal at any time')
      .and('contain', 'The minimum withdrawal amount is $1')
      .and('contain', 'All withdrawals are made with crypto')
  })

  it('FAQ-02-ContentVerification-09: How is the maximum drawdown calculated?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'How is the maximum drawdown calculated?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'How is the maximum drawdown calculated?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Maximum Drawdown is defined as 1% of the initial equity')
      .and('contain', 'It remains fixed for each cycle')
      .and('contain', 'regardless of current account balance')
  })

  it('FAQ-02-ContentVerification-10: How is the weekly drawdown calculated during internship?', () => {
    // Нажатие на кнопку Show more
    cy.contains('#faq button', 'Show more').click()
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'How is the weekly drawdown calculated during internship?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'The Weekly Drawdown is defined as a fixed $1,000 loss')
      .and('contain', 'This limit resets every Monday')
  })

  it('FAQ-02-ContentVerification-11: Do you have a scaling program?', () => {
    // Нажатие на кнопку Show more дважды
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Do you have a scaling program?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'Do you have a scaling program?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Yes, we do!')
      .and('contain', 'your capital will be automatically increased by $100,000')
  })

  it('FAQ-02-ContentVerification-12: Do I need to invest any money?', () => {
    // Нажатие на кнопку Show more дважды
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'Do I need to invest any money?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'Do I need to invest any money?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'Not at all. No money is required from you')
      .and('contain', 'The only thing we ask you to invest, is your time and knowledge')
  })

  it('FAQ-02-ContentVerification-13: During what hours can I trade?', () => {
    // Нажатие на кнопку Show more дважды
    cy.contains('#faq button', 'Show more').click()
    cy.contains('#faq button', 'Show more').click()
    
    // Нажатие на вопрос для раскрытия
    cy.contains('#faq button', 'During what hours can I trade?').click()
    
    // Проверка содержимого ответа
    cy.contains('#faq button', 'During what hours can I trade?')
      .parent()
      .find('.sc-6c08b70-4')
      .should('contain', 'November - March')
      .and('contain', 'Forex markets open on Sunday')
      .and('contain', 'April - October')
  })
})