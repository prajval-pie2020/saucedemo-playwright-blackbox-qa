# Black-Box Test Strategy

## 1. Scope & Risks
- **In Scope:** Authentication & route guards, catalog numerical sorting, cart state mutations, checkout tax/total calculation & form validation, and runtime console/network stability.
- **Key Risks:** Client-side state loss across navigation, floating-point rounding discrepancies on totals, brittle selectors coupled to CSS layout classes, and timing flakiness under slow networks.

## 2. Test Pyramid & Layering Decisions
- **Browser E2E (This Suite):** Reserved for critical user journeys spanning multiple views and client-side state transitions (Login -> Sort -> Cart -> Checkout -> Confirmation) plus unauthenticated route protection.
- **API / Contract Tests (In a Real Product):** Auth token issuance, inventory pricing/stock queries, order submission payloads, and HTTP 400/401/403 negative checks belong in fast API suites.
- **Component Tests:** Individual form field validation rules, currency parsing helpers, and sort comparator functions belong at the unit/component layer.

## 3. Data, Environment & Authentication Assumptions
- Client-side React SPA (www.saucedemo.com) persisting session state in browser cookies/localStorage.
- Base URL and credentials are config-driven via environment variables (BASE_URL, STANDARD_USER, STANDARD_PASSWORD) with safe public defaults.
- Checkout uses deterministic synthetic identities generated at runtime (utils/syntheticData.ts) with PII marker guardrails.

## 4. Adapting to a Private Enterprise Application (Black-Box / No Source Code)
To adopt this framework for an internal inventory, purchasing, or maintenance application without source-code access:
1. **Environment & Secrets Abstraction:** Point BASE_URL to staging/UAT and inject dedicated QA service accounts via CI secret variables (process.env).
2. **Accessibility-First Locators:** Use Playwright MCP accessibility snapshots to anchor locators on ARIA roles (getByRole), form labels (getByLabel), and table row text filters rather than waiting on engineering to add custom test IDs.
3. **Auth State Reuse (storageState):** Authenticate once in a setup project and save storageState so multi-step purchasing/maintenance workflows skip repetitive SSO/MFA logins while keeping a dedicated spec testing login and route guards.
4. **Deterministic Test Data Isolation:** Prefix synthetic records with a run-specific token (QA_AUTO_<timestamp>) and clean up or target isolated test tenants so parallel runs never collide.
