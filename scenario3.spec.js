// tests/scenario3.spec.js
// Test Scenario 3 – Input Form Submit
// Locators used: getByRole, getByLabel, locator (CSS), getByText, selectOption

import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.testmuai.com/selenium-playground/';

// ── Test data ──────────────────────────────────────────────────────────────
const FORM_DATA = {
  name       : 'Abishake MV',
  email      : 'abishake@example.com',
  phone      : '9876543210',
  address    : '123 Anna Salai',
  city       : 'Chennai',
  state      : 'Tamil Nadu',
  zipCode    : '600001',
  website    : 'https://example.com',
  description: 'Test automation assignment submission',
  country    : 'United States',
};

test.describe('Scenario 3 – Input Form Submit', () => {

  test('Validate error on empty submit, then fill and submit form successfully', async ({ page }) => {

    // ── Step 1: Navigate and click "Input Form Submit" ──────────────────
    await page.goto(BASE_URL);

    // Locator 1: getByRole (link)
    await page.getByRole('link', { name: 'Input Form Submit' }).click();

    // ── Step 2: Click "Submit" without filling any fields ───────────────
    // Locator 2: CSS selector for submit button
    const submitBtn = page.locator('button[type="submit"]');
    await submitBtn.click();

    // ── Step 3: Assert validation error message ─────────────────────────
    // The browser's native HTML5 validation fires on the first empty required field
    // Additionally check for any custom error text the page may show
    const nameInput = page.locator('#name');
    await expect(nameInput).toBeVisible();

    // Assert the Name field is invalid (HTML5 constraint validation)
    const isInvalid = await nameInput.evaluate((el) =>
      el.validity ? !el.validity.valid : false
    );
    expect(isInvalid).toBeTruthy();

    // Locator 3: getByText — custom page-level error if rendered
    const pageError = page.getByText('Please fill in the fields');
    const errorVisible = await pageError.isVisible().catch(() => false);
    if (errorVisible) {
      await expect(pageError).toBeVisible();
    }

    // ── Step 4 & 5: Fill in all form fields ────────────────────────────

    // Name — Locator 4: locator by ID
    await page.locator('#name').fill(FORM_DATA.name);

    // Email — Locator 5: getByLabel
    await page.getByLabel('Email').fill(FORM_DATA.email);

    // Phone
    await page.locator('#phone').fill(FORM_DATA.phone);

    // Address
    await page.locator('#address').fill(FORM_DATA.address);

    // City
    await page.locator('#city').fill(FORM_DATA.city);

    // State
    await page.locator('#state').fill(FORM_DATA.state);

    // Zip Code
    await page.locator('#zip').fill(FORM_DATA.zipCode);

    // Website
    await page.locator('#websiteUrl, input[name="website"]').fill(FORM_DATA.website);

    // Description / Message
    await page.locator('#description, textarea').fill(FORM_DATA.description);

    // ── Step 5: Select "United States" from Country drop-down ──────────
    // Locator 6: selectOption by visible text
    await page.locator('select[name="country"], #country').selectOption({
      label: FORM_DATA.country,
    });

    // ── Step 6: Click Submit ────────────────────────────────────────────
    await submitBtn.click();

    // ── Step 7: Validate success message ───────────────────────────────
    // Locator 7: getByText for success banner
    const successMsg = page.getByText(
      'Thanks for contacting us, we will get back to you shortly.'
    );
    await expect(successMsg).toBeVisible({ timeout: 10_000 });

  });

});
