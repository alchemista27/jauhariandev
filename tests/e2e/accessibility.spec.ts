import { test, expect } from '@playwright/test'
const pages = [['/', 'index'], ['/about', 'about'], ['/work', 'work'], ['/work/page/2', 'work-page-2'], ['/work/page/3', 'work-page-3'], ['/wordpress-themes', 'wordpress-themes'], ['/services', 'services'], ['/contact', 'contact']]
for (const [path, name] of pages) {
  for (const [viewport, suffix] of [[{width:1440,height:900},'desktop'], [{width:390,height:844},'mobile']] as const) {
    test(`${name} ${suffix} loads accessibly`, async ({ page }) => {
      await page.setViewportSize(viewport)
      const errors:string[] = []; page.on('pageerror', e => errors.push(e.message))
      const response = await page.goto(path); expect(response?.status()).toBe(200)
      await page.evaluate(async () => { await Promise.all([document.fonts.load('16px "Inter Variable"'), document.fonts.load('16px Poppins')]); await document.fonts.ready })
      await expect(page.locator('h1')).toHaveCount(1)
      const details = await page.locator('img').evaluateAll(imgs => imgs.map(i => ({alt:i.hasAttribute('alt'),loaded:i.complete && i.naturalWidth > 0,src:i.src})))
      expect(details.filter(x => !x.alt || !x.loaded)).toEqual([])
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(await page.evaluate(() => document.fonts.check('16px "Inter Variable"') && document.fonts.check('16px Poppins'))).toBe(true)
      expect(errors).toEqual([])
      await page.screenshot({path:`artifacts/nuxt/${name}-${suffix}.png`,fullPage:true})
    })
  }
}
test('portfolio, themes and services retain archive counts', async ({page}) => {
 for (const [url,count] of [['/work',6],['/work/page/2',6],['/work/page/3',3],['/wordpress-themes',12],['/services',12]] as const) {
   await page.goto(url); await expect(page.locator('main img')).toHaveCount(count)
 }
})
test('contact form does not send', async ({page}) => {
 await page.goto('/contact'); await expect(page.getByText('This archived form cannot send messages.', {exact:false})).toBeVisible()
 for (const [name,value] of [['name','Jane'],['email','jane@example.com'],['subject','Hello'],['message','Testing']]) await page.locator(`#${name}`).fill(value)
 await page.locator('form button[type=submit]').click(); await expect(page).toHaveURL(/\/contact$/)
})
