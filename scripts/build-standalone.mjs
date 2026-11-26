/**
 * Builds a single, self-contained HTML file that works from file:// with no server.
 * Run with: npm run build:standalone
 *
 * Vite does the heavy lifting (STANDALONE=1 inlines dynamic imports and assets);
 * this script folds the emitted JS/CSS into index.html and inlines the few
 * textures that are referenced by string path rather than imported.
 */
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const dist = join(root, 'dist')
const output = join(root, 'Our-Burning-Planet.html')

const nodeOptions = process.env.NODE_OPTIONS ?? ''
const heapFlag = '--max-old-space-size=4096'
const build = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'build'], {
  cwd: root,
  shell: process.platform === 'win32',
  env: {
    ...process.env,
    STANDALONE: '1',
    NODE_OPTIONS: nodeOptions.includes('--max-old-space-size') ? nodeOptions : `${nodeOptions} ${heapFlag}`.trim(),
  },
  stdio: 'inherit',
})
if (build.error) throw build.error
if (build.status !== 0) process.exit(build.status ?? 1)

let html = readFileSync(join(dist, 'index.html'), 'utf8')

const scriptTag = html.match(/<script\b[^>]*\bsrc="([^"]+\.js)"[^>]*><\/script>/i)
const styleTag = html.match(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/i)
if (!scriptTag || !styleTag) throw new Error('Unexpected dist/index.html — could not find JS/CSS tags')

const localPath = (ref) => join(dist, ref.replace(/^\.?\//, ''))

const mime = {
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
}
const dataUri = (file) => {
  const ext = file.slice(file.lastIndexOf('.')).toLowerCase()
  return `data:${mime[ext] ?? 'application/octet-stream'};base64,${readFileSync(file).toString('base64')}`
}

// Inline any asset URLs that Vite left as files (fonts, images referenced from CSS).
const inlineCssUrls = (css) =>
  css.replace(/url\((["']?)([^)"']+)\1\)/g, (match, quote, ref) => {
    if (/^(data:|#|%23|blob:)/.test(ref) || ref.includes('#')) return match
    const file = localPath(ref)
    if (!existsSync(file)) throw new Error(`Missing CSS asset: ${ref}`)
    return `url(${quote}${dataUri(file)}${quote})`
  })

let css = inlineCssUrls(readFileSync(localPath(styleTag[1]), 'utf8'))
let js = readFileSync(localPath(scriptTag[1]), 'utf8')

if (/\bimport\s*\(/.test(js)) {
  throw new Error('Standalone bundle still contains dynamic imports — check vite.config.js')
}

// EarthGlobe loads its textures by string path (not an import), so inline those here.
js = js.replace(/(["'])\/textures\/([^"']+)\1/g, (match, quote, name) => {
  const file = join(dist, 'textures', name)
  if (!existsSync(file)) throw new Error(`Missing texture: ${name}`)
  return quote + dataUri(file) + quote
})

// Inlined scripts must not contain a literal </script> sequence.
js = js.replace(/<\/script/gi, '<\\/script')

html = html
  .replace(scriptTag[0], '__INLINE_SCRIPT__')
  .replace(styleTag[0], '__INLINE_STYLE__')
  .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, '')

if (/<script\b[^>]*\bsrc=|<link\b[^>]*rel="stylesheet"[^>]*href=/i.test(html)) {
  throw new Error('Standalone HTML still has external script/style references')
}

html = html
  .replace('__INLINE_SCRIPT__', `<script type="module">${js}</script>`)
  .replace('__INLINE_STYLE__', `<style>${css}</style>`)

writeFileSync(output, html)
console.log(`Standalone file written: ${output} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB)`)
