import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://factorytoolbox.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  integrations: [react()],
  markdown: { syntaxHighlight: false },
  vite: { plugins: [tailwindcss()] },
})
