import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/web/',  // nama folder repo: "web"
  plugins: [react()],
})
