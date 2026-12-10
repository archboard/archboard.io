import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://archboard.io',
  integrations: [sitemap()],
  // One-page site: inlining the CSS (~16 KB gzipped) saves a render-blocking round trip
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
})
