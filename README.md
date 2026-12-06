# Playwright E2E Framework

[![E2E](https://github.com/Dendypratama17/playwright-e2e-framework/actions/workflows/e2e.yml/badge.svg)](https://github.com/Dendypratama17/playwright-e2e-framework/actions/workflows/e2e.yml)
![Playwright](https://img.shields.io/badge/Playwright-1.65-2EAD33?logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

A production-style end-to-end test framework built with **Playwright + TypeScript**. It shows how I structure UI automation on real projects: page objects, custom fixtures, data-driven cases, tagged suites, known-defect tracking and CI with evidence.

The system under test is [Sauce Demo](https://www.saucedemo.com), a public practice store, so anyone can clone and run it.

## Highlights

- **Page Object Model** in `pages/`, with locators based on `data-test` attributes instead of brittle CSS.
- **Custom fixtures** (`fixtures/test.ts`) inject page objects and a `loginAs('standard')` helper, so tests read like scenarios.
- **Data-driven tests**: one loop covers every invalid-login or missing-field variant.
- **Tagged suites**: `@smoke` runs on desktop and mobile (Pixel 7); `@regression` runs on desktop.
- **Business-rule assertions**: checkout verifies subtotal, 8% tax and total against the cart contents, not just that a page loaded.
- **Known-defect tracking**: bugs seeded into the demo app are written as tests of the *correct* behaviour and marked `test.fail()`. They stay green while the bug exists and turn red the day it is fixed.
- **Evidence on failure**: trace, screenshot and video are kept only for failing tests. HTML and JUnit reports are uploaded as CI artifacts.
- **CI**: GitHub Actions on every push and PR, plus a nightly regression run.

## Test catalogue

| ID | Scenario | Tags |
| --- | --- | --- |
| AUTH-001 | Standard user can log in | smoke |
| AUTH-002 | Locked-out user sees a clear error | regression |
| AUTH-003 to 006 | Empty username, empty password, wrong password, unknown user | regression |
| AUTH-007 | Protected page redirects to login when signed out | regression |
| AUTH-008 | Logout clears the session (Back button does not return) | regression |
| INV-001 | 6 products with name, price and image | smoke |
| INV-002 to 005 | Sort by name A-Z, Z-A, price low-high, high-low | regression |
| INV-006 | Cart badge follows add and remove | smoke |
| INV-007 | Cart survives a page reload | regression |
| CHK-001 | End-to-end purchase with correct subtotal, tax and total | smoke |
| CHK-002 to 004 | Checkout blocked without first name, last name or postal code | regression |
| CHK-005 | Continue shopping keeps the cart | regression |
| BUG-001 | Each product has its own image (fails for `problem_user`) | known defect |
| BUG-002 | Price sort reorders the list (fails for `problem_user`) | known defect |

Latest local run: **26 passed** in 14 s (22 desktop + 4 mobile smoke), with both known defects reproduced as expected failures.

## Project structure

```
├── pages/            Page objects: Login, Inventory, Cart, Checkout
├── fixtures/test.ts  Extended test with page objects and loginAs()
├── data/             Demo users, products, customer data, tax rate
├── tests/            auth, inventory, checkout specs
├── playwright.config.ts
└── .github/workflows/e2e.yml
```

## Run it

```bash
npm ci
npx playwright install chromium
npm test                 # everything
npm run test:smoke       # @smoke only
npm run test:regression  # @regression only
npm run report           # open the HTML report
```

`BASE_URL` overrides the target, for example to point the suite at a staging build.

## Author

**Dendy Pratama**, Senior QA Engineer. [Portfolio](https://dendypratama17.github.io) · [LinkedIn](https://www.linkedin.com/in/dendypratama)
