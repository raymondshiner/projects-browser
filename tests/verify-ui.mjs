import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import registry from '../src/data/projects.json' with { type: 'json' }

const out = process.env.SHOTS || join(tmpdir(), 'shiner-shots')
mkdirSync(out, { recursive: true })
const server = process.env.BASE_URL
  ? null
  : await preview({ preview: { port: 4180, host: '127.0.0.1' } })
const origin = process.env.BASE_URL || server.resolvedUrls.local[0]
const browser = await chromium.launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {})
const errors = []
try {
  for (const width of [1440, 390, 768, 320, 1024]) {
    const page = await browser.newPage({ viewport: { width, height: width > 600 ? 1000 : 844 } })
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    const fit = async () =>
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'overflow ' + width + ' ' + page.url(),
      )
    const button = (name) => page.getByRole('button', { name })
    const count = async (n) => assert.equal(await page.locator('.project').count(), n)
    await page.goto(origin, { waitUntil: 'networkidle' })
    await fit()
    await count(registry.projects.length)
    await page.screenshot({ path: join(out, width + '.png') })
    await button('List view').click()
    await fit()
    await button('Timeline view').click()
    await fit()
    assert((await page.locator('.timeline section').count()) > 0)
    await button('Grid view').click()
    await button('Apps').click()
    await count(registry.projects.filter((p) => p.type === 'Apps').length)
    await page.getByLabel('Tech stack', { exact: true }).first().selectOption({ label: 'React' })
    await count(
      registry.projects.filter(
        (p) => p.type === 'Apps' && p.stack.some((s) => s.startsWith('React ') || s === 'React'),
      ).length,
    )
    await page.getByLabel('Search projects').fill('no matching xyz')
    await button('Reset filters').click()
    await count(registry.projects.length)
    await page.getByLabel('Sort by').selectOption({ label: 'Last updated' })
    const dates = await page.locator('time').evaluateAll((ns) => ns.map((n) => n.dateTime))
    assert.deepEqual(dates, [...dates].sort().reverse())
    await page.getByLabel('Search projects').fill('inkform')
    await count(1)
    await page.reload({ waitUntil: 'networkidle' })
    await count(1)
    await page.locator('article h2 a').first().click()
    await page.waitForSelector('.article-body')
    await fit()
    assert.equal(await page.locator('h1').textContent(), 'Ink & Form')
    await page.getByText('All projects', { exact: true }).click()
    await page.waitForSelector('.grid')
    await page.waitForTimeout(250)
    await count(1)
    await page.close()
    console.log('Verified', width)
  }
  assert.deepEqual(errors, [])
  for (const p of registry.projects) {
    const path = '/p/' + p.slug + '/'
    assert(
      readFileSync('dist' + path + 'index.html', 'utf8').includes(
        'href="https://shiner.app' + path + '"',
      ),
    )
  }
} finally {
  await browser.close()
  await server?.close()
}
