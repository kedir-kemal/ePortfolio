import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Base path comes from VITE_BASE so the same code works for project sites (/repo/) and user sites (/).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  let base = env.VITE_BASE || '/'
  if (!base.startsWith('/')) base = '/' + base
  if (!base.endsWith('/')) base += '/'
  return { base, plugins: [react(), tailwindcss()] }
})
