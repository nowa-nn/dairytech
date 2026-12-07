import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS || process.env.GH_PAGES ? '/dairytech/' : '/',
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/*.~tmp', '**/капля.jpg*', '**/public/images/**'],
    },
  },
})
