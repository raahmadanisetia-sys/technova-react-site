// Membuat komponen bagian hero atau pembuka.
export default function Hero() {
  return (
    // Membuat area pembuka berisi judul dan ajakan bertindak.
    <section style={{ textAlign: 'center', padding: '4rem 1rem', background: '#f1f5f9' }}>
      <h1>Solusi Digital Terdepan untuk Bisnis Anda</h1>
      <p>Kami membantu transformasi digital perusahaan Anda dengan teknologi modern.</p>
      {/* Membuat tombol untuk melihat informasi lebih lanjut. */}
      <button style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '4px' }}>
        Pelajari Lebih Lanjut
      </button>
    </section>
      );
}
