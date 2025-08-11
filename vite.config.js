import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Edit 'base' after you know your repo name: e.g., '/mein-repo/'
export default defineConfig({
  plugins: [react()],
  base: '/ki-vergleich/', // change to '/<REPO>/' if deploying to user.github.io/<REPO>/
})
