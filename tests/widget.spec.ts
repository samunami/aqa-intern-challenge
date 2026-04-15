import { test, expect } from '@playwright/test';
import { WidgetPage } from './widget.page';

test.describe('Uchi.ru widget', () => {
  let widgetPage: WidgetPage;

test.beforeEach(async ({ page }) => {
  widgetPage = new WidgetPage(page);

  await page.goto('/');

  const cookiesButton = page.locator('._UCHI_COOKIE__button').first();
  await cookiesButton.click({ timeout: 5000 }).catch(() => {});
});

  test('Widget opens successfully', async () => {
    await widgetPage.openWidget();
    await expect(widgetPage.getWidgetBody()).toBeVisible();
  });

  test('Widget has correct support title', async () => {
    await widgetPage.openWidget();

    await widgetPage.getPopularArticles().first().click();
    await widgetPage.clickWriteToUs();

    await expect(
      widgetPage.wrapper().locator('header h5')
    ).toHaveText('Связь с поддержкой');
  });

test('Popular articles are displayed', async () => {
  await widgetPage.openWidget();

  const articles = widgetPage.getPopularArticles();
  await expect(articles.first()).toBeVisible();
  expect(await articles.count()).toBeGreaterThan(0);
});
});