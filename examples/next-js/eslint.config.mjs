import { defineConfig, includeIgnoreFile } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ignorePath = path.join(path.dirname(fileURLToPath(import.meta.url)), '.gitignore')

export default defineConfig([
  includeIgnoreFile(ignorePath, { gitignoreResolution: true }),
  ...nextVitals
])
