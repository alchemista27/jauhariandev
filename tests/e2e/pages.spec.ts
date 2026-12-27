import { test, expect } from '@playwright/test'

for (const [path, heading] of [['/about','Analytical Mind, Creative Heart.'],['/work','Selected Works'],['/work/page/2','Selected Works'],['/work/page/3','Selected Works'],['/wordpress-themes','WordPress Themes'],['/services','Expert Services'],['/contact',"Let's Connect"]]) {
  test(`${path} renders its heading`, async ({ page }) => {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading)
  })
}
test('mobile menu opens and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const button = page.getByRole('button', { name: 'Toggle Menu' })
  await button.click()
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(button).toHaveAttribute('aria-expanded', 'false')
})
