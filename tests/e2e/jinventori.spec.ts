import { test, expect } from '@playwright/test'

test('JInventori work card links to demo and source', async ({ page }) => {
  await page.goto('/work/page/3')
  const card = page.getByTestId('work-card').filter({
    has: page.getByRole('heading', { name: 'JInventori', exact: true })
  })
  await expect(card).toHaveCount(1)
  await expect(card).toContainText('Inventory Management')
  await expect(card.locator('img')).toHaveAttribute('alt', 'JInventori')
  const demo = card.getByRole('link', { name: 'Live Demo', exact: true })
  const repo = card.getByRole('link', { name: 'Source Code', exact: true })
  await expect(demo).toHaveAttribute('href', 'https://jinventori.vercel.app')
  await expect(repo).toHaveAttribute('href', 'https://github.com/alchemista27/jinventori')
  for (const link of [demo, repo]) {
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  }
})
