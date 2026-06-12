import { test, expect } from '@playwright/test';
const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
const MESSAGE  = 'Welcome to TestMu AI';
test.describe('Scenario 1 – Simple Form Demo', () => {
  test('Enter message and validate it appears in Your Message panel', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: 'Simple Form Demo' }).click();
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/simple-form-demo/);
    await page.locator('input[type="text"]#user-message').fill(MESSAGE);
    await page.getByRole('button', { name: 'Get Checked Value' }).click();
    await expect(page.locator('#message')).toHaveText(MESSAGE);
  });
});
