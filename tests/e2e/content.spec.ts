import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
for (const [url,source] of [['/work','work'],['/work/page/2','work-page-2'],['/work/page/3','work-page-3'],['/wordpress-themes','wordpress-themes'],['/services','services']]) {
 test(`${url} cards preserve names, order, images and links`, async ({page}) => {
   await page.goto(url)
   const actual = await page.locator('main section.grid > div').evaluateAll(cards => cards.map(c => ({title:c.querySelector('h3')?.textContent?.trim(), alt:c.querySelector('img')?.getAttribute('alt'), href:c.querySelector('a')?.getAttribute('href') ?? null, description:c.querySelector('p')?.textContent?.trim()})))
   const sourceHtml=readFileSync(`html/${source}.html`,'utf8')
   const expected = await page.evaluate(html => [...new DOMParser().parseFromString(html,'text/html').querySelectorAll('main section.grid > div')].map(c => ({title:c.querySelector('h3')?.textContent?.trim(), alt:c.querySelector('img')?.getAttribute('alt'), href:c.querySelector('a')?.getAttribute('href') ?? null, description:c.querySelector('p')?.textContent?.trim()})), sourceHtml)
   if (url === '/work/page/3') {
     const additions = ['JauharPOS', 'JInventori', 'Sistem Informasi Manajemen Terintegrasi Al Fida']
     expect(actual.filter(card => !additions.includes(card.title ?? ''))).toEqual(expected)
     for (const title of additions) {
       expect(actual.filter(card => card.title === title)).toHaveLength(1)
     }
   } else {
     expect(actual).toEqual(expected)
   }
   for (const link of await page.locator('main section.grid a[target="_blank"]').all()) await expect(link).toHaveAttribute('rel','noopener noreferrer')
 })
}
test('pagination and social links work',async({page})=>{
 await page.goto('/work'); await expect(page.getByRole('link',{name:'1',exact:true})).toHaveAttribute('aria-current','page'); await page.getByRole('link',{name:'Next',exact:true}).click(); await expect(page).toHaveURL(/\/work\/page\/2$/); await expect(page.getByRole('link',{name:'2',exact:true})).toHaveAttribute('aria-current','page'); await page.getByRole('link',{name:'Next',exact:true}).click(); await expect(page).toHaveURL(/\/work\/page\/3$/); await expect(page.getByRole('link',{name:'3',exact:true})).toHaveAttribute('aria-current','page')
 const social=page.getByRole('button',{name:'Toggle Social Links'}); await social.click(); await expect(social).toHaveAttribute('aria-expanded','true'); await social.click(); await expect(social).toHaveAttribute('aria-expanded','false')
})
