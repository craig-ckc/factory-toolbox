import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://factorytoolbox.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  markdown: { syntaxHighlight: false },
  integrations: [react()],
  vite: { plugins: [tailwind()] },
})
