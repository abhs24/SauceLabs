/**
 * Login Page Object Model
 * Encapsulates all login-related interactions and selectors
 */

export class LoginPage {
  /**
   * @param {Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;

    // Selectors
    this.usernameInput = '#user-name';
    this.passwordInput = '#password';
    this.loginButton = '#login-button';
    this.errorMessage = '[data-test="error"]';
  }

  /**
   * Navigate to login page
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Perform login with given credentials
   * @param {string} username - Username to login with
   * @param {string} password - Password to login with
   */
  async login(username, password) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    const errorElement = this.page.locator(this.errorMessage);
    if (await errorElement.isVisible()) {
      return await errorElement.textContent();
    }
    return '';
  }

  /**
   * Check if login page is displayed
   * @returns {Promise<boolean>} True if login page is visible
   */
  async isLoginPageDisplayed() {
    return await this.page.locator(this.loginButton).isVisible();
  }
}
