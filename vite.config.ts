import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import { legacyPaths } from './src/lib/legacy'

function legacyEntries(): Plugin {
  return {
    name: 'portfolio-legacy-entries',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const entry = bundle['index.html']
        if (!entry || entry.type !== 'asset' || typeof entry.source !== 'string')
          this.error('Expected a generated index.html')
        for (const path of Object.keys(legacyPaths)) {
          this.emitFile({ type: 'asset', fileName: `${path}/index.html`, source: entry.source })
        }
        this.emitFile({ type: 'asset', fileName: '404.html', source: entry.source })
      },
    },
  }
}
export default defineConfig({
  base: '/Portfolio/',
  plugins: [vue(), legacyEntries()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
