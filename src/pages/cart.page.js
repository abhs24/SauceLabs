/**
 * Cart Page Object Model
 * Encapsulates all cart-related interactions and selectors
 */

export class CartPage {
  /**
   * @param {Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;

    // Selectors
    this.cartItem = '.cart_item';
    this.cartItemName = '.inventory_item_name';
    this.cartItemPrice = '.inventory_item_price';
    this.cartItemQuantity = '.cart_quantity';
    this.removeButton = 'button[id*="remove"]';
    this.continueShoppingButton = '#continue-shopping';
    this.checkoutButton = '#checkout';
    this.cartBadge = '[data-test="shopping-cart-badge"]';
  }

  /**
   * Check if cart page is displayed
   * @returns {Promise<boolean>} True if cart page is visible
   */
  async isCartPageDisplayed() {
    return await this.page.locator(this.checkoutButton).isVisible();
  }

  /**
   * Get number of items in cart
   * @returns {Promise<number>} Number of cart items
   */
  async getCartItems() {
    return await this.page.locator(this.cartItem).count();
  }

  /**
   * Get all cart item names
   * @returns {Promise<string[]>} Array of item names in cart
   */
  async getCartItemNames() {
    const items = this.page.locator(this.cartItem);
    const count = await items.count();
    const names = [];

    for (let i = 0; i < count; i++) {
      const item = items.nth(i);
      const nameElement = item.locator(this.cartItemName);
      if (await nameElement.isVisible()) {
        const name = await nameElement.textContent();
        names.push(name.trim());
      }
    }

    return names;
  }

  /**
   * Get total price of items in cart
   * @returns {Promise<number>} Total price
   */
  async getCartTotal() {
    let total = 0;
    const items = this.page.locator(this.cartItem);
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const item = items.nth(i);
      const priceText = await item.locator(this.cartItemPrice).textContent();
      const price = parseFloat(priceText.replace('$', ''));
      total += price;
    }

    return total;
  }

  /**
   * Remove item from cart by name
   * @param {string} itemName - Name of the item to remove
   */
  async removeItemByName(itemName) {
    const items = this.page.locator(this.cartItem);
    const count = await items.count();

    for (let i = 0; i < count; i++) {
      const item = items.nth(i);
      const name = await item.locator(this.cartItemName).textContent();

      if (name.trim() === itemName) {
        const removeBtn = item.locator('button[id*="remove"]');
        await removeBtn.click();
        await this.page.waitForLoadState('networkidle');
        return;
      }
    }

    throw new Error(`Item "${itemName}" not found in cart`);
  }

  /**
   * Continue shopping
   */
  async continueShopping() {
    await this.page.click(this.continueShoppingButton);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Proceed to checkout
   */
  async proceedToCheckout() {
    await this.page.click(this.checkoutButton);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Verify cart has expected items
   * @param {number} expectedCount - Expected number of items
   */
  async verifyCartItemCount(expectedCount) {
    const count = await this.getCartItems();
    if (count !== expectedCount) {
      throw new Error(
        `Expected ${expectedCount} items in cart, but found ${count}`
      );
    }
  }

  /**
   * Verify all expected items are in cart
   * @param {string[]} expectedItems - Array of expected item names
   */
  async verifyCartItems(expectedItems) {
    const cartItems = await this.getCartItemNames();

    for (const expectedItem of expectedItems) {
      const found = cartItems.some((item) =>
        item.toLowerCase().includes(expectedItem.toLowerCase())
      );

      if (!found) {
        throw new Error(`Expected item "${expectedItem}" not found in cart`);
      }
    }
  }
}
