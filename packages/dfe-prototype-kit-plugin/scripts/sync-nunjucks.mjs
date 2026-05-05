import { cpSync, mkdirSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const pluginRoot = join(root, '..')
const src = join(pluginRoot, '..', 'dfe-frontend-nunjucks', 'src', 'dfe')
const dest = join(pluginRoot, 'nunjucks', 'dfe')

if (!existsSync(src)) {
  console.warn('Nunjucks source missing, skipping copy:', src)
  process.exit(0)
}

mkdirSync(dirname(dest), { recursive: true })
cpSync(src, dest, { recursive: true })
console.log('Synced nunjucks macros to', dest)
