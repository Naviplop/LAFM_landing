import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // O el plugin que uses

export default defineConfig({
  plugins: [react()],
  preview: {
    allowedHosts: [
      'lafm-landing.onrender.com'
    ],
    // Asegúrate de que el puerto y el host coincidan con lo que Render necesita
    host: true, 
    port: 4173 
  },
  // Si por alguna razón estás usando el comando 'vite' en lugar de 'preview'
  server: {
    allowedHosts: [
      'lafm-landing.onrender.com'
    ]
  }
})