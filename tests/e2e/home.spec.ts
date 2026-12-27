import { test, expect } from '@playwright/test'
test('home shows heading and featured projects', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Crafting digital')
  await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible()
  await expect(page.getByRole('link', { name: /View My Work/i })).toHaveAttribute('href', '/work')
})
