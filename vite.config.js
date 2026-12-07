import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/532drills/',
  plugins: [react()],
  server: {
    open: true,
  },
})