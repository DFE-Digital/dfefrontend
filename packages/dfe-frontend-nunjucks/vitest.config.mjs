import { defineConfig } from 'vitest/config'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  root: dir,
  test: {
    environment: 'node',
    include: ['src/**/*.test.mjs']
  }
})
