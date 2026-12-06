import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import profile from './src/data/profile.ts'
import { fillPlaceholders, htmlPlaceholders } from './src/lib/meta.ts'

/** Fills the page title and description in index.html from src/data/profile.ts. */
function profileMeta(): Plugin {
  return {
    name: 'profile-meta',
    transformIndexHtml: (html) => fillPlaceholders(html, htmlPlaceholders(profile)),
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), profileMeta()],
})
