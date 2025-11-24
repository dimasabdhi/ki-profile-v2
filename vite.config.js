import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// JANGAN IMPORT tailwindcss lagi
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // atau bisa '0.0.0.0'
    port: 5173,
    }  
})
