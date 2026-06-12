import { test, expect } from '@playwright/test';
const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
const MESSAGE = 'Welcome to TestMu AI';

test.describe('Scenario 1 – Simple Form Demo', () => {
  test('Enter message and validate it appears in Your Message panel', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'load' });
    await page.getByRole('link', { name: 'Simple Form Demo' }).click();
    await page.waitForURL(/simple-form-demo/);
    await expect(page).toHaveURL(/simple-form-demo/);
    const messageInput = page.getByPlaceholder('Please enter your Message');
    await expect(messageInput).toBeVisible();
    await messageInput.click();
    await messageInput.pressSequentially(MESSAGE, { delay: 30 });
    await expect(messageInput).toHaveValue(MESSAGE);
    await page.locator('button', { hasText: /Get Checked Value/i }).first().dispatchEvent('click');
    await expect(page.locator('#message')).toHaveText(MESSAGE, { timeout: 10000 });
  });
});
