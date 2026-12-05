import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: () => 'index.js' },
    rollupOptions: {
      external: [
        'overlayscrollbars',
        /^react-aria-components($|\/)/,
        /^react($|\/)/,
        /^react-dom($|\/)/,
        /^@heroui\/react($|\/)/
      ]
    }
  }
})
