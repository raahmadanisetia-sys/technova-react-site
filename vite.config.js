// Mengimpor plugin React untuk mendukung JSX pada Vite.
import react from '@vitejs/plugin-react'
// Mengimpor fungsi untuk membuat konfigurasi Vite.
import { defineConfig } from 'vite'
// Mengimpor variabel lingkungan untuk konfigurasi GitHub Pages.
import { env } from 'node:process'

// Mengatur konfigurasi server pengembangan Vite.
// https://vite.dev/config/
export default defineConfig({
  // Menyesuaikan jalur aset untuk GitHub Pages dan pengembangan lokal.
  base: env.GITHUB_REPOSITORY
    ? `/${env.GITHUB_REPOSITORY.split('/')[1]}/`
    : '/',
  // Mengaktifkan plugin React.
  plugins: [react()],
})
