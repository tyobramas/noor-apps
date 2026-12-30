import { assetPath } from "@/lib/asset";

const widgets = [
  [
    "2x2",
    "Tanggal Hijriah",
    "Cek fase bulan dan hitung mundur menuju salat berikutnya.",
  ],
  [
    "4x2",
    "Jadwal lima waktu",
    "Lihat jadwal sesuai lokasi, tanggal Hijriah, dan sisa waktu menuju salat yang disorot.",
  ],
];

export function WidgetShowcase() {
  return (
    <section id="widget" className="chapter">
      <div className="central">
        <div className="eyebrow">Widget Android</div>
        <h2>
          Waktu salat <em>di layar utama.</em>
        </h2>
        <p>Lihat waktu salat berikutnya tanpa membuka aplikasi.</p>
      </div>
      <div className="models">
        {widgets.map(([size, title, desc]) => (
          <figure key={size}>
            <div className="model">
              {["day", "night"].map((theme) => (
                <img
                  key={theme}
                  className={"on-" + theme}
                  loading="lazy"
                  alt={"Contoh widget " + size}
                  src={assetPath(
                    "/assets/widget-" +
                      size +
                      (theme === "night" ? "-night" : "") +
                      ".webp",
                  )}
                />
              ))}
            </div>
            <figcaption>
              <div className="size-label">{size.replace("x", " × ")}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="footnote">
        Warna widget mengikuti waktu salat. Tanggal dan jadwal Jakarta Utara di
        atas hanya contoh.
      </p>
    </section>
  );
}
