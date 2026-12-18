# Amazon Playwright TypeScript Automation Framework

Enterprise-grade test automation framework for Amazon (amazon.in) built with **Playwright**, **TypeScript**, **Page Object Model**, **Page Object Factory**, **Allure Reporting**, **CI/CD**, and **Docker**.

## Why This Framework Can Help You Reach 8+ LPA

Companies paying 8+ LPA for QA Automation/SDET roles expect you to demonstrate:

| Skill | How This Project Shows It |
|-------|---------------------------|
| **Playwright mastery** | Full framework with fixtures, auto-waiting, traces, videos, screenshots |
| **TypeScript strict mode** | `strict: true`, `noUncheckedIndexedAccess`, zero `any` usage |
| **Design patterns** | Page Object Model + Page Object Factory + Singleton (Config, API client, Logger) |
| **CI/CD** | GitHub Actions pipeline: lint → typecheck → multi-browser test → Allure report |
| **Docker** | Containerized test execution for reproducible CI |
| **API testing** | Playwright `request` wrapper with typed API client |
| **Visual testing** | Playwright screenshot snapshots with pixel thresholds |
| **Accessibility** | Axe-core integration for WCAG compliance |
| **Performance** | Navigation timing, load-time assertions |
| **Allure reporting** | Rich test reports with steps, logs, attachments |
| **Winston logging** | Daily rotation, error separation, structured logging |

## Project Structure

```
amazon-playwright-framework/
├── .github/workflows/ci.yml          # GitHub Actions CI/CD
├── .husky/pre-commit                 # Pre-commit lint-staged hook
├── .eslintrc.json                    # ESLint config (TS strict + Playwright rules)
├── .prettierrc                       # Prettier formatting
├── Dockerfile                        # Containerized test execution
├── docker-compose.yml                # Multi-service Docker setup
├── allure-config.json                # Allure report config
├── tsconfig.json                     # TypeScript strict config
├── playwright.config.ts              # Playwright config (5 projects, retries, traces)
├── package.json                      # Scripts & dependencies
├── .env.example                      # Environment variables template
├── .gitignore
├── src/
│   ├── pages/                        # Page Object Model classes
│   │   ├── BasePage.ts
│   │   ├── HomePage.ts
│   │   ├── SearchResultsPage.ts
│   │   ├── ProductDetailPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutPage.ts
│   │   ├── SignInPage.ts
│   │   ├── AddressPage.ts
│   │   └── OrderHistoryPage.ts
│   ├── factories/                    # Page Object Factory (lazy init)
│   │   └── PageFactory.ts
│   ├── fixtures/                     # Custom Playwright test fixtures
│   │   └── amazon-fixtures.ts
│   ├── utils/                        # Core framework utilities
│   │   ├── logger.ts                 # Winston daily-rotate logger
│   │   ├── config.ts                 # Singleton env config
│   │   ├── testData.ts               # JSON/Excel/Faker test data
│   │   ├── helpers.ts                # Element helper wrapper
│   │   ├── api-client.ts             # Singleton Playwright API client
│   │   └── env.d.ts                  # Type declarations
│   ├── constants/
│   │   ├── selectors.ts              # Amazon CSS selectors
│   │   └── urls.ts                   # Amazon URLs
│   ├── tests/
│   │   ├── ui/                       # UI tests (login, search, product, cart, checkout)
│   │   ├── api/                      # API tests (request wrapper)
│   │   ├── visual/                   # Visual regression (screenshots)
│   │   ├── a11y/                     # Accessibility (axe-core)
│   │   └── perf/                     # Performance (load timing)
│   ├── global-setup.ts
│   └── global-teardown.ts
├── test-data/
│   ├── test-users.json
│   └── products.md
├── reports/
├── logs/
└── README.md
```

## Prerequisites

- Node.js >= 18
- npm or yarn

## Quick Start

