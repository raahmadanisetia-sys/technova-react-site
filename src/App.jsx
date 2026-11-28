// Mengimpor komponen bagian navigasi.
import Navbar from './components/Navbar';
// Mengimpor komponen bagian pembuka.
import Hero from './components/Hero';
// Mengimpor komponen daftar layanan.
import ServiceSection from './components/ServiceSection';
// Mengimpor komponen formulir kontak.
import ContactForm from './components/ContactForm';
// Mengimpor komponen bagian footer.
import Footer from './components/Footer';
// Mengimpor komponen daftar anggota tim.
import Team from './components/Team';

// Mengimpor gaya utama aplikasi.
import './App.css';

// Membuat komponen utama aplikasi.
function App() {
  return (
    // Membungkus seluruh bagian halaman.
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <ServiceSection />
      <Team />
      <ContactForm />
      <Footer />
    </div>
  );
}

// Mengekspor komponen App agar dapat digunakan.
export default App;