import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.NETLIFY ? '/' : '/Tic-Tac-Toe/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})