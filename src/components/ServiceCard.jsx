// Membuat kartu untuk menampilkan satu layanan.
export default function ServiceCard({ title, description, icon }) {
  return (
    // Membuat wadah kartu layanan.
    <div style={{ border: '1px solid #cbd5e1', padding: '1.5rem', borderRadius: '8px', width: '250px' }}>
      {/* Menampilkan ikon layanan. */}
      <div style={{ fontSize: '2rem' }}>{icon}</div>
      {/* Menampilkan judul dan deskripsi layanan. */}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
