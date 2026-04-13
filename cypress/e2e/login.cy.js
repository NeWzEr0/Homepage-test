/**
 * Skenario Pengujian E2E Login
 *
 * - Pengguna mengisi email dan password valid.
 * - Pengguna berhasil login dan diarahkan ke halaman utama.
 * - Nama pengguna tampil pada tombol logout.
 */

describe('Login flow', () => {
  beforeEach(() => {
    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/users', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: { users: [] },
      },
    }).as('getUsers');

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/threads', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: { threads: [] },
      },
    }).as('getThreads');

    cy.intercept('POST', 'https://forum-api.dicoding.dev/v1/login', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: { token: 'token-e2e' },
      },
    }).as('login');

    cy.intercept('GET', 'https://forum-api.dicoding.dev/v1/users/me', {
      statusCode: 200,
      body: {
        status: 'success',
        message: 'ok',
        data: {
          user: {
            id: 'user-e2e',
            name: 'E2E User',
            email: 'e2e@mail.com',
            avatar: 'https://avatar-e2e',
          },
        },
      },
    }).as('me');
  });

  it('should login successfully', () => {
    cy.visit('/login');

    cy.get('input#email').type('e2e@mail.com');
    cy.get('input#password').type('secret12');
    cy.contains('button', 'Masuk').click();

    cy.wait('@login');
    cy.wait('@me');

    cy.url().should('eq', `${Cypress.config().baseUrl}/`);
    cy.contains('button', 'Logout').should('be.visible');
    cy.contains('button', 'E2E User').should('be.visible');
  });
});
