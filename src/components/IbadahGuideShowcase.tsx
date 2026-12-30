import { assetPath } from "@/lib/asset";
const GUIDE_SCREENS = [
  {
    src: "/assets/ss_guide_1.jpg",
    alt: "Tampilan panduan dan tutorial ibadah berilustrasi di Noor Qalam",
  },
  {
    src: "/assets/ss_guide_2.jpg",
    alt: "Tampilan langkah demi langkah panduan ibadah di Noor Qalam",
  },
  {
    src: "/assets/ss_guide_3.jpg",
    alt: "Tampilan urutan praktik ibadah beserta rujukan dalil di Noor Qalam",
  },
  {
    src: "/assets/ss_guide_4.jpg",
    alt: "Tampilan tutorial ibadah lengkap dengan ilustrasi dan bacaan di Noor Qalam",
  },
];

const GENERAL_HIGHLIGHTS = [
  {
    title: "Urutan Langkah Terstruktur",
    detail:
      "Materi disusun bertahap dengan penanda progres agar mudah diikuti dari awal hingga akhir.",
  },
  {
    title: "Ilustrasi & Bacaan Lengkap",
    detail:
      "Teks Arab, latin, terjemahan, serta pengaturan ukuran huruf tersedia langsung di tiap langkah.",
  },
  {
    title: "Dilengkapi Rujukan Dalil",
    detail:
      "Setiap panduan menyertakan sumber rujukan agar lebih tenang digunakan untuk belajar sehari-hari.",
  },
];

export function IbadahGuideShowcase() {
  return (
    <section id="panduan" className="chapter wrap">
      <div className="central">
        <div className="eyebrow">Panduan ibadah bergambar</div>
        <h2>
          Ikuti langkahnya <em>satu per satu.</em>
        </h2>
        <p>
          Pelajari gerakan dan bacaan salat bersama keluarga, termasuk saat
          tidak ada koneksi internet.
        </p>
      </div>
      <div className="guides">
        {GUIDE_SCREENS.map((s) => (
          <div className="device" key={s.src}>
            <img
              width="720"
              height="1600"
              loading="lazy"
              src={assetPath(s.src)}
              alt={s.alt}
            />
          </div>
        ))}
      </div>
      <div className="points">
        {GENERAL_HIGHLIGHTS.map((s) => (
          <article key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
