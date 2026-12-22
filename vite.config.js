import { relative, join, sep } from 'node:path'
import { defineConfig } from 'vite'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'offline-atlas',
      generateBundle(_, bundle) {
        const assets = readdirSync('public', {
          recursive: true,
          withFileTypes: true,
        })
          .filter((entry) => entry.isFile())
          .map((entry) =>
            relative('public', join(entry.parentPath, entry.name))
              .split(sep)
              .join('/'),
          )
          .sort()
        const paths = [
          './',
          ...assets.map((f) => './' + f),
          ...Object.keys(bundle).map((f) => './' + f),
        ]
        const hash = createHash('sha256')
          .update(JSON.stringify(paths))
          .update(readFileSync('index.html'))
        assets.forEach((f) => hash.update(readFileSync('public/' + f)))
        const sw = readFileSync('src/offline.js', 'utf8')
        this.emitFile({
          fileName: 'sw.js',
          type: 'asset',
          source:
            'const cacheName="senagat-' +
            hash.update(sw).digest('hex').slice(0, 12) +
            '", paths=' +
            JSON.stringify(paths) +
            ';\n' +
            sw,
        })
      },
    },
  ],
})
