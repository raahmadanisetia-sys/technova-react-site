// Mengimpor komponen kartu layanan.
import ServiceCard from './ServiceCard';

// Membuat komponen bagian layanan.
export default function ServicesSection() {
  // Menyimpan data seluruh layanan dalam sebuah array.
  const dataLayanan = [
    { id: 1, title: 'Web Development', description: 'Pengembangan web responsif dan cepat.', icon: '💻' },
    { id: 2, title: 'Mobile Apps', description: 'Aplikasi Android dan iOS berkualitas.', icon: '📱' },
    { id: 3, title: 'UI/UX Design', description: 'Desain antarmuka modern dan intuitif.', icon: '🎨' },
  ];
  return (
    // Membuat bagian yang menampilkan daftar layanan.
    <section style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Layanan Kami</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
        {/* Mengubah setiap data layanan menjadi kartu. */}
        {dataLayanan.map((item) => (
          <ServiceCard 
            key={item.id} 
            title={item.title} 
            description={item.description} 
            icon={item.icon} 
          />
        ))}
      </div>
    </section>
  );
}