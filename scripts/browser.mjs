import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { serve } from 'vitepress'
import { groups } from '../docs/.vitepress/guides.mjs'

const live = process.argv.includes('--live')
const app = live ? null : await serve({ root: 'docs', port: 0 })
const origin = live ? 'https://docs.eachroot.org' : 'http://localhost:' + app.server.address().port
const browser = await chromium.launch({ channel: 'chrome' })
const errors = []
const page = await browser.newPage({ viewport: { width: 1366, height: 800 }, colorScheme: 'light' })
page.setDefaultTimeout(live ? 25000 : 8000)
page.on('pageerror', err => errors.push(err.message))
page.on('response', res => {
  if (res.status() >= 400 && !res.url().includes('/missing-doc-test')) errors.push(res.status() + ' ' + res.url())
})
async function open(path) {
  const response = await page.goto(origin + path)
  assert.equal(response.status(), 200, path)
  await page.locator('h1').first().waitFor()
  // An SSR heading can appear before the route chunk mounts the keyboard listeners.
  await page.waitForFunction(() => Boolean(document.getElementById('app')?.__vue_app__))
  await page.evaluate(() => document.fonts.ready)
}
async function fits() {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  assert(overflow <= 1, 'Horizontal overflow ' + overflow + ' on ' + page.url())
}
try {
  for (const [locale, terms] of [
    ['/', [['pairing', 'kinlink/pair'], ['backup', 'kinpage/backup'], ['root CID', 'kinpin/verify']]],
    ['/zh/', [['配对', 'kinlink/pair'], ['备份', 'kinpage/backup'], ['自建', 'hosting/choose'], ['评论', 'kintalk/embed'], ['安装', 'kinpage/install']]]
  ]) {
    await open(locale)
    await fits()
    for (const [term, target] of terms) {
      await page.keyboard.press('Control+k')
      const input = page.locator('#localsearch-input')
      await input.fill(term)
      const match = page.locator('a.result[href^="' + locale + target + '.html"]').first()
      await match.waitFor({ state: 'attached' })
      console.log('Search OK', term, target)
      if (term === '配对') {
        await match.click()
        await page.waitForURL('**/zh/kinlink/pair.html*')
        await page.locator('.VPNavBarTranslations').hover()
        await page.locator('.VPNavBarTranslations a[lang="en"]').click()
        await page.waitForURL('**/kinlink/pair.html*')
        assert.equal(new URL(page.url()).pathname, '/kinlink/pair.html')
        await open(locale)
      } else {
        await page.keyboard.press('Escape')
        await input.waitFor({ state: 'hidden' })
      }
    }
  }

  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await open('/zh/')
  await page.locator('.primary').click()
  await page.waitForURL('**/zh/start/first-site.html')
  await page.locator('.VPNavBarHamburger').click()
  await page.locator('.VPNavScreen button.title').click()
  await page.locator('.VPNavScreen a[href="/start/first-site.html"]').click()
  await page.waitForURL('**/start/first-site.html')
  assert.equal(new URL(page.url()).pathname, '/start/first-site.html')
  await page.locator('.VPLocalNav .menu').first().click()
  await page.locator('.VPSidebar a[href="/kinpage/backup.html"]').click()
  await page.waitForURL('**/kinpage/backup.html')

  await page.setViewportSize({ width: 320, height: 760 })
  const routes = live ? ['kinpage/backup','kinpin/verify','kintalk/embed','kinlink/pair'] : groups.flatMap(g => g[2].map(([slug]) => slug))
  for (const locale of ['/', '/zh/']) {
    await open(locale)
    await fits()
    for (const slug of routes) {
      await open(locale + slug + '.html')
      await fits()
    }
  }
  const missing = await page.goto(origin + '/missing-doc-test')
  assert.equal(missing.status(), 404)
  await page.locator('.missing a[href="/zh/"]').waitFor()
  assert.deepEqual(errors, [])
  console.log('Browser passed', origin, 'search, language, mobile menus, narrow pages and 404')
} finally {
  await browser.close()
  app?.server.close()
}
