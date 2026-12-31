import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { assetPath } from "@/lib/asset";
import { links } from "@/lib/navigation";

const moreLinks = [
  ["atmosfer", "Atmosfer"],
  ["mushaf", "Mushaf"],
  ["hadits", "Hadits"],
  ["kiblat", "Kiblat AR"],
  ["nisa", "NISA AI"],
  ["widget", "Widget"],
];

export function LandingFooter() {
  return (
    <footer className="colophon">
      <div className="wrap">
        <div className="finial" aria-hidden="true">
          <svg
            width="48"
            height="28"
            viewBox="0 0 48 28"
            fill="none"
            stroke="currentColor"
          >
            <path d="M16 6h16v16H16zM24 2.7 35.3 14 24 25.3 12.7 14Z" />
            <path
              fill="currentColor"
              stroke="none"
              d="M24 8Q24.8 13.2 30 14Q24.8 14.8 24 20Q23.2 14.8 18 14Q23.2 13.2 24 8ZM2 14l3-2 3 2-3 2zm38 0 3-2 3 2-3 2z"
            />
          </svg>
        </div>
        <div className="footer-main">
          <div className="signature">
            <a href="#beranda" aria-label="Noor Qalam, kembali ke beranda">
              <img
                src={assetPath("/assets/lantern.webp")}
                alt=""
                width="54"
                height="54"
              />
              <span>
                Noor <em>Qalam</em>
              </span>
            </a>
            <div className="motto">
              Light Your Path{" "}
              <span dir="rtl" lang="ar">
                نُورُ الإِيمَانِ
              </span>
            </div>
            <p>
              Al-Qur’an LPMQ Kemenag RI &amp; pendamping ibadah Muslim offline
            </p>
          </div>
          <nav className="directory" aria-label="Navigasi footer">
            {[
              { name: "Jelajahi", items: links },
              { name: "Fitur pilihan", items: moreLinks },
            ].map(({ name, items }) => (
              <div key={name}>
                <h3>{name}</h3>
                {items.map(([id, label]) => (
                  <a key={id} href={"#" + id}>
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
          <a
            className="back-top"
            href="#beranda"
            aria-label="Kembali ke atas"
            title="Kembali ke atas"
          >
            <ArrowUp size={22} strokeWidth={1.45} aria-hidden="true" />
          </a>
        </div>
        <div className="credits">
          <span>© 2026 Noor Qalam</span>
          <a
            href="mailto:bramastyokusumo@gmail.com"
            aria-label="Kirim email ke Bramastyo Kusumo"
          >
            <Mail size={15} aria-hidden="true" />
            Bramastyo Kusumo
          </a>
          <div>
            <Link href="/privacy">Privasi</Link>
            <Link href="/terms">Sumber &amp; Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
