# Playwright MCP Browser Exploration Record

- **MCP Server Setup Command:** 
px @playwright/mcp@latest --test-id-attribute=data-test
- **Client Used:** VS Code GitHub Copilot Agent Mode (.vscode/mcp.json)
- **Exploration Timestamp:** 2026-12-12 18:09 IST
- **Target URL:** https://www.saucedemo.com/

## Flows Inspected
1. **Authentication:** Verified login form inputs (Username, Password, Login button) and error alert container (data-test="error") on invalid login and unauthenticated /inventory.html navigation.
2. **Catalog & Sorting:** Inspected product sort <select> (data-test="product-sort-container") with values z, za, lohi, hilo and rendered item prices (data-test="inventory-item-price").
3. **Cart Lifecycle:** Verified dynamic button transition (Add to cart -> Remove) scoped inside each data-test="inventory-item" card and badge count (data-test="shopping-cart-badge").
4. **Checkout Flow:** Inspected Step One customer fields (First Name, Last Name, Zip/Postal Code), Step Two order summary (subtotal-label, 	ax-label, 	otal-label), and Complete confirmation (Thank you for your order!).

## Fragile Selector & Timing Risks Avoided
1. **Dynamic Add/Remove IDs:** SauceDemo generates item-specific IDs like #add-to-cart-sauce-labs-backpack that mutate to #remove-sauce-labs-backpack on click. **Mitigation:** Scoped locators inside getByTestId('inventory-item').filter({ hasText: productName }) using accessible button roles (Add to cart / Remove).
2. **Positional CSS / XPath Indexes:** Relying on .inventory_item:nth-child(1) breaks as soon as sort order changes. **Mitigation:** Used semantic data-test containers and visible text filters, paired with web-first expect(...) auto-retrying assertions instead of fixed sleeps.
