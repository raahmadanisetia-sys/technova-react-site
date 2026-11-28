// Mengimpor StrictMode untuk mendeteksi masalah pada pengembangan.
import { StrictMode } from 'react'
// Mengimpor fungsi untuk membuat root React.
import { createRoot } from 'react-dom/client'
// Mengimpor gaya global aplikasi.
import './index.css'
// Mengimpor komponen utama aplikasi.
import App from './App.jsx'

// Membuat root React pada elemen HTML dengan id root.
createRoot(document.getElementById('root')).render(
  // Mengaktifkan pemeriksaan tambahan pada mode pengembangan.
  <StrictMode>
    <App />
  </StrictMode>,
)
