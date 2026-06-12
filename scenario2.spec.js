// tests/scenario2.spec.js
// Test Scenario 2 – Drag & Drop Sliders
// Locators used: getByRole (link), locator (text), locator (xpath)

import { test, expect } from '@playwright/test';

const BASE_URL    = 'https://www.testmuai.com/selenium-playground/';
const TARGET_VALUE = 95;

test.describe('Scenario 2 – Drag & Drop Sliders', () => {

  test('Drag "Default value 15" slider to 95 and validate range value', async ({ page }) => {

    // ── Step 1: Navigate and click "Drag & Drop Sliders" ───────────────
    await page.goto(BASE_URL);

    // Locator 1: getByRole (link)
    await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();

    // ── Step 2: Locate the "Default value 15" slider ───────────────────
    // The slider section has a label; find it by its heading/label text
    // Locator 2: locator with text filter to find correct slider container
    const sliderContainer = page.locator('h4', { hasText: 'Default value 15' })
      .locator('..')   // move up to parent container
      .locator('..');

    // The <input type="range"> inside that container
    // Locator 3: XPath — precise targeting of the range input
    const slider = sliderContainer.locator('xpath=.//input[@type="range"]');

    await expect(slider).toBeVisible();

    // ── Drag slider from 15 → 95 using bounding box arithmetic ─────────
    const sliderBoundingBox = await slider.boundingBox();

    if (!sliderBoundingBox) throw new Error('Slider bounding box not found');

    const { x, y, width, height } = sliderBoundingBox;

    // Slider min=0, max=100 (standard range); calculate pixel offsets
    const sliderMin  = Number(await slider.getAttribute('min'))  || 0;
    const sliderMax  = Number(await slider.getAttribute('max'))  || 100;
    const startValue = 15;

    // Current position (value=15 on a 0-100 range)
    const startX = x + ((startValue - sliderMin) / (sliderMax - sliderMin)) * width;
    // Target position (value=95)
    const targetX = x + ((TARGET_VALUE - sliderMin) / (sliderMax - sliderMin)) * width;
    const centerY = y + height / 2;

    await page.mouse.move(startX, centerY);
    await page.mouse.down();
    await page.mouse.move(targetX, centerY, { steps: 30 }); // smooth drag
    await page.mouse.up();

    // ── Validate range value shows 95 ──────────────────────────────────
    // The displayed value lives in a sibling element (typically a <p> or span)
    const rangeValueLabel = sliderContainer.locator('[id^="rangeSuccess"], p, output').last();
    await expect(rangeValueLabel).toHaveText(String(TARGET_VALUE));

  });

});
