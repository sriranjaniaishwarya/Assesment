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
    
    // FIX: Updated the URL matching pattern to map correctly to the true path endpoint
    await page.waitForURL(/input-form-demo/);
    await page.waitForLoadState('networkidle');

    const form = page.locator('form:has(#name)');
    await expect(form).toBeVisible({ timeout: 15000 });
    
    const submitBtn = form.locator('button[type="submit"]');
    await expect(submitBtn).toBeVisible({ timeout: 10000 });
    
    await submitBtn.click();
    
    const nameInput = form.locator('#name');
    await expect(nameInput).toBeVisible({ timeout: 10000 });
    
    const validationMessage = await nameInput.evaluate((el) => el.validationMessage);
    expect(validationMessage.length).toBeGreaterThan(0);
    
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
    
    await submitBtn.click();
    
    await page.waitForFunction(() => {
      const el = document.querySelector('p.success-msg');
      return el && !el.classList.contains('hidden');
    }, { timeout: 15000 });
  });
});