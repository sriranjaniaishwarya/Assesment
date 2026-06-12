# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenario3.spec.js >> Scenario 3 – Input Form Submit >> Validate error on empty submit, then fill and submit form successfully
- Location: tests/scenario3.spec.js:12:3

# Error details

```
Error: page.waitForFunction: Test ended.
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
  4  | const FORM_DATA = {
  5  |   name: 'Abishake MV', email: 'abishake@example.com', password: 'Test@1234',
  6  |   company: 'AstraZeneca', website: 'https://example.com', country: 'United States',
  7  |   city: 'Chennai', address1: '123 Anna Salai', address2: 'Erode',
  8  |   state: 'Tamil Nadu', zip: '600001',
  9  | };
  10 | 
  11 | test.describe('Scenario 3 – Input Form Submit', () => {
  12 |   test('Validate error on empty submit, then fill and submit form successfully', async ({ page }) => {
  13 |     await page.goto(BASE_URL, { waitUntil: 'load' });
  14 |     await page.getByRole('link', { name: 'Input Form Submit' }).click();
  15 |     
  16 |     // FIX: Updated the URL matching pattern to map correctly to the true path endpoint
  17 |     await page.waitForURL(/input-form-demo/);
  18 |     await page.waitForLoadState('networkidle');
  19 | 
  20 |     const form = page.locator('form:has(#name)');
  21 |     await expect(form).toBeVisible({ timeout: 15000 });
  22 |     
  23 |     const submitBtn = form.locator('button[type="submit"]');
  24 |     await expect(submitBtn).toBeVisible({ timeout: 10000 });
  25 |     
  26 |     await submitBtn.click();
  27 |     
  28 |     const nameInput = form.locator('#name');
  29 |     await expect(nameInput).toBeVisible({ timeout: 10000 });
  30 |     
  31 |     const validationMessage = await nameInput.evaluate((el) => el.validationMessage);
  32 |     expect(validationMessage.length).toBeGreaterThan(0);
  33 |     
  34 |     await nameInput.fill(FORM_DATA.name);
  35 |     await form.locator('#inputEmail4').fill(FORM_DATA.email);
  36 |     await form.locator('#inputPassword4').fill(FORM_DATA.password);
  37 |     await form.locator('#company').fill(FORM_DATA.company);
  38 |     await form.locator('#websitename').fill(FORM_DATA.website);
  39 |     await form.locator('select[name="country"]').selectOption({ label: FORM_DATA.country });
  40 |     await form.locator('#inputCity').fill(FORM_DATA.city);
  41 |     await form.locator('#inputAddress1').fill(FORM_DATA.address1);
  42 |     await form.locator('#inputAddress2').fill(FORM_DATA.address2);
  43 |     await form.locator('#inputState').fill(FORM_DATA.state);
  44 |     await form.locator('#inputZip').fill(FORM_DATA.zip);
  45 |     
  46 |     await submitBtn.click();
  47 |     
> 48 |     await page.waitForFunction(() => {
     |                ^ Error: page.waitForFunction: Test ended.
  49 |       const el = document.querySelector('p.success-msg');
  50 |       return el && !el.classList.contains('hidden');
  51 |     }, { timeout: 15000 });
  52 |   });
  53 | });
```