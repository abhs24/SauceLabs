import baseTest, { expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page.js';
import { ProductsPage } from '../src/pages/products.page.js';
import { CartPage } from '../src/pages/cart.page.js';
import { CheckoutPage } from '../src/pages/checkout.page.js';

const test = baseTest.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

export { test, expect };
