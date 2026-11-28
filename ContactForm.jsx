// Mengimpor hook React untuk menyimpan dan mengubah state.
import { useState } from 'react';

// Membuat komponen formulir kontak.
export default function ContactForm() {
  // Menyimpan nilai seluruh kolom formulir.
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  // Menyimpan status apakah formulir berhasil dikirim.
  const [submitted, setSubmitted] = useState(false);

  // Memperbarui state ketika pengguna mengubah kolom formulir.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Memproses pengiriman formulir.
  const handleSubmit = (e) => {
    // Mencegah halaman dimuat ulang saat formulir dikirim.
    e.preventDefault();
    // Memeriksa apakah semua kolom telah diisi.
    if (formData.nama && formData.email && formData.pesan) {
      // Menampilkan pesan berhasil jika data lengkap.
      setSubmitted(true);
    } else {
      // Menampilkan peringatan jika ada kolom kosong.
      alert('Mohon isi semua kolom!');
    }
  };

  return (
    // Membuat bagian formulir kontak.
    <section style={{ maxWidth: '400px', margin: '2rem auto', padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Hubungi Kami</h2>
      {/* Menampilkan pesan sukses atau formulir sesuai status. */}
      {submitted ? (
        <div style={{ color: 'green', padding: '1rem' }}>
          <h3>Terima kasih, {formData.nama}!</h3>
          <p>Pesan Anda telah kami terima. Kami akan menghubungi ke {formData.email}.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" name="nama" placeholder="Nama Lengkap" value={formData.nama} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email Perusahaan" value={formData.email} onChange={handleChange} />
          <textarea name="pesan" placeholder="Pesan Konsultasi" value={formData.pesan} onChange={handleChange} />
          <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '0.5rem', border: 'none' }}>
            Kirim Pesan
          </button>
        </form>
      )}
    </section>
  );
}
