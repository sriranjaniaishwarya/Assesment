// tests/scenario1.spec.js
// Test Scenario 1 – Simple Form Demo
// Locators used: getByRole (link), getByPlaceholder, locator (by ID)

import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
const MESSAGE  = 'Welcome to TestMu AI';

test.describe('Scenario 1 – Simple Form Demo', () => {

  test('Enter message and validate it appears in Your Message panel', async ({ page }) => {

    // ── Step 1: Navigate to Selenium Playground ────────────────────────
    await page.goto(BASE_URL);

    // ── Step 2: Click "Simple Form Demo" — Locator 1: getByRole (link) ─
    await page.getByRole('link', { name: 'Simple Form Demo' }).click();

    // ── Step 3: Validate URL contains "simple-form-demo" ───────────────
    await expect(page).toHaveURL(/simple-form-demo/);

    // ── Step 4 & 5: Fill message using variable — Locator 2: getByPlaceholder
    await page.getByPlaceholder('Enter Message').fill(MESSAGE);

    // ── Step 6: Click "Get Checked Value" — Locator 3: getByRole (button)
    await page.getByRole('button', { name: 'Get Checked Value' }).click();

    // ── Step 7: Validate message in right-hand panel — Locator 4: locator('#message')
    const yourMessage = page.locator('#message');
    await expect(yourMessage).toBeVisible();
    await expect(yourMessage).toHaveText(MESSAGE);

  });

});
