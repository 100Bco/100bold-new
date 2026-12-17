// Writes src/data/lastmod.json: the date each public page's own source last changed in git.
// sitemap.xml reads it, so <lastmod> shows real edit dates instead of the build time.
// Runs before every build; when git history is not available (e.g. on Vercel) it keeps the committed file.
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const APP = 'src/app/(site)'
const OUT = 'src/data/lastmod.json'

const git = (args) => execSync(`git ${args}`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
try {
  if (git('rev-parse --is-shallow-repository') === 'true') throw new Error('shallow')
} catch {
  console.log('lastmod: no full git history here, keeping', OUT)
  process.exit(0)
}

// The page file plus the files it imports directly from @/data and @/components (one level),
// and any opengraph-image in the same folder. Site-wide parts (nav, footer) are left out on purpose.
function sources(pageFile) {
  const files = new Set([pageFile])
  const dir = path.dirname(pageFile)
  for (const f of fs.readdirSync(dir)) if (f.startsWith('opengraph-image')) files.add(path.join(dir, f))
  const src = fs.readFileSync(pageFile, 'utf8')
  for (const [, spec] of src.matchAll(/from '@\/((?:data|components)\/[^']+)'/g)) {
    for (const ext of ['', '.js', '.jsx']) {
      const p = 'src/' + spec + ext
      if (fs.existsSync(p) && fs.statSync(p).isFile()) { files.add(p); break }
    }
  }
  return [...files]
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (e.name === 'page.jsx') out.push(p)
  }
  return out
}

const result = {}
for (const page of walk(APP)) {
  const route = '/' + path.relative(APP, path.dirname(page)).split(path.sep).join('/')
  const files = sources(page).map((f) => `"${f}"`).join(' ')
  const date = git(`log -1 --format=%cI -- ${files}`)
  if (date) result[route === '/' ? '/' : route.replace(/\/$/, '')] = date.slice(0, 10)
}
const sorted = Object.fromEntries(Object.entries(result).sort(([a], [b]) => a.localeCompare(b)))
fs.writeFileSync(OUT, JSON.stringify(sorted, null, 2) + '\n')
console.log('lastmod: wrote', Object.keys(sorted).length, 'routes to', OUT)
