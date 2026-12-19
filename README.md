# Playwright Automation Framework

This project is a modern Playwright + TypeScript automation framework for Web UI and API testing with a Page Object Model architecture.

## Highlights

- Page Object Model (POM) architecture for scalability
- Web automation for Amazon search flows
- API endpoint validation and schema checks
- Smoke suite for fast health checks
- HTML reporting with screenshot capture on failures

## Folder roles and how the architecture works

- `pages/` contains page object classes. Each class represents a page or section of the website and keeps selectors and user actions in one place.
- `fixtures/` provides reusable test setup, shared browser context, and common test lifecycle logic.
- `tests/` holds all test scenarios. The suite is grouped into smoke, API, and regression tests.
- `data/` stores test input data such as search terms, product names, and expected values.
- `utils/` keeps shared utilities like API clients, configuration helpers, and general support functions.
- `helpers/` contains small reusable helper methods to reduce duplication across tests.
- `components/` is for reusable UI blocks or modular page fragments.
- `constants/` stores fixed values such as URLs, selectors, or status codes.
- `api/` is used for API-specific request builders and endpoint utilities.
- `hooks/` contains lifecycle hooks such as setup and teardown logic.
- `reports/` stores generated HTML reports and artifacts from test runs.

## How the framework works

1. The test file in `tests/` starts a scenario.
2. It uses data from `data/` and fixtures from `fixtures/`.
3. Page objects in `pages/` handle interaction with the UI.
4. Shared logic from `utils/`, `helpers/`, and `api/` supports the flow.
5. Playwright executes the test, captures screenshots/video on failure, and writes results to `reports/`.

## What’s included

- `tests/smoke/amazonHome.spec.ts` - landing page smoke coverage
- `tests/api/` - endpoint validation, status checks, search tests, schema validation, auth
- `tests/searchProduct.spec.ts` - Amazon search flow verification
- `tests/productDetails.spec.ts` - product details page validation
- `tests/directSearch.spec.ts` - direct search URL testing

## Getting started

1. Install dependencies:
   `npm install`
2. Install Playwright browser binaries:
   `npm run install:playwright`
3. Run smoke tests:
   `npm run test:smoke`
4. Run API tests:
   `npm run test:api`
5. Run the full Playwright suite:
   `npm test`

## Useful commands

- `npm run test:headed`
- `npm run test:debug`
- `npm run test:api`
- `npm run show-report`
- `npm run typecheck`
