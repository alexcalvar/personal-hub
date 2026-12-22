import { readdirSync } from 'node:fs'
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

// Reglas de dependencias: app -> modules, pages, shared; modules y pages -> solo shared
const moduleNames = readdirSync(new URL('./src/modules', import.meta.url))

function forbidImports(files, regex, message) {
  return {
    files: [files],
    ignores: ['**/*.test.{ts,tsx}'],
    rules: {
      'no-restricted-imports': ['error', { patterns: [{ regex, message }] }],
    },
  }
}

const boundaries = [
  ...moduleNames.map((name) => {
    const others = ['app', 'modules', ...moduleNames.filter((other) => other !== name)]
    return forbidImports(
      `src/modules/${name}/**/*.{ts,tsx}`,
      // "pages" con dos o más "../" es src/pages; con uno, las páginas del propio módulo
      `^(\\.\\./)+(${others.join('|')})(/|$)|^(\\.\\./){2,}pages(/|$)`,
      'Un módulo solo puede importar de shared o de sí mismo.',
    )
  }),
  forbidImports(
    'src/pages/**/*.{ts,tsx}',
    '^(\\.\\./)+(app|modules)(/|$)',
    'Las páginas del portal solo pueden importar de shared.',
  ),
  forbidImports(
    'src/shared/**/*.{ts,tsx}',
    '^(\\.\\./)+(app|modules|pages)(/|$)',
    'shared no puede depender del resto de la aplicación.',
  ),
]

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  ...boundaries,
])
