import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/plant-genetics-quiz-master/',
  plugins: [react()],
})
