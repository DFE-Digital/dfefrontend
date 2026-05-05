import { createHash } from 'node:crypto'
import { mkdirSync, writeFileSync, readFileSync, copyFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as sass from 'sass'
import * as esbuild from 'esbuild'

const root = dirname(fileURLToPath(import.meta.url))
const pkgRoot = join(root, '..')
const outDir = join(pkgRoot, 'dist')
const entryScss = join(pkgRoot, 'src', 'dfe.scss')
const entryJs = join(pkgRoot, 'src', 'index.mjs')
const pkg = JSON.parse(readFileSync(join(pkgRoot, 'package.json'), 'utf8'))
const version = pkg.version || '0.0.0'

mkdirSync(outDir, { recursive: true })

const assetNames = ['dfe-logo-white.png', 'dfe-logo-black.png']
const assetsDir = join(pkgRoot, 'assets')
for (const name of assetNames) {
  const from = join(assetsDir, name)
  if (existsSync(from)) {
    copyFileSync(from, join(outDir, name))
    console.log('Copied asset', name, '→ dist')
  }
}

const loadPaths = [
  join(pkgRoot, 'node_modules'),
  join(pkgRoot, '..', '..', 'node_modules')
]

const sassOpts = {
  loadPaths,
  silenceDeprecations: ['legacy-js-api']
}

const expanded = sass.compile(entryScss, { ...sassOpts, style: 'expanded' })
const compressed = sass.compile(entryScss, { ...sassOpts, style: 'compressed' })

writeFileSync(join(outDir, 'dfe.css'), expanded.css)
writeFileSync(join(outDir, 'dfe.min.css'), compressed.css)
console.log('Wrote dfe.css, dfe.min.css')

await esbuild.build({
  entryPoints: [entryJs],
  bundle: true,
  format: 'esm',
  minify: true,
  platform: 'browser',
  outfile: join(outDir, 'dfe-frontend.esm.min.js'),
  target: ['es2020']
})
console.log('Wrote dfe-frontend.esm.min.js')

await esbuild.build({
  entryPoints: [entryJs],
  bundle: true,
  format: 'iife',
  minify: true,
  platform: 'browser',
  outfile: join(outDir, 'dfe-frontend.iife.min.js'),
  globalName: 'DfeFrontend',
  target: ['es2020']
})
console.log('Wrote dfe-frontend.iife.min.js')

/** Subresource integrity sha384 hashes for CDN `<link integrity=` / `crossorigin` */
function sha384Base64(buf) {
  const hash = createHash('sha384').update(buf).digest('base64')
  return `sha384-${hash}`
}

const npmPackageName = pkg.name || '@dfedigital/dfe-frontend'

const manifest = {
  version,
  generated: new Date().toISOString(),
  npm: {
    package: npmPackageName,
    version
  },
  cdn: {
    note:
      'After publish, static assets are available via npm CDNs using versioned URLs (immutable caching).',
    examples: {
      jsdelivr: `https://cdn.jsdelivr.net/npm/${npmPackageName}@${version}/dist/`,
      unpkg: `https://unpkg.com/${npmPackageName}@${version}/dist/`
    }
  },
  assets: {}
}

for (const name of [
  'dfe.css',
  'dfe.min.css',
  'dfe-frontend.esm.min.js',
  'dfe-frontend.iife.min.js',
  ...assetNames.filter((n) => existsSync(join(outDir, n)))
]) {
  const p = join(outDir, name)
  const body = readFileSync(p)
  manifest.assets[name] = {
    path: `dist/${name}`,
    integrity: sha384Base64(body),
    size: body.length
  }
}

writeFileSync(join(outDir, 'manifest.json'), JSON.stringify(manifest, null, 2))
console.log('Wrote manifest.json (SRI sha384 for each file)')
