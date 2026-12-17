import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works from any folder or static host.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 0, cssCodeSplit: false },
})
