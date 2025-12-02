<<<<<<< HEAD
const { test, expect } = require('@playwright/test');

const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';
const FIRST_NAME = 'John';
const LAST_NAME = 'Doe';
const POSTAL_CODE = '12345';

// Helper to select 3 random items
async function selectRandomItems(page, count = 3) {
  const items = await page.$$('.inventory_item');
  const selected = items.sort(() => 0.5 - Math.random()).slice(0, count);
  for (const item of selected) {
    const button = await item.$('button');
    await button.click();
  }
}

test('Sauce Demo: Complete checkout with 3 random items', async ({ page }) => {
  await page.goto('/');
  await page.fill('#user-name', USERNAME);
  await page.fill('#password', PASSWORD);
  await page.click('#login-button');

  // Select 3 random items
  await selectRandomItems(page, 3);

  // Go to cart and verify items
  await page.click('.shopping_cart_link');
  const cartItems = await page.$$('.cart_item');
  expect(cartItems.length).toBe(3);

  // Checkout flow
  await page.click('[data-test="checkout"]');
  await page.fill('[data-test="firstName"]', FIRST_NAME);
  await page.fill('[data-test="lastName"]', LAST_NAME);
  await page.fill('[data-test="postalCode"]', POSTAL_CODE);
  await page.click('[data-test="continue"]');
  await page.click('[data-test="finish"]');

  // Assert order confirmation
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
});
=======
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page.js';
import { ProductsPage } from '../src/pages/products.page.js';
import { CartPage } from '../src/pages/cart.page.js';
import { CheckoutPage } from '../src/pages/checkout.page.js';
import { TEST_DATA, getRandomProductIndices } from '../src/utils/test-data.js';

test.describe('Sauce Labs E-Commerce Checkout Flow', () => {
  let loginPage;
  let productsPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Navigate to the application
    await loginPage.goto();
  });

  test('Complete checkout flow', async () => {
    await test.step('Navigate to login page', async () => {
      expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
    });

    await test.step('Login with valid credentials', async () => {
      const { username, password } = TEST_DATA.USER.STANDARD_USER;
      await loginPage.login(username, password);
    });

    await test.step('Verify products page is displayed', async () => {
      expect(await productsPage.isProductsPageDisplayed()).toBeTruthy();
    });

    await test.step('Get available products count', async () => {
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });

    let selectedProductNames;
    await test.step('Select 3 random items from products', async () => {
      const productCount = await productsPage.getProductCount();
      const randomIndices = getRandomProductIndices(
        TEST_DATA.ITEMS_TO_SELECT,
        productCount
      );

      selectedProductNames = await productsPage.selectRandomProducts(
        randomIndices
      );

      // Verify correct number of products selected
      expect(selectedProductNames.length).toBe(TEST_DATA.ITEMS_TO_SELECT);
      console.log(`Selected: ${selectedProductNames.join(', ')}`);
    });

    await test.step('Verify items in cart badge', async () => {
      const cartCount = await productsPage.getCartItemCount();
      expect(cartCount).toBe(TEST_DATA.ITEMS_TO_SELECT);
    });

    await test.step('Navigate to shopping cart', async () => {
      await productsPage.goToCart();
    });

    await test.step('Verify items in cart', async () => {
      const cartItemCount = await cartPage.getCartItems();
      expect(cartItemCount).toBe(TEST_DATA.ITEMS_TO_SELECT);

      const cartItemNames = await cartPage.getCartItemNames();
      expect(cartItemNames.length).toBe(TEST_DATA.ITEMS_TO_SELECT);
    });

    await test.step('Verify cart items match selected products', async () => {
      const cartItemNames = await cartPage.getCartItemNames();

      for (const selectedName of selectedProductNames) {
        const found = cartItemNames.some((cartName) =>
          cartName.toLowerCase().includes(selectedName.toLowerCase())
        );
        expect(found).toBeTruthy();
      }
    });

    await test.step('Proceed to checkout', async () => {
      await cartPage.proceedToCheckout();
    });

    await test.step('Verify checkout information page is displayed', async () => {
      expect(
        await checkoutPage.isCheckoutInformationPageDisplayed()
      ).toBeTruthy();
    });

    await test.step('Fill checkout information', async () => {
      const { FIRST_NAME, LAST_NAME, POSTAL_CODE } = TEST_DATA.CHECKOUT;
      await checkoutPage.fillCheckoutInformation(
        FIRST_NAME,
        LAST_NAME,
        POSTAL_CODE
      );
    });

    await test.step('Continue to checkout overview', async () => {
      await checkoutPage.continueCheckout();
    });

    await test.step('Verify checkout overview page is displayed', async () => {
      expect(
        await checkoutPage.isCheckoutOverviewPageDisplayed()
      ).toBeTruthy();
    });

    await test.step('Verify items in checkout overview', async () => {
      const checkoutItems = await checkoutPage.getCheckoutItems();
      expect(checkoutItems.length).toBe(TEST_DATA.ITEMS_TO_SELECT);
    });

    await test.step('Complete checkout', async () => {
      await checkoutPage.completeCheckout();
    });
  });
});





>>>>>>> 230b386 (Sauce Demo Test Suit)
