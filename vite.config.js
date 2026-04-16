import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        port: 3003,
        host: true,
        open: false,
        proxy: {
            '/api': { target: 'http://localhost:5001', changeOrigin: true },
            '/uploads': { target: 'http://localhost:5001', changeOrigin: true },
        },
    },
    preview: {
        port: 3003,
        host: true,
        proxy: {
            '/api': { target: 'http://localhost:5001', changeOrigin: true },
            '/uploads': { target: 'http://localhost:5001', changeOrigin: true },
        },
    },
})
