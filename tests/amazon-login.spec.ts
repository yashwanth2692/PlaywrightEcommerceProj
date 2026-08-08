import { test, expect } from '@playwright/test';

test('sample Amazon sign-in flow', async ({ page }) => {
  await page.goto('https://www.amazon.com');
  await page.waitForLoadState('networkidle');
  //await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  const searchbox = await page.getByRole('searchbox', { name: 'Search Amazon' });
  await expect(searchbox).toBeVisible();
  const searchbtn = await page.locator('//span//input[@id="nav-search-submit-button"]');
  await expect(searchbtn).toBeVisible();
  await page.close();
})
