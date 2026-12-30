const PILLARS = [
  {
    code: "01",
    title: "Teks Resmi LPMQ & Asbabun Nuzul",
    body: "114 surah (6.236 ayat) dan rujukan Asbabun Nuzul pilihan yang diperiksa kualitas isinya oleh penyunting konten agar siap dibaca tanpa kuota.",
  },
  {
    code: "02",
    title: "9 Kitab Hadits Kutubut Tis'ah",
    body: "Shahih Al-Bukhari, Shahih Muslim, Abu Dawud, Tirmidzi, An-Nasa'i, Ibnu Majah, Ahmad, Malik, dan Ad-Darimi dalam satu genggaman.",
  },
  {
    code: "03",
    title: "Nyaman Tanpa Akun & Iklan",
    body: "Seluruh penanda baca, catatan Ramadhan, dan pengaturan tersimpan rapi di perangkat Anda. Nyaman dipakai di ponsel maupun tablet, dengan pembaruan aplikasi yang tidak mengganggu ibadah.",
  },
  {
    code: "04",
    title: "NISA AI Khusus Topik Islami",
    body: "Asisten tanya-jawab edukatif khusus topik keislaman disertai rujukan sopan dan pengingat untuk selalu merujuk kepada ulama/ustadz.",
  },
];

const faq = [
  [
    "Apa yang bisa digunakan tanpa internet?",
    "Baca Mushaf, telusuri hadis, gunakan radar kiblat, dan lihat jadwal yang sudah tersimpan. Memuat peta satelit baru dan mengirim pertanyaan ke NISA membutuhkan internet.",
  ],
  [
    "Apakah semua ponsel mendukung AR?",
    "Panduan kamera memerlukan kamera belakang, lokasi, dan sensor arah. Kemampuan mengenali permukaan lantai bergantung pada perangkat.",
  ],
  [
    "Apakah perlu membuat akun?",
    "Anda bisa menggunakan Noor Qalam tanpa akun dan tanpa iklan. Penanda bacaan dan pengaturan tersimpan di perangkat.",
  ],
  [
    "Bagaimana memperbarui aplikasi?",
    "Unduh pembaruan di latar belakang sambil tetap menggunakan Noor Qalam atau perbarui melalui Google Play.",
  ],
];

export function TrustSection() {
  return (
    <>
      <section className="chapter wrap">
        <div className="eyebrow">Amanah &amp; transparansi konten</div>
        <h2>
          Sumber dan <em>penyimpanan data.</em>
        </h2>
        <div className="notes">
          {PILLARS.map((s) => (
            <article key={s.code}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="tanya" className="chapter tone">
        <div className="wrap">
          <div className="eyebrow">Informasi aplikasi</div>
          <h2>
            Tanya <em>jawab.</em>
          </h2>
          <div className="notes">
            {faq.map(([q, a]) => (
              <article key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </article>
            ))}
          </div>
          <nav className="directory" aria-label="Jelajahi Noor Qalam">
            <a href="#atmosfer">Atmosfer</a>
            <a href="#fitur">Fitur</a>
            <a href="#mushaf">Mushaf</a>
            <a href="#kiblat">Kiblat</a>
            <a href="#panduan">Panduan</a>
            <a href="#nisa">NISA AI</a>
            <a href="#galeri">Galeri</a>
            <a href="#widget">Widget</a>
          </nav>
        </div>
      </section>
      <section id="android" className="chapter release">
        <div className="central wrap">
          <div className="eyebrow">Noor Qalam untuk Android</div>
          <h2>
            Segera hadir <em>di Google Play.</em>
          </h2>
          <p>
            Noor Qalam masih dalam tahap Early Access. Peserta uji dapat membuka
            halaman aplikasi di Google Play.
          </p>
          <a
            className="inline-link"
            href="https://play.google.com/store/apps/details?id=com.noor.muslim.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Early Access di Google Play ↗
          </a>
          <a href="#beranda" className="inline-link">
            Kembali ke atas ↑
          </a>
        </div>
      </section>
    </>
  );
}
