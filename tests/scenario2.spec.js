import { test, expect } from '@playwright/test';
const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
const TARGET_VALUE = 95;
test.describe('Scenario 2 – Drag & Drop Sliders', () => {
  test('Drag "Default value 15" slider to 95 and validate range value', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();
    await page.waitForLoadState('networkidle');
    const slider = page.locator('#slider3 input[type="range"]');
    await expect(slider).toBeVisible();
    // Use keyboard ArrowRight to move slider precisely
    await slider.focus();
    const currentValue = Number(await slider.inputValue());
    const steps = TARGET_VALUE - currentValue;
    for (let i = 0; i < steps; i++) {
      await slider.press('ArrowRight');
    }
    await expect(page.locator('#rangeSuccess')).toHaveText(String(TARGET_VALUE));
  });
});
