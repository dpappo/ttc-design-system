import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Separate bundles keep the documentation and the magazine independently portable.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react()],
  ...(mode === 'transfer'
    ? { root: 'transfer', publicDir: false, build: { outDir: '../dist/transfer', emptyOutDir: true } }
    : {}),
}))
