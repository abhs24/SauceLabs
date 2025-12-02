/**
 * Assertion Helper Utilities
 * Provides custom assertion methods for common test scenarios
 */

/**
 * Assert that an element is visible and enabled
 * @param {Page} page - Playwright page object
 * @param {string} selector - Element selector
 * @param {string} message - Optional assertion message
 */
export async function assertElementVisible(page, selector, message = '') {
  const element = await page.locator(selector);
  const isVisible = await element.isVisible();

  if (!isVisible) {
    throw new Error(`Element not visible: ${selector}. ${message}`);
  }
}

/**
 * Assert that text content matches expected value
 * @param {Page} page - Playwright page object
 * @param {string} selector - Element selector
 * @param {string} expectedText - Expected text content
 */
export async function assertTextContent(page, selector, expectedText) {
  const element = await page.locator(selector);
  const actualText = await element.textContent();

  if (!actualText.includes(expectedText)) {
    throw new Error(
      `Expected text "${expectedText}" not found in "${actualText}"`
    );
  }
}

/**
 * Assert that URL matches expected pattern
 * @param {Page} page - Playwright page object
 * @param {string} expectedUrl - Expected URL or pattern
 */
export async function assertUrlContains(page, expectedUrl) {
  const currentUrl = page.url();

  if (!currentUrl.includes(expectedUrl)) {
    throw new Error(
      `Expected URL to contain "${expectedUrl}", but got "${currentUrl}"`
    );
  }
}

/**
 * Assert that an element contains specific CSS class
 * @param {Page} page - Playwright page object
 * @param {string} selector - Element selector
 * @param {string} className - Expected class name
 */
export async function assertHasClass(page, selector, className) {
  const element = await page.locator(selector);
  const classes = await element.getAttribute('class');

  if (!classes || !classes.includes(className)) {
    throw new Error(
      `Element does not have class "${className}". Current classes: "${classes}"`
    );
  }
}

/**
 * Assert that element count matches expected value
 * @param {Page} page - Playwright page object
 * @param {string} selector - Element selector
 * @param {number} expectedCount - Expected element count
 */
export async function assertElementCount(page, selector, expectedCount) {
  const elements = await page.locator(selector);
  const count = await elements.count();

  if (count !== expectedCount) {
    throw new Error(
      `Expected ${expectedCount} elements matching "${selector}", but found ${count}`
    );
  }
}
