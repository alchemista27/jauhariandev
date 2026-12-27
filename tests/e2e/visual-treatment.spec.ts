import { test, expect } from '@playwright/test'

const routes = ['/', '/about', '/work', '/work/page/2', '/work/page/3', '/wordpress-themes', '/services', '/contact']

for (const route of routes) {
  test(`${route} keeps layout surfaces free of decorative borders`, async ({ page }) => {
    await page.goto(route)
    const borders = await page.locator('header, footer, main section, main .bg-surface').evaluateAll(elements => elements.filter(el => {
      const style = getComputedStyle(el)
      return ['Top', 'Right', 'Bottom', 'Left'].some(side => parseFloat(style.getPropertyValue(`border-${side.toLowerCase()}-width`)) > 0)
    }).map(el => `${el.tagName}.${el.className}`))
    expect(borders).toEqual([])
  })
}

test('portfolio and portrait images have no tinted overlay or faded treatment', async ({ page }) => {
  for (const route of ['/', '/about', '/work', '/work/page/2', '/work/page/3', '/wordpress-themes']) {
    await page.goto(route)
    const treatments = await page.locator('main img').evaluateAll(images => images.flatMap(image => {
      const style = getComputedStyle(image)
      const overlays = [...image.parentElement!.children].filter(el => el !== image && getComputedStyle(el).position === 'absolute' && getComputedStyle(el).inset === '0px')
      return style.opacity !== '1' || style.filter !== 'none' || overlays.length ? [image.getAttribute('alt')] : []
    }))
    expect(treatments, route).toEqual([])
  }
})

test('contact fields retain a visible keyboard focus indicator', async ({ page }) => {
  await page.goto('/contact')
  const field = page.locator('#name')
  await expect(field).toBeEnabled()
  await field.focus()
  await expect(field).toBeFocused()
  const style = await field.evaluate(el => ({ outline: getComputedStyle(el).outlineStyle, shadow: getComputedStyle(el).boxShadow }))
  expect(style.outline !== 'none' || style.shadow !== 'none').toBe(true)
})
