/**
 * Test Data Configuration
 * Contains all test data and constants used across the test suite
 */

export const TEST_DATA = {
  // Application URL
  APP_URL: 'https://www.saucedemo.com',

  // Valid User Credentials
  USER: {
    STANDARD_USER: {
      username: 'standard_user',
      password: 'secret_sauce',
    },
    
  },

  // Checkout Information
  CHECKOUT: {
    FIRST_NAME: 'John',
    LAST_NAME: 'Doe',
    POSTAL_CODE: '12345',
    
  },

  // Test Configuration
  ITEMS_TO_SELECT: 3,
  BROWSER_TIMEOUT: 30000,
};

/**
 * Get random products to add to cart
 * @param {number} count - Number of items to select
 * @param {number} maxProducts - Total available products
 * @returns {number[]} Array of random product indices
 */
export function getRandomProductIndices(count = 3, maxProducts = 6) {
  const indices = [];
  const availableIndices = Array.from({ length: maxProducts }, (_, i) => i);

  for (let i = 0; i < count && availableIndices.length > 0; i++) {
    const randomIdx = Math.floor(Math.random() * availableIndices.length);
    indices.push(availableIndices[randomIdx]);
    availableIndices.splice(randomIdx, 1);
  }

  return indices;
}
