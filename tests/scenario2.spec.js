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

    // FIX: Use Playwright's native Mouse API to physically drag the slider handle.
    // This is the most bulletproof way to automate range inputs across all browsers and cloud grids.
    const sliderBoundingBox = await slider.boundingBox();
    if (sliderBoundingBox) {
      // Start position: Center of the slider vertically, left edge horizontally
      const startX = sliderBoundingBox.x + (sliderBoundingBox.width * 0.15); // Default value is 15%
      const startY = sliderBoundingBox.y + (sliderBoundingBox.height / 2);

      // Target position: Move close to the right edge to hit 95%
      const targetX = sliderBoundingBox.x + (sliderBoundingBox.width * 0.95);

      // Perform the native click and drag motion
      await page.mouse.move(startX, startY);
      await page.mouse.down();
      await page.mouse.move(targetX, startY, { steps: 10 }); // "steps" slows it down so the UI registers the path
      await page.mouse.up();
    }

    // Fallback adjustment: If the mouse drag lands slightly off (e.g., 94 or 96 due to grid scaling),
    // fine-tune it with precise single keyboard strokes to ensure it locks into exactly 95.
    let currentValue = Number(await slider.inputValue());
    let safetyCounter = 0;
    
    while (currentValue !== TARGET_VALUE && safetyCounter < 10) {
      if (currentValue < TARGET_VALUE) {
        await slider.press('ArrowRight');
      } else if (currentValue > TARGET_VALUE) {
        await slider.press('ArrowLeft');
      }
      currentValue = Number(await slider.inputValue());
      safetyCounter++;
    }

    // Final verification assertions
    await expect(slider).toHaveValue(String(TARGET_VALUE), { timeout: 7000 });
    await expect(output).toHaveText(String(TARGET_VALUE), { timeout: 7000 });
  });
});