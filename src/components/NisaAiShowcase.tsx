import { screenUrl } from "@/lib/screens";
interface NisaTopic {
  id: string;
  label: string;
  question: string;
  answer: string;
  reference: string;
}

const TOPICS: NisaTopic[] = [
  {
    id: "hati",
    label: "Penyejuk Hati",
    question:
      "Berikan ayat Al-Qur'an dan doa penguat hati saat sedang gelisah.",
    answer:
      "Tenangkan hati dengan memperbanyak dzikir dan membaca firman Allah tentang ketenteraman jiwa. Ingatkan diri bahwa setiap kesulitan selalu diiringi kemudahan, lalu tutup dengan doa memohon keteguhan dan kelapangan dada.",
    reference: "QS. Ar-Ra'd: 28 · QS. Al-Insyirah: 5–6",
  },
  {
    id: "safar",
    label: "Fikih Safar",
    question:
      "Bagaimana syarat dan tata cara shalat jamak qashar saat bepergian?",
    answer:
      "Shalat fardhu 4 rakaat (Dzuhur, Ashar, Isya) dapat diringkas menjadi 2 rakaat saat melakukan perjalanan jauh yang dibolehkan sesuai jarak safar menurut pendapat ulama muktabar. Jamak taqdim atau ta'khir membantu menjaga shalat tetap tepat waktu.",
    reference: "QS. An-Nisa': 101 · Fikih Safar Muktabar",
  },
  {
    id: "rezeki",
    label: "Rezeki Berkah",
    question:
      "Doa dan amalan apa yang dianjurkan agar dilancarkan rezeki yang halal?",
    answer:
      "Selain ikhtiar yang jujur, perbanyak istighfar, menjaga silaturahmi, dan memanjatkan doa Nabi ﷺ memohon kecukupan dari yang halal agar dijauhkan dari yang haram.",
    reference: "HR. at-Tirmidzi No. 3563 (Hasan)",
  },
  {
    id: "zakat",
    label: "Zakat Penghasilan",
    question: "Bagaimana cara menghitung zakat penghasilan yang sesuai nisab?",
    answer:
      "Acuan umum zakat penghasilan merujuk pada nisab setara 85 gram emas dengan kadar 2,5% dari penghasilan yang telah memenuhi ketentuan. Untuk perhitungan cepat, Anda juga dapat memakai fitur Kalkulator Zakat langsung di Noor Qalam.",
    reference: "Panduan Zakat & Kalkulator Noor Qalam",
  },
];

export function NisaAiShowcase() {
  return (
    <section id="nisa" className="chapter tone">
      <div className="wrap">
        <div className="central">
          <div className="eyebrow">NISA AI • Noor Islamic Smart Assistant</div>
          <h2>
            Pertanyaan tentang <em>ibadah sehari-hari.</em>
          </h2>
          <p>
            Contoh tanya jawab seputar doa, fikih praktis, dan pengingat
            penyejuk hati. Anda dapat memeriksa kembali rujukan ayat dan hadis
            tanpa membuat akun.
          </p>
        </div>
        <div className="nisa-layout">
          <div className="device">
            <img
              src={screenUrl("nisa_ai")}
              width="720"
              height="1600"
              loading="lazy"
              alt="NISA dalam mode gelap Kiswah"
            />
          </div>
          <div className="notes">
            {TOPICS.map((t) => (
              <article key={t.id}>
                <div className="kicker">{t.label}</div>
                <h3>{t.question}</h3>
                <p>{t.answer}</p>
                <small>{t.reference}</small>
              </article>
            ))}
          </div>
        </div>
        <p className="footnote">
          NISA hanya membahas topik keislaman untuk edukasi awal. Konsultasikan
          keputusan fikih dengan ulama atau mufti. Riwayat percakapan disimpan
          di perangkat. Koneksi internet diperlukan saat mengirim pertanyaan.
        </p>
      </div>
    </section>
  );
}
