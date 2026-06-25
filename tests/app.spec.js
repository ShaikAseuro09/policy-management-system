import { test, expect } from '@playwright/test';

/**
 * ✅ FINAL LOGIN (STABLE FOR ALL BROWSERS)
 */
async function login(page) {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

  await page.getByPlaceholder('Email').fill('test@example.com');
  await page.getByPlaceholder('Password').fill('123456');

  await page.getByRole('button', { name: 'Login' }).click();

  // ✅ IMPORTANT: WAIT FOR UI (NOT URL ONLY)
  await expect(
    page.getByRole('heading', { name: /Dashboard/i })
  ).toBeVisible({ timeout: 15000 });
}

test.describe('✅ FINAL STABLE SUITE', () => {

  test('Login flow', async ({ page }) => {
    await login(page);
  });

  /**
   * ✅ NAVBAR
   */
  test('Navbar navigation flow', async ({ page }) => {
    await login(page);

    const nav = page.locator('nav');

    // Claims
    await nav.getByRole('link', { name: 'Claims' }).first().click();
    await page.waitForURL('**/claims');

    await expect(
      page.getByRole('heading', { name: 'Claims' })
    ).toBeVisible();

    // Profile
    await nav.getByRole('link', { name: /Profile/ }).first().click();
    await page.waitForURL('**/profile');

    // ✅ FINAL FIX: exact heading only
    await page.waitForSelector('h2');
    await expect(
      page.getByRole('heading', { name: /My Profile/i })
    ).toBeVisible();

    // Back Dashboard
    await nav.getByRole('link', { name: 'Dashboard' }).first().click();
    await page.waitForURL('**/dashboard');
  });

  /**
   * ✅ DASHBOARD CARDS
   */
  test('Dashboard cards validation', async ({ page }) => {
    await login(page);

    // ✅ WAIT for cards to load
    await page.waitForSelector('.card');

    const cards = page.locator('.card h6');

    await expect(cards).toHaveCount(3, { timeout: 10000 });

    await expect(cards.nth(0)).toBeVisible();
    await expect(cards.nth(1)).toBeVisible();
    await expect(cards.nth(2)).toBeVisible();
  });

  /**
   * ✅ CLAIMS TABLE (FINAL FIX)
   */
  test('Claims table validation', async ({ page }) => {
    await login(page);

    await page.getByRole('link', { name: 'Claims' }).first().click();
    await page.waitForURL('**/claims');

    const rows = page.locator('tbody tr');

    // ✅ FINAL FIX: wait for COUNT > 0
    await expect
      .poll(async () => await rows.count(), { timeout: 20000 })
      .toBeGreaterThan(0);
  });

  /**
   * ✅ PROFILE PAGE (FINAL FIX)
   */
  test('Profile page validation', async ({ page }) => {
    await login(page);

    await page.getByRole('link', { name: /Profile/ }).first().click();
    await page.waitForURL('**/profile');

    // ✅ FINAL FIX: wait for exact header only
    const heading = page.getByRole('heading', { name: /My Profile/i });

    await expect(heading).toBeVisible({ timeout: 15000 });

    await expect(page.getByText('Shaik Umar')).toBeVisible();
  });

});