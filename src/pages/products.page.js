/**
 * Products Page Object Model
 * Encapsulates all product-related interactions and selectors
 */

export class ProductsPage {
  /**
   * @param {Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;

    // Selectors
    this.productContainer = '.inventory_item';
    this.productName = '.inventory_item_name';
    this.productPrice = '.inventory_item_price';
    this.addToCartButton = 'button[id*="add-to-cart"]';
    this.removeButton = 'button[id*="remove"]';
    this.cartBadge = '.shopping_cart_badge';
    this.cartLink = '.shopping_cart_link';
    this.sortDropdown = '.product_sort_container';
  }

  /**
   * Check if products page is displayed
   * @returns {Promise<boolean>} True if products page is visible
   */
  async isProductsPageDisplayed() {
    return await this.page.locator(this.productContainer).first().isVisible();
  }

  /**
   * Get total number of products available
   * @returns {Promise<number>} Number of products
   */
  async getProductCount() {
    return await this.page.locator(this.productContainer).count();
  }

  /**
   * Get product name by index
   * @param {number} productIndex - Index of the product (0-based)
   * @returns {Promise<string>} Product name
   */
  async getProductName(productIndex) {
    const product = this.page.locator(this.productContainer).nth(productIndex);
    const name = product.locator(this.productName);
    return await name.textContent();
  }

  /**
   * Get product price by index
   * @param {number} productIndex - Index of the product (0-based)
   * @returns {Promise<string>} Product price
   */
  async getProductPrice(productIndex) {
    const product = this.page.locator(this.productContainer).nth(productIndex);
    const price = product.locator(this.productPrice);
    return await price.textContent();
  }

  /**
   * Add specific product to cart by index
   * @param {number} productIndex - Index of the product (0-based)
   */
  async addProductToCart(productIndex) {
    const product = this.page.locator(this.productContainer).nth(productIndex);
    const button = product.locator(this.addToCartButton);
    await button.waitFor({ state: 'visible', timeout: 10000 });
    await button.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Remove product from cart by index
   * @param {number} productIndex - Index of the product (0-based)
   */
  async removeProductFromCart(productIndex) {
    const product = this.page.locator(this.productContainer).nth(productIndex);
    const button = product.locator(this.removeButton);
    if (await button.isVisible()) {
      await button.click();
      await this.page.waitForLoadState('networkidle');
    }
  }

  /**
   * Get cart item count badge
   * @returns {Promise<number>} Number of items in cart
   */
  async getCartItemCount() {
    const badge = this.page.locator(this.cartBadge);
    if (await badge.isVisible()) {
      const text = await badge.textContent();
      return parseInt(text, 10);
    }
    return 0;
  }

  /**
   * Add random products to cart
   * @param {number[]} productIndices - Array of product indices to add
   * @returns {Promise<string[]>} Array of selected product names
   */
  async selectRandomProducts(productIndices) {
    const selectedProducts = [];

    for (const index of productIndices) {
      const productName = await this.getProductName(index);
      selectedProducts.push(productName);
      await this.addProductToCart(index);
    }

    return selectedProducts;
  }

  /**
   * Navigate to cart
   */
  async goToCart() {
    await this.page.click(this.cartLink);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get all product names from the page
   * @returns {Promise<string[]>} Array of all product names
   */
  async getAllProductNames() {
    const products = this.page.locator(this.productContainer);
    const count = await products.count();
    const names = [];

    for (let i = 0; i < count; i++) {
      const name = await this.getProductName(i);
      names.push(name);
    }

    return names;
  }
}
