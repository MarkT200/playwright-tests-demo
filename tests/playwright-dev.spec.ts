import { test, expect } from '@playwright/test';

test.describe('playwright.dev', () => {
  test('1. На главной странице отображаются основные элементы', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Playwright/i);

    // Текст заголовка обновлён на актуальный вариант сайта.
    await expect(
      page.getByRole('heading', {
        name: /Playwright enables reliable web automation for testing, scripting, and AI agents/i,
      }),
    ).toBeVisible();

    await expect(page.getByRole('link', { name: /Get started/i })).toBeVisible();

    // Не привязываемся к пунктуации и полному тексту слогана.
    await expect(page.getByText(/Any browser\.?\s*Any platform\./i).first()).toBeVisible();
  });

  test('2. Поиск: открытие окна, ввод запроса и отображение результатов', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /Search/i }).click();

    const searchInput = page.getByPlaceholder(/Search docs/i);
    await expect(searchInput).toBeVisible();
    await searchInput.fill('locators');

    const results = page.locator('.DocSearch-Hit');
    await expect(results.first()).toBeVisible();
    expect(await results.count()).toBeGreaterThan(0);
  });

  test('3. Переход на страницу документации через Get started', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /Get started/i }).click();

    await expect(page).toHaveURL(/\/docs\/intro(?:\/)?(?:\?.*)?$/);
    await expect(
      page.getByRole('heading', { name: /Installation/i, level: 1 }),
    ).toBeVisible();
    await expect(page.getByText(/Introduction/i).first()).toBeVisible();
  });

  test('4. Полный сценарий: поиск документации и переход по результату', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /Search/i }).click();

    const searchInput = page.getByPlaceholder(/Search docs/i);
    await expect(searchInput).toBeVisible();
    await searchInput.fill('assertions');

    const firstResultLink = page.locator('.DocSearch-Hit a').first();
    await expect(firstResultLink).toBeVisible();
    await firstResultLink.click();

    await expect(page).toHaveURL(/playwright\.dev\/docs\//);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
