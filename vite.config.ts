/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Compatível com navegadores de TV antigos
  build: { target: 'es2019', sourcemap: false },
  test: { environment: 'node' },
})
