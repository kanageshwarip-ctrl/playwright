import { test, expect } from '@playwright/test';

test('open google', async ({ page }) => {
  await page.goto('https://www.google.com');

// Type text in search box
  await page.locator('textarea[name="q"]').fill('Playwright');

// Press Enter
  await page.keyboard.press('Enter');

  // Wait a bit (just for now)
  await page.waitForTimeout(2000);
// Validate title
  await expect(page).toHaveTitle(/Playwright/);
});

