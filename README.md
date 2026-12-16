Playwright UI Automation Framework

An automated testing framework for the OrangeHRM web application built with Playwright and TypeScript.

Tech Stack
Playwright
TypeScript
Node.js
Page Object Model (POM)
Playwright Fixtures

Project Structure
project-root/
│
├── pages/              # Page Object classes
├── tests/              # Test cases
├── fixtures/           # Custom fixtures
├── utils/              # Helper functions
├── playwright.config.ts
├── package.json
└── README.md

Features
Page Object Model (POM) architecture
Reusable Playwright fixtures
Dynamic test data generation
UI validation and assertions
Employee management test scenarios
Login and authentication testing

Installation

Clone the repository:
git clone <repository-url>
cd project-name

Install dependencies:
npm install

Environment Variables

GitHub Actions

The `.github/workflows/playwright.yml` workflow runs on pushes or can be started
manually from the GitHub Actions tab. It starts OrangeHRM and MariaDB with
Docker Compose, waits for the login page, and then runs the Playwright tests.
It uses `http://127.0.0.1:8081` as `BASE_URL`.

The workflow defaults to the test credentials `Admin` / `Admin@_123`. If your
OrangeHRM instance uses different credentials, add `ORANGEHRM_USER` and
`ORANGEHRM_PASSWORD` as repository Actions secrets.

Running Tests

Run all tests:
npm test

Run tests in headed mode:
npm run test:headed

Open Playwright UI mode:
npm run test:ui

Open test report:
npm run report

Test Scenarios
Login
Valid login
Invalid login
Logout

Employee Management
Add an employee
Edit employee details
Delete an employee
Verify employee information

Design Patterns
Page Object Model

Each page object contains:

Locators
Actions
Assertions

Example:

await loginPage.login(username, password);
await dashboardPage.verifyDashboard();