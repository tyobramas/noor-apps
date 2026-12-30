"use client";
import { useState } from "react";
const PHASES = [
  {
    id: "subuh",
    label: "Subuh",
    window: "04:18 — 05:38 WIB",
    arabic: "الفَجْر",
    headline: "Fajar Shadiq & Peringatan Sahur",
    caption:
      "Langit fajar biru tua keemasan mengawali hari dengan pengingat Imsak, Subuh, serta Al-Ma'tsurat Pagi.",
    gradient: "linear-gradient(135deg, #102542 0%, #1E3A5F 56%, #B8864D 100%)",
    nextPrayer: "Terbit",
    countdown: "01:14:20",
    progress: 0.18,
  },
  {
    id: "dzuhur",
    label: "Dzuhur",
    window: "11:52 — 15:11 WIB",
    arabic: "الظُّهْر",
    headline: "Terang Siang di Tengah Aktivitas",
    caption:
      "Gradien Zamrud cerah bernuansa sejuk membantu Anda berhenti sejenak menunaikan kewajiban Dzuhur.",
    gradient: "linear-gradient(135deg, #0D3B2E 0%, #145A46 56%, #C59B40 100%)",
    nextPrayer: "Ashar",
    countdown: "02:38:45",
    progress: 0.44,
  },
  {
    id: "ashar",
    label: "Ashar",
    window: "15:12 — 17:58 WIB",
    arabic: "العَصْر",
    headline: "Teduh Sore Menjelang Petang",
    caption:
      "Nuansa kuning keemasan hangat menemani transisi sore hingga pengingat Al-Ma'tsurat Petang.",
    gradient: "linear-gradient(135deg, #1C3D34 0%, #5F5432 56%, #D49B42 100%)",
    nextPrayer: "Maghrib",
    countdown: "01:42:10",
    progress: 0.64,
  },
  {
    id: "maghrib",
    label: "Maghrib",
    window: "17:59 — 19:11 WIB",
    arabic: "المَغْرِب",
    headline: "Senja Berbuka & Ketepatan Adzan",
    caption:
      "Langit senja tembaga-lembayung menjadi penanda waktu berbuka puasa dan adzan Maghrib tepat waktu.",
    gradient: "linear-gradient(135deg, #2D1B2E 0%, #6D323A 56%, #D98A4E 100%)",
    nextPrayer: "Isya",
    countdown: "00:54:12",
    progress: 0.8,
  },
  {
    id: "isya",
    label: "Isya",
    window: "19:12 — 23:59 WIB",
    arabic: "العِشَاء",
    headline: "Malam Tenang untuk Tilawah Mushaf",
    caption:
      "Dominasi Zamrud malam yang ramah mata, cocok untuk melanjutkan target khatam harian dan surat Al-Mulk.",
    gradient: "linear-gradient(135deg, #081C15 0%, #0D2C22 56%, #1B4332 100%)",
    nextPrayer: "Tahajud",
    countdown: "03:45:00",
    progress: 0.9,
  },
  {
    id: "tahajud",
    label: "Tahajud",
    window: "00:00 — 04:17 WIB",
    arabic: "التَّهَجُّد",
    headline: "Keheningan Sepertiga Malam Terakhir",
    caption:
      "Palet malam paling hening untuk qiyamul lail, munajat 10 malam terakhir Ramadhan, dan persiapan Sahur.",
    gradient: "linear-gradient(135deg, #040E0B 0%, #091E18 56%, #16362B 100%)",
    nextPrayer: "Subuh",
    countdown: "01:28:15",
    progress: 0.06,
  },
];

export function AtmosphereShowcase() {
  const [index, select] = useState(0);
  const phase = PHASES[index];
  return (
    <section id="atmosfer">
      <div className="sky">
        <div className="wrap">
          <div className="eyebrow">Enam suasana waktu</div>
          <h2>
            Dari Subuh sampai <em>Tahajud.</em>
          </h2>
          <p>
            Beranda, mode Kiswah, dan widget Android berganti suasana secara
            otomatis mengikuti waktu salat.
          </p>
        </div>
      </div>
      <div className="wrap phases">
        <div className="phase-list">
          {PHASES.map((s, i) => (
            <button
              key={s.id}
              aria-pressed={i === index}
              onClick={() => select(i)}
            >
              <span>{s.label}</span>
              <span lang="ar" dir="rtl">
                {s.arabic}
              </span>
            </button>
          ))}
        </div>
        <div className="phase-example" aria-live="polite">
          <div>
            <div className="kicker">{phase.window}</div>
            <h3>{phase.headline}</h3>
            <p>{phase.caption}</p>
          </div>
          <div className="sample" style={{ background: phase.gradient }}>
            <small>Contoh Jakarta Pusat • Metode Kemenag</small>
            <div>
              <b>{phase.countdown}</b>Menuju {phase.nextPrayer}
            </div>
            <span>
              <i style={{ width: phase.progress * 100 + "%" }} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
