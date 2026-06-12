import { test, expect } from '@playwright/test';

const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
const TARGET_VALUE = 95;

test.describe('Scenario 2 – Drag & Drop Sliders', () => {
  test('Drag "Default value 15" slider to 95 and validate range value', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'load' });
    await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();
    
    // Ensure navigation transition finishes completely
    await page.waitForURL(/drag-drop-range-sliders-demo/);

    const slider = page.locator('#slider3 input[type="range"]');
    await expect(slider).toBeVisible({ timeout: 10000 });

    const output = page.locator('#rangeSuccess');
    await expect(output).toBeVisible({ timeout: 10000 });

    // FIX: Click the element first to force Chromium to activate the pointer focus ring,
    // then apply focus to ensure the keyboard loop targets the input safely.
    await slider.click();
    await slider.focus();
    
    // Get the starting value dynamically
    let currentValue = Number(await slider.inputValue());
    
    // Increment the slider step-by-step until it hits exactly 95
    while (currentValue < TARGET_VALUE) {
      await slider.press('ArrowRight');
      currentValue = Number(await slider.inputValue());
    }

    // Final verification assertions
    await expect(slider).toHaveValue(String(TARGET_VALUE), { timeout: 7000 });
    await expect(output).toHaveText(String(TARGET_VALUE), { timeout: 7000 });
  });
});