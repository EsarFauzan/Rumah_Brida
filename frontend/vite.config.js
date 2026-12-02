import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// ESM tidak punya __dirname global; turunkan dari import.meta.url.
const dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // Dipakai komponen Lightswind: import { cn } from '@/components/lib/utils'
      '@': path.resolve(dirname, 'src'),
    },
  },
})
