# Automation Exercise – Playwright Test Automation

## Overview

An automated testing project for the Automation Exercise web application, developed using Playwright and TypeScript.

The project focuses on end-to-end UI testing, REST API testing, reusable test components, and maintainable test architecture.

## Technology Stack

- TypeScript
- Playwright
- Node.js
- npm
- REST API
- Git & GitHub

## Application Under Test

https://automationexercise.com/

## Test Coverage

### UI Testing

- Product-related functionality
- Functional end-to-end scenarios
- UI element visibility and content verification
- Parameterized test scenarios

### API Testing

- REST API requests
- HTTP response status validation
- Response body validation

## Testing Approach

- Page Object Model (POM)
- Reusable page methods
- Parameterized tests
- Independent test cases
- UI and API assertions
- TypeScript type definitions for API responses

## Installation

```bash
git clone https://github.com/MaciejMatch/playwright-automation-exercise.git
cd playwright-automation-exercise
npm ci
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests in interactive UI mode:

```bash
npx playwright test --ui
```

Open the HTML test report:

```bash
npx playwright show-report
```

## Planned Improvements

- Extended UI test coverage
- Extended API test coverage
- Test data management
- Reusable fixtures
- CI/CD integration

## Author

Maciej Miszewski
