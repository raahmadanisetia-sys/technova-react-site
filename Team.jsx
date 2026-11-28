// Mengimpor gambar anggota tim dari folder aset.
import imgdinolucu_original from "../assets/dinolucu_original.svg";
import imggambar_buku_original from "../assets/gambar_buku_original.svg";
import imgkarakter_bunny from "../assets/karakter_bunny.svg";

// Menyimpan data semua anggota tim.
const teamMembers = [
  { name: "dinolucu_original", role: "CEO", img: imgdinolucu_original },
  { name: "gambar_buku_original", role: "CTO", img: imggambar_buku_original },
  { name: "karakter_bunny", role: "CMO", img: imgkarakter_bunny },
];

// Membuat komponen bagian tim.
export default function Team() {
  return (
    // Membuat bagian tim dengan identitas dan kelas CSS.
    <section id="team" className="section section-light">
      <h3 className="section-heading">Tim Kami</h3>
      <div className="grid-3">
        {/* Mengubah setiap anggota tim menjadi kartu tim. */}
        {teamMembers.map((member, i) => (
          <article
            key={i}
            className="section-card team-card">
            <img src={member.img} alt={member.name} loading="lazy" />
            <h4>{member.name}</h4>
            <p>{member.role}</p>
          </article>
        ))}
      </div>
    </section>
  );
}