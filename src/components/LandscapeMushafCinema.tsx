import { screenUrl } from "@/lib/screens";
const LANDSCAPE_SPECS = [
  {
    title: "Swipe RTL Alami",
    detail:
      "Membuka mushaf dari kanan ke kiri seperti mushaf cetak — geser kiri untuk surah berikutnya, kanan untuk sebelumnya.",
  },
  {
    title: "Pembatas Juz & Nomor Tegas",
    detail:
      "Ornamen nomor ayat proporsional serta pembatas antar Juz memudahkan tilawah panjang.",
  },
  {
    title: "Pewarnaan Tajwid Tervalidasi",
    detail:
      "Warna tajwid tetap terlihat pada teks Utsmani saat Anda membaca tanpa internet.",
  },
  {
    title: "Kontrol A- / A+ & Rotasi Halus",
    detail:
      "Transisi mulus antara Portrait dan Landscape khusus saat membaca Al-Qur'an.",
  },
];

export function LandscapeMushafCinema() {
  return (
    <section id="mushaf" className="chapter wrap">
      <div className="spread">
        <div className="story">
          <div className="eyebrow">Mushaf layar lebar</div>
          <h2>
            Putar ponsel untuk <em>membaca lebih leluasa.</em>
          </h2>
          <p>
            Atur ukuran huruf saat bertadarus dan tandai ayat dengan satu
            ketukan.
          </p>
        </div>
        <div className="device wide-device">
          <img
            loading="lazy"
            width="1024"
            height="460"
            src={screenUrl("quran_landscape")}
            alt="Mushaf Al-Qur’an dalam orientasi lanskap"
          />
        </div>
      </div>
      <div className="points">
        {LANDSCAPE_SPECS.map((s) => (
          <article key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
