import { readFileSync, writeFileSync } from 'node:fs'

// The file build uses one classic IIFE bundle, so file:// needs no module fetches.
const path = new URL('../dist-file/index.html', import.meta.url)
const html = readFileSync(path, 'utf8')
    .replace(/<script type="module" crossorigin/g, '<script defer')
    .replace(/\s*<link rel="modulepreload"[^>]*>/g, '')
    .replace(/ crossorigin/g, '')
writeFileSync(path, html)
