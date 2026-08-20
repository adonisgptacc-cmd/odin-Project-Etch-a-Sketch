import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('draws on the default 16 by 16 grid', async ({ page }) => {
  const cells = page.locator('.grid__cell');

  await expect(cells).toHaveCount(256);
  await cells.first().hover();

  await expect(cells.first()).toHaveAttribute('data-darkness', '1');
});

test('rebuilds the grid from a valid prompt response', async ({ page }) => {
  const originalBox = await page.locator('#grid').boundingBox();

  page.once('dialog', (dialog) => dialog.accept('20'));

  await page.getByRole('button', { name: 'New grid' }).click();

  await expect(page.locator('.grid__cell')).toHaveCount(400);
  await expect(page.locator('#grid-size')).toHaveText('20 × 20');

  const resizedBox = await page.locator('#grid').boundingBox();
  expect(resizedBox?.width).toBeCloseTo(originalBox?.width ?? 0, 1);
  expect(resizedBox?.height).toBeCloseTo(originalBox?.height ?? 0, 1);
});

test('clears a drawing while preserving the grid', async ({ page }) => {
  const cells = page.locator('.grid__cell');
  await cells.first().hover();

  await page.getByRole('button', { name: 'Clear drawing' }).click();

  await expect(cells).toHaveCount(256);
  await expect(cells.first()).not.toHaveAttribute('data-darkness', /.+/);
});
