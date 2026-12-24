import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { flows } from '../src/process/flows.js'
import { sites } from '../src/data.js'
import { technology, bookUrl } from '../src/technology.js'
import { readFileSync } from 'node:fs'
const photos = JSON.parse(readFileSync('src/photos.json', 'utf8'))
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  page.on('pageerror', console.error)
  page.setDefaultTimeout(7500)
  await page.goto(process.env.ATLAS_URL || 'http://localhost:4173/')
  await page.locator('.intro').waitFor()
  await page.locator('.intro').waitFor({ state: 'hidden' })
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'day')
  await page.getByText('Energetika', { exact: false }).first().click()
  assert.equal(await page.locator('.pin').count(), 2)
  await page.locator('aside button').nth(1).click()
  await page.locator('.pin').filter({ hasText: 'Daşoguz' }).click()
  assert.equal(await page.locator('.rows button').count(), 2)
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await page.context().setOffline(true)
  const opened = page.waitForEvent('popup')
  await page.locator('.rows button').first().click()
  const detail = await opened
  await detail.locator('.factory h1').waitFor()
  assert.equal(await detail.locator('html').getAttribute('data-theme'), 'day')
  await detail.getByRole('button', { name: 'Gijeki görnüş' }).click()
  await page.locator('html[data-theme="night"]').waitFor({ state: 'attached' })
  await detail.getByRole('button', { name: 'Gündizki görnüş' }).click()
  await page.locator('html[data-theme="day"]').waitFor({ state: 'attached' })
  assert.match(detail.url(), /#\/karhana\/dashoguz/)
  assert.equal(await detail.locator('.sheet').count(), 0)
  const closed = detail.waitForEvent('close')
  await detail.getByText('Yza dolan').click()
  await closed
  assert.equal(await page.locator('.rows button').count(), 2)
  await page.getByLabel('Ýap', { exact: true }).click()
  await page.waitForTimeout(700)
  await page.getByLabel('Ýakynlaşdyr').click()
  await page.getByLabel('Başky görnüş').click()
  await page.waitForTimeout(800)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.reload()
  await page.locator('html[data-theme="day"]').waitFor({ state: 'attached' })
  await page.evaluate(async () => {
    const image = new Image()
    image.src = './atlas-day.webp'
    await image.decode()
  })
  await page.locator('aside button').filter({ hasText: 'Energetika' }).click()
  assert.equal(await page.locator('.preview-strip button').count(), 2)
  await page.locator('.open-list').click()
  assert.equal(await page.locator('.rows button').count(), 2)
  await page.locator('.brand').click()
  await page.getByLabel('Ýakynlaşdyr').click()
  await page.waitForTimeout(650)
  const scale = await page.locator('.scale div').textContent()
  await page.locator('.preview-strip button').first().click()
  await page.locator('.factory h1').waitFor()
  assert.match(page.url(), /karhana\/garabogaz/)
  await page.goBack()
  await page.locator('.mobile').waitFor()
  assert.equal(await page.locator('.scale div').textContent(), scale)
  await page.locator('input').fill('tejen')
  await page.locator('.rows button').first().click()
  await page.locator('.factory h1').waitFor()
  assert.match(await page.locator('article').textContent(), /Tejenkarbamid/)
  await page.getByText('Önümçilik tehnologiýasy').waitFor()
  assert.equal(await page.locator('.reaction').count(), 2)
  assert.equal(await page.locator('.book').count(), 3)
  const first = await page.locator('.cover img').getAttribute('src')
  await page.locator('.gallery .next').click()
  assert.notEqual(await page.locator('.cover img').getAttribute('src'), first)
  await page.locator('.cover').click()
  await page.keyboard.press('ArrowLeft')
  assert.equal(await page.locator('dialog img').getAttribute('src'), first)
  await page.keyboard.press('Escape')
  await page.locator('dialog').waitFor({ state: 'hidden' })
  assert.equal(await page.locator('.factory').count(), 1)
  await page.locator('.show-process').click()
  const diagram = page.locator('.process-view')
  assert.equal(await diagram.locator('.unit').count(), 10)
  await diagram.getByLabel('Indiki enjam').click()
  assert.equal(
    await diagram.locator('.unit-info strong').textContent(),
    'Ikinji reaktor',
  )
  await diagram.getByLabel('Shemany ulalt').click()
  await diagram.locator('dialog[open]').waitFor()
  await diagram.getByLabel('Doly görnüş').click()
  await diagram.getByLabel('Sintez sütüni', { exact: true }).click()
  assert.match(await diagram.locator('.unit-info code').textContent(), /2NH₃/)
  await page.keyboard.press('Escape')
  await diagram.locator('dialog').waitFor({ state: 'detached' })
  assert.equal(
    await diagram.locator('.unit-info strong').textContent(),
    'Sintez sütüni',
  )
  await diagram.getByRole('button', { name: 'Karbamid', exact: true }).click()
  assert.equal(await diagram.locator('.unit').count(), 8)
  const download = page.waitForEvent('download')
  await diagram.getByLabel('Shemany ýükle').click()
  const drawing = readFileSync(await (await download).path(), 'utf8')
  assert.ok(
    await page.evaluate((s) => {
      const doc = new DOMParser().parseFromString(s, 'image/svg+xml')
      return (
        !doc.querySelector('parsererror') &&
        doc.querySelectorAll('.unit').length === 8
      )
    }, drawing),
  )
  await page.getByText('Yza dolan').click()
  await page.locator('.rows').waitFor()
  assert.equal(await page.locator('input').inputValue(), 'tejen')
  await page.getByLabel('Ýap', { exact: true }).click()
  await page.getByRole('button', { name: 'Gijeki görnüş' }).click()
  await page.locator('html[data-theme="night"]').waitFor({ state: 'attached' })
  await page.reload()
  await page.locator('.atlas').waitFor()
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'night')
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.evaluate(() => {
    window.open = () => null
  })
  await page.locator('.pin').filter({ hasText: 'Garabogaz' }).click()
  await page.locator('.factory h1').waitFor()
  assert.match(page.url(), /karhana\/garabogaz/)
  await page.goBack()
  await page.locator('.atlas').waitFor()
  const files = new Set()
  for (const { slug } of sites) {
    assert.ok(technology[slug].steps.length >= 3, slug)
    for (const flow of flows[slug]) {
      flow.phases.forEach(([, units], i) => {
        assert.ok(units.length > 0, slug)
        for (const [, label, info] of units)
          assert.ok(label && (info || technology[slug].steps[i]?.[1]), slug)
      })
    }
    assert.ok(photos[slug].length >= 2, slug)
    photos[slug].forEach((photo) => files.add(photo.src))
    technology[slug].books?.forEach(([book, pages]) =>
      files.add(bookUrl(book, pages)),
    )
  }
  await page.evaluate(
    async (files) => {
      for (const src of files) {
        if (src.endsWith('.pdf')) {
          const response = await fetch(src)
          if (
            !response.ok ||
            (await (await response.blob()).slice(0, 4).text()) !== '%PDF'
          )
            throw Error(src)
        } else {
          const image = new Image()
          image.src = src
          await image.decode()
        }
      }
    },
    [...files],
  )
  console.log(
    'PASS',
    sites.length,
    'sites,',
    files.size,
    'offline photos and PDFs',
  )
} finally {
  await browser.close()
}
