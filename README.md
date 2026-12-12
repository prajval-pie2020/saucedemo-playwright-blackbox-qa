# Black-Box Playwright Automation Pack (saucedemo.com)

A reusable, black-box UI test automation framework built with Playwright and TypeScript, structured with separated locators, page objects, environment-driven configuration, and deterministic synthetic test data.

## 1. Project Layout

- .github/workflows/playwright.yml - CI pipeline publishing HTML & JUnit artifacts
- docs/exploration.md - Playwright MCP browser discovery & selector decisions
- docs/test-strategy.md - Test pyramid, risks, and enterprise black-box adoption plan
- docs/defects.md - Evidence-backed quality observations & testability gaps
- evidence/sample-failure/ - Preserved failure screenshot + trace.zip artifact
- locators/ - Isolated element locator classes (role, placeholder, data-test)
- pages/ - Reusable Page Objects encapsulating user workflows
- tests/ - Independent test suites tagged @smoke and @regression
- utils/ - Environment config (env.config.ts) and synthetic PII-guarded customer builder (syntheticData.ts)

## 2. Setup & Installation

Run `npm ci` followed by `npx playwright install chromium firefox`.

Environment variables (documented in `.env.example`, never commit `.env`):
- BASE_URL (default: https://www.saucedemo.com)
- STANDARD_USER (default: standard_user)
- STANDARD_PASSWORD (default: secret_sauce)

## 3. Playwright MCP Setup

Register the MCP server in VS Code:
`code --add-mcp '{"name":"playwright","command":"npx","args":["@playwright/mcp@latest","--test-id-attribute=data-test"]}'`

## 4. Test Commands

- Full suite (Chromium + Firefox): `npm test`
- Chromium suite: `npm run test:chromium`
- Smoke tests: `npm run test:smoke`
- Regression tests: `npm run test:regression`
- Open HTML report: `npm run report`
- Inspect sample failure trace: `npx playwright show-trace evidence/sample-failure/trace.zip`

## 5. Three Sequential Stability Runs

Command executed three times consecutively: `npx playwright test --project=chromium`

| Run | Passed | Failed | Duration | Status |
| :--- | :---: | :---: | :---: | :---: |
| Run 1 | 9 | 0 | 20.7s | PASS |
| Run 2 | 9 | 0 | 23.2s | PASS |
| Run 3 | 9 | 0 | 24.3s | PASS |
