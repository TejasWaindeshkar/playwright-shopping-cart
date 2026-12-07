const { baseUrl } = require('../utils/shopping-test-data');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.signInHeading = page.getByRole('heading', { name: 'Sign In' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
    this.homeHeading = page.getByRole('heading', { name: /Welcome back/ });
    this.loginError = page.getByText('Oops! The credentials are incorrect.', { exact: true });
    this.displayedCredentials = page.locator('strong');
  }

  async openFreshSession() {
    await this.page.goto(baseUrl);
  }

  async signInWithDisplayedDemoCredentials() {
    const [username, password] = await this.displayedCredentials.allTextContents();
    if (!username || !password) {
      throw new Error('Demo credentials were not displayed on the sign-in page.');
    }
    await this.usernameInput.fill(username.trim());
    await this.passwordInput.fill(password.trim());
    await this.signInButton.click();
  }

  async submitInvalidCredentials() {
    await this.usernameInput.fill('invalid-user');
    await this.passwordInput.fill('invalid-password');
    await this.signInButton.click();
  }

  async attemptDirectShoppingNavigation() {
    await this.page.goto(new URL('shopping', baseUrl).toString());
  }
}

module.exports = { LoginPage };
