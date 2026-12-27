import { test, expect } from '@playwright/test'

test('JauharPOS work card links to demo and source', async ({ page }) => {
  await page.goto('/work/page/3')
  const card = page.getByTestId('work-card').filter({
    has: page.getByRole('heading', { name: 'JauharPOS', exact: true })
  })
  await expect(card).toHaveCount(1)
  await expect(card).toContainText('Point of Sale')
  await expect(card.locator('img')).toHaveAttribute('alt', 'JauharPOS')
  const demo = card.getByRole('link', { name: 'Live Demo', exact: true })
  const repo = card.getByRole('link', { name: 'Source Code', exact: true })
  await expect(demo).toHaveAttribute('href', 'https://jauharpos.vercel.app')
  await expect(repo).toHaveAttribute('href', 'https://github.com/alchemista27/jauharpos')
  for (const link of [demo, repo]) {
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  }
})
