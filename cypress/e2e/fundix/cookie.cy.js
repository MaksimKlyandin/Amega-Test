describe('Fundix.pro Cookie Tests', () => {
  beforeEach(() => {
    cy.visit('https://www.fundix.pro/');
  });

  // Вспомогательная функция — получает куки-баннер и сохраняет в алиас
  const getCookieBanner = () => {
    return cy
      .get('#__next .bwPEqT', { timeout: 15000 })
      .as('cookieBanner');
  };

  it('COOKIE-01: Cookie Consent Banner Display', () => {
    getCookieBanner().should('be.visible');

    cy.get('@cookieBanner').within(() => {
      // Проверяем заголовок
      cy.contains('h5', 'Cookies acceptance').should('be.visible');

      // Проверяем начало описания (не всю строку!)
      cy.contains('p', 'We use cookies to make your experience')
        .should('be.visible');

      // Проверяем ссылку на политику
      cy.contains('a', 'cookie policy')
        .should('have.attr', 'href', '/uploads/Cookies-Policy.pdf')
        .should('have.attr', 'target', '_blank')

      // Проверяем кнопки — уточнены селекторы
      cy.contains('a', 'Allow cookies').should('be.visible');
      cy.contains('a', 'Deny all').should('be.visible');
    });
  });

  it('COOKIE-02: Cookie window closes after button "Deny all"', () => {
    getCookieBanner();
    cy.get('@cookieBanner').contains('a', 'Deny all').click();

    // Проверяем, что кука НЕ установлена
    cy.getCookie('cookieInfo___UUID_SHORT__').should('not.exist');

    // Проверяем, что баннер исчез
    cy.get('@cookieBanner').should('not.exist');
  });

  it('COOKIE-03: Cookie window closes after button "Allow cookies"', () => {
    getCookieBanner();
    cy.get('@cookieBanner').contains('a', 'Allow cookies').click();

    // Проверяем, что кука установлена со значением 'true'
    cy.getCookie('cookieInfo___UUID_SHORT__')
      .should('exist')
      .and('have.property', 'value', 'true');

    // Проверяем, что баннер исчез
    cy.get('@cookieBanner').should('not.exist');
  });

  it('COOKIE-04: Ссылка на политику cookies корректна', () => {
    getCookieBanner();
    cy.get('@cookieBanner').contains('a', 'cookie policy')
      .should('have.attr', 'href', '/uploads/Cookies-Policy.pdf')
      .should('have.attr', 'target', '_blank')
  });
});