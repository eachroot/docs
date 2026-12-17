import { parse } from 'parse5'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { groups } from '../docs/.vitepress/guides.mjs'

const dist = 'docs/.vitepress/dist'
const origin = 'https://docs.eachroot.org'
const routes = ['', ...groups.flatMap(group => group[2].map(([slug]) => slug + '.html'))]
const expected = routes.flatMap(route => ['/' + route, '/zh/' + route]).sort()
const read = file => readFileSync(dist + '/' + file, 'utf8')
const filename = path => path.endsWith('/') ? path + 'index.html' : path
const sitemap = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname).sort()
const pages = new Map()
const checks = []
const visit = (node, cb) => {
  if (node.tagName) cb(node.tagName, Object.fromEntries(node.attrs.map(a => [a.name, a.value])))
  node.childNodes?.forEach(n => visit(n, cb))
}

assert.deepEqual(sitemap, expected, 'Every guide must have both languages and be in the sitemap')
assert.equal(read('CNAME').trim(), 'docs.eachroot.org')
assert.match(read('robots.txt'), /Sitemap: https:\/\/docs\.eachroot\.org\/sitemap\.xml/)
assert(existsSync(dist + '/share.png'))
assert(existsSync(dist + '/404.html'))
const ico = readFileSync(dist + '/favicon.ico')
const sizes = ['16x16', '32x32', '48x48', '64x64']
assert.equal(ico.readUInt32LE(0), 0x00010000, 'Invalid ICO header')
assert.equal(ico.readUInt16LE(4), sizes.length, 'Unexpected ICO image count')
const layers = sizes.map((_, i) => {
  const entry = 6 + 16 * i
  const offset = ico.readUInt32LE(entry + 12)
  const length = ico.readUInt32LE(entry + 8)
  assert(offset >= 6 + 16 * sizes.length && offset + length <= ico.length, 'Invalid ICO image bounds')
  const png = ico.subarray(offset, offset + length)
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', 'Missing PNG in favicon')
  assert.equal(png.readUInt32BE(16), ico[entry])
  assert.equal(png.readUInt32BE(20), ico[entry + 1])
  return ico[entry] + 'x' + ico[entry + 1]
})
assert.deepEqual(layers.sort(), sizes, 'Unexpected favicon resolutions')
const sourcePages = readdirSync('docs', { recursive: true }).map(p => p.replaceAll('\\', '/'))
  .filter(p => p.endsWith('.md') && !p.startsWith('.vitepress/'))
assert.deepEqual(sourcePages.sort(), expected.map(p => filename(p).slice(1).replace(/\.html$/, '.md')).sort())

for (const path of expected) {
  const html = read(filename(path))
  assert(!html.includes(String.fromCodePoint(0x2197)), path)
  const zh = path.startsWith('/zh/')
  const other = zh ? path.slice(3) : '/zh' + path
  const ids = new Set(), links = new Set()
  const icons = []
  let h1 = 0, h2 = 0, canonical, lang, description, image
  const alternates = {}
  visit(parse(html), (tag, attrs) => {
    if (tag === 'html') lang = attrs.lang
    if (tag === 'h1') h1++
    if (tag === 'h2') h2++
    if (attrs.id) ids.add(attrs.id)
    if (tag === 'link' && attrs.rel === 'canonical') canonical = attrs.href
    if (tag === 'link' && attrs.rel === 'icon') {
      icons.push([attrs.href, attrs.sizes])
      if (attrs.href === '/favicon.ico') assert.equal(attrs.type, 'image/x-icon', path)
      if (attrs.href === '/book.svg') assert.equal(attrs.type, 'image/svg+xml', path)
    }
    if (tag === 'link' && attrs.rel === 'alternate') alternates[attrs.hreflang] = attrs.href
    if (tag === 'meta' && attrs.name === 'description') description = attrs.content
    if (attrs.property === 'og:image') image = attrs.content
    if (tag === 'img') assert('alt' in attrs, path + ' missing alt')
    if (tag === 'a' && attrs.href) links.add(attrs.href)
    const link = attrs.href || attrs.src
    if (!link || link.startsWith('data:')) return
    const url = new URL(link, origin + path)
    assert.equal(url.protocol, 'https:', path + ' ' + link)
    if (url.origin === origin) checks.push({ path, url })
    else {
      assert(!['remote.ethna.me', 'comments.ethna.me','pin.ethna.me'].includes(url.hostname), link)
      assert(!['script','img'].includes(tag), path + ' remote asset ' + link)
    }
  })
  assert.equal(lang, zh ? 'zh-CN' : 'en', path)
  assert.equal(h1, 1, path)
  assert(h2 >= 2 && description?.length > 10, path)
  assert.equal(canonical, origin + path, path)
  assert.deepEqual(icons, [
    ['/favicon.ico', sizes.join(' ')],
    ['/book.svg', 'any']
  ], path + ' needs the ICO fallback followed by the SVG icon')
  assert.equal(image, origin + '/share.png', path)
  assert.equal(alternates['zh-CN'], origin + (zh ? path : other))
  assert.equal(alternates.en, origin + (zh ? other : path))
  assert.equal(alternates['x-default'], alternates.en)
  assert(links.has(other), path + ' needs a language switch')
  assert(links.has('https://status.eachroot.org/' + (zh ? 'zh/' : '')), path + ' missing status link')
  assert(!html.includes('https://ethna.me/ipfs/'), path + ' unsupported public gateway route')
  if (path.endsWith('/')) for (const route of routes.slice(1)) assert(links.has(path + route), route)
  pages.set(path, ids)
}
for (const {path, url} of checks) {
  const loc = decodeURIComponent(url.pathname)
  assert(existsSync(dist + filename(loc)), path + ' links to ' + loc)
  if (url.hash && pages.has(loc)) assert(pages.get(loc).has(decodeURIComponent(url.hash.slice(1))), path + ' ' + url.href)
}
console.log(expected.length + ' bilingual pages, ' + checks.length + ' internal links, fragments and assets passed')
