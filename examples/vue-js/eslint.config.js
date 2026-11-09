import { defineConfig, includeIgnoreFile } from 'eslint/config'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ignorePath = path.join(path.dirname(fileURLToPath(import.meta.url)), '.gitignore')

export default defineConfig([
  includeIgnoreFile(ignorePath, { gitignoreResolution: true }),
  js.configs.recommended,
  pluginVue.configs['flat/essential'],
  skipFormatting
])
