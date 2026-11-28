// Mengimpor aturan bawaan ESLint untuk JavaScript.
import js from '@eslint/js'
// Mengimpor daftar global yang tersedia di browser.
import globals from 'globals'
// Mengimpor aturan untuk React Hooks.
import reactHooks from 'eslint-plugin-react-hooks'
// Mengimpor aturan untuk pembaruan komponen React.
import reactRefresh from 'eslint-plugin-react-refresh'
// Mengimpor pembentuk konfigurasi ESLint.
import { defineConfig, globalIgnores } from 'eslint/config'

// Membuat konfigurasi lint untuk seluruh proyek.
export default defineConfig([
  // Mengabaikan folder hasil build.
  globalIgnores(['dist']),
  {
    // Menentukan file JavaScript dan JSX yang diperiksa.
    files: ['**/*.{js,jsx}'],
    // Menggabungkan aturan rekomendasi dan konfigurasi React.
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      // Menambahkan variabel global milik browser.
      globals: globals.browser,
      // Mengizinkan sintaks JSX pada parser.
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
