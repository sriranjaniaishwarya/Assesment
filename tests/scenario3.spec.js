import { test, expect } from '@playwright/test';
const BASE_URL = 'https://www.testmuai.com/selenium-playground/';
const FORM_DATA = {
  name     : 'Abishake MV',
  email    : 'abishake@example.com',
  password : 'Test@1234',
  company  : 'AstraZeneca',
  website  : 'https://example.com',
  country  : 'United States',
  city     : 'Chennai',
  address1 : '123 Anna Salai',
  address2 : 'Erode',
  state    : 'Tamil Nadu',
  zip      : '600001',
};
test.describe('Scenario 3 – Input Form Submit', () => {
  test('Validate error on empty submit, then fill and submit form successfully', async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: 'Input Form Submit' }).click();
    await page.waitForLoadState('networkidle');

    const submitBtn = page.locator('.selenium_btn');
    await submitBtn.click();

    const nameInput = page.locator('#name');
    await expect(nameInput).toBeVisible();
    const isInvalid = await nameInput.evaluate((el) => !el.validity.valid);
    expect(isInvalid).toBeTruthy();

    await page.locator('#name').fill(FORM_DATA.name);
    await page.locator('#inputEmail4').fill(FORM_DATA.email);
    await page.locator('#inputPassword4').fill(FORM_DATA.password);
    await page.locator('#company').fill(FORM_DATA.company);
    await page.locator('#websitename').fill(FORM_DATA.website);
    await page.locator('#inputCity').fill(FORM_DATA.city);
    await page.locator('#inputAddress1').fill(FORM_DATA.address1);
    await page.locator('#inputAddress2').fill(FORM_DATA.address2);
    await page.locator('#inputState').fill(FORM_DATA.state);
    await page.locator('#inputZip').fill(FORM_DATA.zip);

    // Country select has no ID — use name="country"
    await page.locator('select[name="country"]').selectOption({ label: FORM_DATA.country });

    await submitBtn.click();
    await expect(
      page.getByText('Thanks for contacting us, we will get back to you shortly.')
    ).toBeVisible({ timeout: 15_000 });
  });
});
