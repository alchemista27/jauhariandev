import { test, expect } from '@playwright/test'

test('features Al Fida on home using its existing project data', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Featured Projects' }) })
  const title = 'Sistem Informasi Manajemen Terintegrasi Al Fida'
  const card = section.locator('a.group').filter({ has: page.getByRole('heading', { name: title, exact: true }) })
  await expect(card).toHaveCount(1)
  await expect(card).toHaveAttribute('href', 'https://auth.alfida.or.id')
  await expect(card.getByRole('img', { name: title })).toHaveAttribute('src', '/images/alfida-collage.webp')
  for (const name of ['JauharPOS', 'JInventori', 'Quantum Celebes']) {
    await expect(section.getByRole('heading', { name, exact: true })).toBeVisible()
  }
})
test('home shows heading and featured projects', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Crafting digital')
  await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible()
  await expect(page.getByRole('link', { name: /View My Work/i })).toHaveAttribute('href', '/work')
})

for (const [width, columns] of [[375, 1], [768, 2], [1440, 3]]) {
  test(`featured projects fit a ${width}px viewport in ${columns} columns`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Featured Projects' }) })
    const cards = section.locator('a.group')
    await expect(cards).toHaveCount(4)
    const boxes = await cards.evaluateAll(elements => elements.map(element => {
      const rect = element.getBoundingClientRect()
      const image = element.querySelector('img')!
      return { x: rect.x, right: rect.right, y: rect.y, loaded: image.complete && image.naturalWidth > 0 }
    }))
    expect(new Set(boxes.map(box => Math.round(box.x))).size).toBe(columns)
    expect(boxes.every(box => box.x >= 0 && box.right <= width && box.loaded)).toBeTruthy()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy()
  })
}

test('featured projects highlight JauharPOS and JInventori using their existing project details', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('section').filter({ has: page.getByRole('heading', { name: 'Featured Projects' }) })
  const cards = section.locator('a.group')
  await expect(cards).toHaveCount(4)
  for (const project of [
    { title: 'JauharPOS', href: 'https://jauharpos.vercel.app', image: '/images/jauharpos-collage.webp', description: 'A web-based point of sale application for managing stock, SKUs, and sales reports.' },
    { title: 'JInventori', href: 'https://jinventori.vercel.app', image: '/images/jinventori-collage.webp', description: 'A web-based inventory management system for tracking warehouse stock and deliveries.' },
    { title: 'Quantum Celebes', href: 'https://quantumcelebesagro.com/', image: '/images/quantum-celebes.webp', description: 'An export company from Makassar, Indonesia, specializing in commodities such as Turmeric, Butterfly Pea Flower, Coffee, and Cavendish Bananas.' }
  ]) {
    const card = cards.filter({ has: page.getByRole('heading', { name: project.title, exact: true }) })
    await expect(card).toBeVisible()
    await expect(card).toHaveAttribute('href', project.href)
    await expect(card.getByRole('img', { name: project.title })).toHaveAttribute('src', project.image)
    await expect(card).toContainText(project.description)
  }
})
