# Playwright Admin Flow Automation

End-to-end test automation framework using Playwright to validate
Admin workflows like login, customer management, and logout.

## Tech Stack
- Playwright
- JavaScript (Node.js)
- Page Object Model (POM)
- GitHub Actions

## Test Scenarios Covered
- Login (valid & invalid)
- Admin view customers
- Add customer
- Filter customer
- Delete customer
- Admin logout

## Setup
npm install

## Run Tests
npx playwright test
npx playwright test --headed

## CI
Tests are executed automatically using GitHub Actions on push and PR.
