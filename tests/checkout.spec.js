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
