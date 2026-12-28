import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'

// pouch.webp sits in the repo root and is referenced from inline JS,
// so Vite can't detect it. Copy it into the build output explicitly.
const copyPouch = {
  name: 'copy-pouch',
  apply: 'build',
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'pouch.webp', source: readFileSync('pouch.webp') })
  },
}

export default defineConfig({ plugins: [copyPouch] })
