import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Base path is set at build time so the same source works locally and on GH Pages.
// Pages serves the project under /<repo-name>/ unless using a CNAME.
const repoBase = process.env.VITE_BASE ?? '/'

export default defineConfig({
  base: repoBase,
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2022',
    sourcemap: false,
  },
})