```bash
# Clone / open the project
cd amazon-playwright-framework

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

# Copy environment config
copy .env.example .env
# Edit .env with your Amazon credentials (optional)

# Run all tests (headless, Chromium default)
npm test

# Run headed (watch browser)
npm run test:headed

# Run specific suite
npm run test:smoke        # @smoke tagged tests
npm run test:api          # @api tagged tests
npm run test:visual       # @visual tagged tests
npm run test:a11y         # @a11y tagged tests
npm run test:perf         # @perf tagged tests

# Run by browser
npm run test:chrome
npm run test:firefox
npm run test:webkit
npm run test:mobile

# Typecheck
npm run typecheck

# Lint
npm run lint

# Format
npm run format

# Generate & open Allure report
npm run allure:generate
npm run allure:open
npm run allure:serve
```

## Test Tags

| Tag | Description |
|-----|-------------|
| `@smoke` | Critical path tests (login, home page load) |
| `@regression` | Full feature coverage |
| `@api` | API layer tests |
| `@visual` | Visual regression snapshots |
| `@a11y` | Accessibility compliance |
| `@perf` | Performance benchmarks |

## Framework Features

### 1. Page Object Model (POM)
Each Amazon page has its own class (`HomePage`, `ProductDetailPage`, `CartPage`, etc.) extending `BasePage`. Selectors are centralized in `src/constants/selectors.ts`.

### 2. Page Object Factory
`PageFactory` lazily instantiates page objects so tests only create what they need:

```ts
const { page } = ...;
const factory = new PageFactory(page);
await factory.home.searchProduct('iPhone 15');
await factory.searchResults.clickFirstProduct();
await factory.productDetail.addToCart();
```

### 3. Custom Fixtures
`amazon-fixtures.ts` provides `pageFactory` fixture and helper functions like `loginViaUI`.

### 4. Singleton Utilities
- `ConfigManager` — env config singleton
- `ApiClient` — Playwright `APIRequestContext` singleton
- `TestLogger` — Winston logger with daily rotation

### 5. Test Data
- JSON files (`test-data/test-users.json`)
- Excel support via `exceljs` (`TestData.readExcel`)
- Faker for random data (`TestData.randomUser`, `TestData.randomProduct`, `TestData.randomAddress`)

### 6. Reporting
- **HTML** (`playwright-report/`)
- **JSON** (`test-results/results.json`)
- **Allure** (`allure-results/` → `allure-report/`)

### 7. Evidence Capture
- Screenshots on failure (`screenshot: 'only-on-failure'`)
- Video on failure (`video: 'retain-on-failure'`)
- Trace on failure (`trace: 'retain-on-failure'`)

### 8. CI/CD (GitHub Actions)
Runs on push/PR: lint → typecheck → test across Chromium, Firefox, WebKit → upload artifacts → Allure report.

### 9. Docker
`Dockerfile` + `docker-compose.yml` for containerized execution in any CI.

## Career Positioning (3.5 → 8+ LPA)

When interviewing, present this project as evidence of:

1. **Framework architecture** — "I built a POM + Factory framework from scratch, not just recorded scripts."
2. **Type safety** — "Strict TypeScript with zero `any` types prevents runtime bugs in CI."
3. **Observability** — "Allure reports, Winston logs, traces, and videos give debugging context."
4. **Shift-left testing** — "API + Accessibility + Performance tests alongside UI."
5. **CI/CD ownership** — "GitHub Actions pipeline blocks merges on lint/typecheck/test failure."
6. **Cross-browser** — "Tests run on Chromium, Firefox, WebKit, and mobile emulators."

### Resume bullet points
- "Designed and implemented a Playwright TypeScript automation framework for Amazon e-commerce covering UI, API, visual, accessibility, and performance testing."
- "Architected Page Object Model + Page Object Factory with singleton config, logger, and API client."
- "Integrated Allure reporting, Winston logging, traces, videos, and screenshots-on-failure for rapid triage."
- "Built GitHub Actions CI pipeline running cross-browser tests on every PR with zero flaky-test tolerance."
- "Containerized test execution with Docker for environment parity across local/CI."

## License

MIT
