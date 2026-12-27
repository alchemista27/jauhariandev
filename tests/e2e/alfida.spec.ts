import { test, expect } from '@playwright/test'

test('Al Fida work card describes scope and links to product and source', async ({ page }) => {
  await page.goto('/work/page/3')
  const title = 'Sistem Informasi Manajemen Terintegrasi Al Fida'
  const card = page.getByTestId('work-card').filter({
    has: page.getByRole('heading', { name: title, exact: true })
  })
  await expect(card).toHaveCount(1)
  await expect(card).toContainText('Work programs, SPMB, personnel, attendance, finance, and Quran education (tahsin and tahfidz).')
  const image = card.locator('img')
  await expect(image).toHaveAttribute('alt', title)
  await expect(image).toHaveAttribute('src', '/images/alfida-collage.webp')
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  const product = card.getByRole('link', { name: 'Visit Product', exact: true })
  const repo = card.getByRole('link', { name: 'Source Code', exact: true })
  await expect(product).toHaveAttribute('href', 'https://auth.alfida.or.id')
  await expect(repo).toHaveAttribute('href', 'https://github.com/alchemista27/siakad-alfida')
  for (const link of [product, repo]) {
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  }
})
