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
 for (const [url,count] of [['/work',6],['/work/page/2',6],['/work/page/3',5],['/wordpress-themes',12],['/services',12]] as const) {
   await page.goto(url); await expect(page.locator('main img')).toHaveCount(count)
 }
})
test('contact form opens WhatsApp with safely encoded submitted fields', async ({page}) => {
 await page.goto('/contact')
 const values = {name: 'Jane & 李', email: 'jane@example.com', subject: 'Hello? #1', message: 'First line\nSecond & more'}
 for (const [name, value] of Object.entries(values)) await page.locator(`#${name}`).fill(value)
 const request = page.waitForRequest(request => request.url().startsWith('https://wa.me/'))
 await page.route('https://wa.me/**', route => route.abort())
 await page.locator('form button[type=submit]').click()
 const url = new URL((await request).url())
 expect(url.origin + url.pathname).toBe('https://wa.me/6281178711709')
 expect([...url.searchParams.keys()]).toEqual(['text'])
 const message = url.searchParams.get('text')!
 for (const value of Object.values(values)) expect(message).toContain(value)
})

test('contact form requires valid fields before opening WhatsApp', async ({page}) => {
 await page.goto('/contact')
 await page.locator('form button[type=submit]').click()
 await expect(page.locator('#name')).toBeFocused()
 await expect(page).toHaveURL(/\/contact$/)
 await page.locator('#name').fill('Jane')
 await page.locator('#email').fill('invalid')
 await page.locator('form button[type=submit]').click()
 await expect(page.locator('#email')).toBeFocused()
 await expect(page).toHaveURL(/\/contact$/)
})
