import { previewUrl } from "@/lib/screens";
import { hadithTotal } from "@/lib/hadith";

const chapters = {
  home: {
    id: "fitur",
    tag: "Jadwal salat & mode Kiswah",
    title: "Sekilas melihat",
    accent: "waktu salat.",
    text: "Jadwal salat dengan metode Kemenag RI dan alarm azan tersedia di ponsel serta tablet. Pilih tampilan terang atau gelap Kiswah.",
    details: [
      [
        "Widget di layar utama",
        "Lihat jadwal lima waktu di widget 4 × 2 atau tanggal Hijriah dan fase bulan di widget 2 × 2.",
      ],
      [
        "Ramadan di beranda",
        "Pantau target khatam, pengingat sahur, qada, dan fidyah lewat Ramadhan Hub.",
      ],
    ],
    screens: [
      ["home", "Beranda mode terang"],
      ["home_dark", "Beranda mode gelap Kiswah"],
    ],
    link: ["widget", "Lihat kedua widget"],
  },
  quran: {
    id: "quran",
    tag: "Mushaf LPMQ Kemenag RI",
    title: "Kembali ke",
    accent: "ayat terakhir.",
    text: "Baca 114 surah dan 6.236 ayat yang tersimpan di perangkat. Beralih antara mode per ayat dan Mushaf, lalu atur target khatam harian.",
    details: [
      [
        "Asbabun Nuzul",
        "Pelajari sebab turunnya ayat pilihan beserta rujukan takhrij dari LPMQ.",
      ],
      [
        "Penanda bacaan",
        "Sorotan emas membantu menemukan ayat yang sedang dibaca. Simpan penanda dengan satu ketukan.",
      ],
    ],
    screens: [
      ["quran_mushaf", "Mode Mushaf dengan warna tajwid"],
      ["asbabun_nuzul", "Asbabun Nuzul resmi LPMQ"],
    ],
    link: ["mushaf", "Lihat mode Mushaf"],
  },
  qibla: {
    id: "kiblat",
    tag: "Kiblat • Tiga mode",
    title: "Temukan arah",
    accent: "di tempat baru.",
    text: "Gunakan radar kiblat tanpa internet. Cek kalibrasi sensor atau gunakan petunjuk posisi matahari untuk memeriksa arah.",
    details: [
      [
        "Satelit",
        "Cocokkan garis kiblat dengan nama jalan dan bangunan di sekitar Anda.",
      ],
      [
        "Rute Ka’bah",
        "Lihat garis arah menuju Makkah, jarak, dan kompas mini yang tetap aktif.",
      ],
      [
        "Kamera AR",
        "Sajadah 3D mengikuti arah kiblat dan berpendar saat sejajar. Sajadah dapat terkunci di lantai pada perangkat yang mendukung. Perangkat lain menampilkan simulasi.",
      ],
    ],
    screens: [
      ["qibla", "Peta satelit dan kompas"],
      ["qibla_ar", "Kiblat AR dengan sajadah 3D"],
      ["qibla_route", "Rute menuju Ka’bah"],
    ],
  },
  daily: {
    id: "ibadah",
    tag: "Salat sunah, doa & zikir",
    title: "Bacaan untuk",
    accent: "setiap hari.",
    text: "Pelajari 12 panduan salat sunah atau buka Yasin dan Tahlil. Gunakan pencarian untuk menemukan doa dalam 10 kategori.",
    details: [
      [
        "316 doa dan zikir",
        "Gunakan mode wirid atau baca rangkaian doa selepas salat berjemaah. Perluas setiap doa untuk membaca teks lengkapnya.",
      ],
      [
        "Ensiklopedia Hadits",
        `Telusuri ${hadithTotal} entri dari sembilan kitab Kutubut Tis’ah tanpa internet.`,
      ],
      [
        "Tasbih Digital",
        "Ketuk atau geser butir tasbih untuk menghitung zikir. Pilih tampilan Mutiara Mint, tentukan target, dan pantau hitungan harian.",
      ],
      [
        "Menu Lainnya",
        "Temukan imsakiyah, sholawat, maulid, masjid, ratib, Asmaul Husna, zakat dan waris, tutorial, donasi, serta kritik dan saran. Ambulans dan Pengobatan segera hadir.",
      ],
    ],
    screens: [
      ["sholat_sunnah", "Daftar panduan salat sunah"],
      ["doa_categories", "Kategori doa dan wirid"],
    ],
    link: ["nisa", "Tanya jawab bersama NISA"],
  },
};

export function FeatureSpread({ chapter }: { chapter: keyof typeof chapters }) {
  const data = chapters[chapter];
  return (
    <section id={data.id} className={"chapter " + chapter}>
      <div className="wrap spread">
        <div className="story">
          <div className="eyebrow">{data.tag}</div>
          <h2>
            {data.title} <em>{data.accent}</em>
          </h2>
          <p>{data.text}</p>
          {data.details.map(([name, body]) => (
            <div className="detail" key={name}>
              <h3>{name}</h3>
              <p>{body}</p>
            </div>
          ))}
          {"link" in data && (
            <a className="inline-link" href={"#" + data.link[0]}>
              {data.link[1]} ↓
            </a>
          )}
        </div>
        <div className="duo">
          {data.screens.map(([key, alt]) => (
            <div key={key} className="device">
              <img
                loading="lazy"
                decoding="async"
                src={previewUrl(key)}
                alt={alt}
                width="720"
                height="1600"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
