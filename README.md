# Cross-Browser Automation – Travel

## Project Overview
This project uses Playwright with JavaScript to perform cross-browser UI automation testing for a travel website.

The objective is to verify application behaviour across different browsers and generate HTML test reports.

## Technologies Used
- Playwright
- JavaScript
- Node.js
- Visual Studio Code
- HTML Reporter

## Browser Coverage
The Playwright configuration includes:
- Chromium
- Firefox
- Microsoft Edge
- WebKit

## Project Structure
```text
travel-automation/
│
├── pages/
│   └── FlightSearchPage.js
│
├── tests/
│   └── flight-search.spec.js
│
├── playwright.config.js
├── package.json
└── README.md
```

## Automation Approach
- Page Object Model (POM)
- Reusable page methods
- Parallel test execution
- Cross-browser testing
- HTML test reporting
- Trace collection on first retry

## Current Automated Test
The current automated smoke test verifies that the PHPTRAVELS login page opens successfully and that the page URL is correct.

## Test Execution

Install dependencies:

```bash
npm install
```

Run the test:

```bash
npx playwright test tests/flight-search.spec.js
```

Run tests in headed mode:

```bash
npx playwright test tests/flight-search.spec.js --headed
```

Open the HTML report:

```bash
npx playwright show-report
```

## Latest Browser Execution
- Total browser executions: 4
- Passed: 4
- Failed: 0
- Workers used: 4

Browsers tested: Chromium, Firefox, Microsoft Edge and WebKit.

## Deliverables
1. Parallel Execution Configuration
2. Browser Matrix Results
3. Flaky-Test Handling Strategy
4. Playwright HTML Test Report
5. Supporting screenshots

## Author
Software Testing Intern

## Note
This project is a learning and internship automation project. The current automated test covers login-page navigation and URL validation. Additional travel booking scenarios can be added in future updates.