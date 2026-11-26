import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set STANDALONE=1 to produce one self-contained HTML file that opens from disk.
const standalone = process.env.STANDALONE === '1'

export default defineConfig({
  plugins: [react()],
  base: standalone ? './' : process.env.GITHUB_ACTIONS ? '/OUR_BURNING_PLANET/' : '/',
  server: { port: 5173 },
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: standalone ? 20000 : 1200,
    cssCodeSplit: !standalone,
    assetsInlineLimit: standalone ? 100000000 : 4096,
    rollupOptions: standalone
      ? { output: { inlineDynamicImports: true } }
      : {},
  },
})
