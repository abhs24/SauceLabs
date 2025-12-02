# Sauce Demo Playwright Test Suite

## Overview
This project automates the customer flow for the Sauce Labs demo website using Playwright and TypeScript. It covers selecting 3 random items and completing the checkout process.

## Prerequisites
- Node.js (v16 or newer recommended)
- npm

## Setup
1. Clone the repository:
   ```sh
   git clone <your-repo-url>
   cd saucedemo-playwright
   ```
2. Install dependencies:
   ```sh
   npm install
   ```

## Running Tests
To execute the test suite:
```sh
npm test
```

## Viewing Reports
After running tests, view the HTML report:
```sh
npm run report
```

## Project Structure
```
saucedemo-playwright/
├── tests/
│   └── checkout.spec.ts
├── playwright.config.ts
├── package.json
├── .gitignore
└── README.md
```

## Additional Resources
- [Playwright Documentation](https://playwright.dev/)
- [Sauce Labs Demo Site](https://www.saucedemo.com/)

## Notes
- The test uses the standard Sauce Demo credentials.
- All dependencies are listed in `package.json`.
- For troubleshooting, refer to Playwright’s documentation or open an issue in the repository.
