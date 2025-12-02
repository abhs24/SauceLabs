/**
 * Checkout Page Object Model
 * Encapsulates all checkout-related interactions and selectors
 */

export class CheckoutPage {
  /**
   * @param {Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;

    // Step 1: Your Information Selectors
    this.firstNameInput = '#first-name';
    this.lastNameInput = '#last-name';
    this.postalCodeInput = '#postal-code';
    this.continueButton = '#continue';
    this.cancelButton = '#cancel';

    // Step 2: Checkout Overview Selectors
    this.cartItem = '.cart_item';
    this.itemSubtotal = '.summary_subtotal_label';
    this.itemTax = '.summary_tax_label';
    this.itemTotal = '.summary_total_label';
    this.finishButton = '#finish';

    // Confirmation Page Selectors
    this.confirmationTitle = '[data-test="complete-header"]';
    this.confirmationMessage = '[data-test="complete-text"]';
    this.backHomeButton = '#back-to-products';
  }

  /**
   * Check if checkout information page is displayed
   * @returns {Promise<boolean>} True if page is visible
   */
  async isCheckoutInformationPageDisplayed() {
    return await this.page.locator(this.firstNameInput).isVisible();
  }

  /**
   * Fill checkout information
   * @param {string} firstName - First name
   * @param {string} lastName - Last name
   * @param {string} postalCode - Postal code
   */
  async fillCheckoutInformation(firstName, lastName, postalCode) {
    await this.page.fill(this.firstNameInput, firstName);
    await this.page.fill(this.lastNameInput, lastName);
    await this.page.fill(this.postalCodeInput, postalCode);
  }

  /**
   * Continue to checkout overview
   */
  async continueCheckout() {
    await this.page.click(this.continueButton);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if checkout overview page is displayed
   * @returns {Promise<boolean>} True if overview page is visible
   */
  async isCheckoutOverviewPageDisplayed() {
    return await this.page.locator(this.finishButton).isVisible();
  }

  /**
   * Get subtotal from overview page
   * @returns {Promise<number>} Subtotal amount
   */
  async getSubtotal() {
    const text = await this.page.locator(this.itemSubtotal).textContent();
    const amount = text.match(/[\d.]+/)[0];
    return parseFloat(amount);
  }

  /**
   * Get tax from overview page
   * @returns {Promise<number>} Tax amount
   */
  async getTax() {
    const text = await this.page.locator(this.itemTax).textContent();
    const amount = text.match(/[\d.]+/)[0];
    return parseFloat(amount);
  }

  /**
   * Get total from overview page
   * @returns {Promise<number>} Total amount
   */
  async getTotal() {
    const text = await this.page.locator(this.itemTotal).textContent();
    const amount = text.match(/[\d.]+/)[0];
    return parseFloat(amount);
  }

  /**
   * Get items in checkout overview
   * @returns {Promise<string[]>} Array of item names
   */
  async getCheckoutItems() {
    const items = this.page.locator(this.cartItem);
    const count = await items.count();
    const names = [];

    for (let i = 0; i < count; i++) {
      const item = items.nth(i);
      const name = await item
        .locator('.inventory_item_name')
        .textContent();
      names.push(name.trim());
    }

    return names;
  }

  /**
   * Complete checkout by finishing
   */
  async completeCheckout() {
    await this.page.click(this.finishButton);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if order confirmation page is displayed
   * @returns {Promise<boolean>} True if confirmation page is visible
   */
  async isOrderConfirmationPageDisplayed() {
    return await this.page.locator(this.confirmationTitle).isVisible();
  }

  /**
   * Get confirmation message
   * @returns {Promise<string>} Confirmation message text
   */
  async getConfirmationMessage() {
    return await this.page.locator(this.confirmationMessage).textContent();
  }

  /**
   * Get confirmation title
   * @returns {Promise<string>} Confirmation title text
   */
  async getConfirmationTitle() {
    return await this.page.locator(this.confirmationTitle).textContent();
  }

  /**
   * Go back to products
   */
  async backToProducts() {
    await this.page.click(this.backHomeButton);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Cancel checkout
   */
  async cancelCheckout() {
    await this.page.click(this.cancelButton);
    await this.page.waitForLoadState('networkidle');
  }
}
