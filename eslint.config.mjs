import eslint from '@eslint/js'
import globals from 'globals'

export default [
  eslint.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }]
    }
  },
  {
    files: ['**/*.test.mjs', '**/vitest.config.mjs'],
    languageOptions: {
      globals: {
        ...(globals.vitest ?? {}),
        describe: 'readonly',
        it: 'readonly',
        expect: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        vi: 'readonly'
      }
    }
  },
  {
    files: ['tests/e2e/**/*.js', 'playwright.config.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
        test: 'readonly',
        expect: 'readonly'
      }
    }
  },
  {
    ignores: ['**/dist/**', '**/node_modules/**', '**/bin/**', '**/obj/**']
  }
]
