import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
const FORM_DATA = {
  name: 'Abishake MV', email: 'abishake@example.com', password: 'Test@1234',
  company: 'AstraZeneca', website: 'https://example.com', country: 'United States',
  city: 'Chennai', address1: '123 Anna Salai', address2: 'Erode',
  state: 'Tamil Nadu', zip: '600001',
};

test.describe('Scenario 3 – Input Form Submit', () => {
  test('Validate error on empty submit, then fill and submit form successfully', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'load' });
    await page.getByRole('link', { name: 'Input Form Submit' }).click();
    
    // Ensure navigation transition finishes completely
    await page.waitForURL(/input-form-demo/);
    await page.waitForLoadState('networkidle');

    const form = page.locator('form:has(#name)');
    await expect(form).toBeVisible({ timeout: 15000 });
    
    const submitBtn = form.locator('button[type="submit"]');
    await expect(submitBtn).toBeVisible({ timeout: 10000 });
    
    const nameInput = form.locator('#name');
    await expect(nameInput).toBeVisible({ timeout: 10000 });
    
    // Trigger HTML5 validation check
    await submitBtn.click();
    
    // FIX 1: Explicitly wait for the browser to mark the field as invalid.
    // This allows the cloud runner engine to catch up before evaluating the string length.
    await expect(nameInput).toHaveJSProperty('validity.valid', false);
    
const validationMessage = await nameInput.evaluate((el) => el.validationMessage);
    expect(validationMessage).toBeTruthy(); 
    
    // Fill out the form fields securely
    await nameInput.fill(FORM_DATA.name);
    await form.locator('#inputEmail4').fill(FORM_DATA.email);
    await form.locator('#inputPassword4').fill(FORM_DATA.password);
    await form.locator('#company').fill(FORM_DATA.company);
    await form.locator('#websitename').fill(FORM_DATA.website);
    await form.locator('select[name="country"]').selectOption({ label: FORM_DATA.country });
    await form.locator('#inputCity').fill(FORM_DATA.city);
    await form.locator('#inputAddress1').fill(FORM_DATA.address1);
    await form.locator('#inputAddress2').fill(FORM_DATA.address2);
    await form.locator('#inputState').fill(FORM_DATA.state);
    await form.locator('#inputZip').fill(FORM_DATA.zip);
    
    // Submit the valid form
    await submitBtn.click();
    
    // FIX 2: Replaced the flaky waitForFunction class check with native Playwright assertions.
    // It auto-waits for the DOM element to show up and verifies its success message.
    const successMsg = page.locator('p.success-msg');
    await expect(successMsg).toBeVisible({ timeout: 15000 });
    await expect(successMsg).toHaveText(/Thanks for contacting us, we will get back to you shortly/i);
  });
});