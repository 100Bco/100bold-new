/* Plain-text (markdown) copy of every page, made from the page itself after `next build`.
   Reads the prerendered HTML in .next/server/app, keeps the page content (between the site nav and footer),
   converts it to markdown and writes public/md/<path>.md (/ -> public/md/index.md).
   AI agents get these files at the normal page address (src/middleware.js); people and search engines never do.
   Nothing here is written by hand, so the text cannot drift from the page. */
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { createRequire } from 'node:module'
import { execSync } from 'node:child_process'
import TurndownService from 'turndown'
import { gfm } from 'turndown-plugin-gfm'

const require = createRequire(import.meta.url)
const domino = require('@mixmark-io/domino')

const SITE = 'https://100bold.co'
const SRC = '.next/server/app'
const OUT = 'public/md'
const SKIP = (rel) => rel.startsWith('(') || rel.startsWith('pricing-site') || rel.startsWith('_not-found')

if (process.env.PRICING_ONLY === '1') { console.log('agent-md: pricing project, skipped'); process.exit(0) }
if (!existsSync(SRC)) { console.log('agent-md: no build output, skipped'); process.exit(0) }

const sha = (process.env.VERCEL_GIT_COMMIT_SHA || (() => { try { return execSync('git rev-parse HEAD').toString().trim() } catch { return 'local' } })()).slice(0, 7)
const stamp = new Date().toISOString().slice(0, 16) + 'Z'

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '_' })
td.use(gfm)
td.remove(['script', 'style', 'noscript', 'template', 'svg', 'canvas', 'video', 'audio', 'iframe', 'input', 'select', 'textarea', 'label'])
// images: keep the alt text only when it says something
td.addRule('img', { filter: 'img', replacement: (_, n) => { const a = (n.getAttribute('alt') || '').trim(); return a ? `_[Image: ${a}]_` : '' } })
// links: absolute addresses; drop empty links (logo, decorative cards)
td.addRule('a', {
  filter: (n) => n.nodeName === 'A' && n.getAttribute('href'),
  replacement: (content, n) => {
    const text = content.replace(/(^|\s)#{1,6} /g, '$1').replace(/\s+/g, ' ').trim()
    if (!text) return ''
    let href = n.getAttribute('href')
    if (href.startsWith('/')) href = SITE + (href === '/' ? '' : href)
    if (href.startsWith('#') || href.startsWith('javascript:')) return text
    return `[${text}](${href})`
  },
})

const files = []
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); const rel = relative(SRC, p); if (SKIP(rel)) continue; if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.html')) files.push(p) } }
walk(SRC)

rmSync(OUT, { recursive: true, force: true })
let n = 0
for (const file of files) {
  const rel = relative(SRC, file).replace(/\.html$/, '')
  const path = rel === 'index' ? '/' : '/' + rel
  // pages that render "not found" at build time (e.g. /answers before anything is approved) get no copy
  const metaFile = file.replace(/\.html$/, '.meta')
  if (existsSync(metaFile) && JSON.parse(readFileSync(metaFile, 'utf8')).status === 404) continue
  const doc = domino.createDocument(readFileSync(file, 'utf8'))
  const meta = (sel, attr = 'content') => doc.querySelector(sel)?.getAttribute(attr) || ''
  const title = doc.querySelector('title')?.textContent.trim() || ''
  const desc = meta('meta[name="description"]')
  const canonical = meta('link[rel="canonical"]', 'href') || SITE + (path === '/' ? '/' : path)

  const body = doc.body
  // the page itself: drop site chrome and anything hidden from people
  body.querySelectorAll('header.nk-nav-wrap, footer.nk-footer, .nk-cursor, [aria-hidden="true"], [hidden], script, style, template, noscript').forEach((el) => el.remove())
  // words that sit in separate elements (styled as lines on the page) need a space between them in text
  const html = body.innerHTML.replace(/(<\/[a-z0-9]+>|<br\s*\/?>)(?=<[a-z])/gi, '$1 ')
  let md = td.turndown(html)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/^\s*(?:[-*]|\d+\.|#{1,6})\s*$/gm, '') // list items and headings left empty
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  const footer = [
    '---',
    '',
    '100Bold · 12516 Walnut Park Crossing #200, Austin, TX 78753 · 757-773-5707 · start@100bold.co',
    `Book a call: ${SITE}/contact · All pages: ${SITE}/sitemap · Summary for AI: ${SITE}/llms.txt`,
    '',
    `<!-- agent-md check: 100bold | path=${path} | build=${sha} | generated=${stamp} -->`,
  ].join('\n')

  const head = [`# ${title}`, '', `URL: ${canonical}`, desc ? `Summary: ${desc}` : '', ''].filter((l, i) => l !== '' || i).join('\n')
  const out = `${head}\n${md}\n\n${footer}\n`
  const dest = join(OUT, (path === '/' ? 'index' : rel) + '.md')
  mkdirSync(dirname(dest), { recursive: true })
  writeFileSync(dest, out)
  n++
}
console.log(`agent-md: wrote ${n} markdown pages to ${OUT} (build ${sha})`)
