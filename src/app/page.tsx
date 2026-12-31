import type { Metadata } from "next";
import { AtmosphereShowcase } from "@/components/AtmosphereShowcase";
import { LandingFooter } from "@/components/LandingFooter";
import { HeroSection } from "@/components/HeroSection";
import { HadithLibrary } from "@/components/HadithLibrary";
import { IbadahGuideShowcase } from "@/components/IbadahGuideShowcase";
import { LandscapeMushafCinema } from "@/components/LandscapeMushafCinema";
import { NisaAiShowcase } from "@/components/NisaAiShowcase";
import { ParallaxGallery } from "@/components/ParallaxGallery";
import { FeatureSpread } from "@/components/FeatureSpread";
import { TrustSection } from "@/components/TrustSection";
import { WidgetShowcase } from "@/components/WidgetShowcase";
import { assetPath } from "@/lib/asset";
import type { CSSProperties } from "react";
import "./landing.css";
import "./landing-motion.css";
import "./hadith.css";

// Share the production landing URL even when the static export is mirrored.
const site = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.noor-app.my.id/",
);
const title = "Noor Qalam — Al-Qur’an & Ibadah Harian";
const description =
  "Baca Al-Qur’an tanpa internet, cek jadwal salat, dan temukan arah kiblat dengan kamera. Tanpa iklan.";
const image = {
  url: new URL("assets/noor-qalam-dashboard.png", site).href,
  alt: "Beranda Noor Qalam dengan jadwal salat di tengah, Mushaf Al-Fatihah di kiri, dan Asbabun Nuzul di kanan.",
};

export const metadata: Metadata = {
  alternates: { canonical: site },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Noor Qalam",
    url: site,
    title,
    description,
    images: [{ ...image, type: "image/png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function HomePage() {
  const art = {
    "--day": `url("${assetPath("/assets/mosque-day.webp")}")`,
    "--night": `url("${assetPath("/assets/mosque-night.webp")}")`,
    "--paper": `url("${assetPath("/assets/paper.webp")}")`,
  } as CSSProperties;

  return (
    <div id="beranda" className="noor" style={art} suppressHydrationWarning>
      {/* Apply the saved preference before the first paint of the static export. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(()=>{let mode;try{mode=localStorage.getItem("noor-theme")}catch{}document.currentScript.parentElement.dataset.theme=mode==="dark"||mode==="light"?mode:matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"})()`,
        }}
      />
      <a className="skip" href="#fitur">
        Langsung ke fitur
      </a>
      <main>
        <HeroSection />
        <section className="summary wrap" aria-label="Sekilas Noor Qalam">
          <p>
            <b>6.236</b> Ayat LPMQ offline
          </p>
          <p>
            <b>9</b> Kitab Kutubut Tis’ah
          </p>
          <p>
            <b>316</b> Doa dalam 10 kategori
          </p>
          <p>
            <b>0</b> Iklan dan pelacakan
          </p>
        </section>
        <FeatureSpread chapter="home" />
        <AtmosphereShowcase />
        <FeatureSpread chapter="quran" />
        <LandscapeMushafCinema />
        <HadithLibrary />
        <FeatureSpread chapter="qibla" />
        <FeatureSpread chapter="daily" />
        <IbadahGuideShowcase />
        <NisaAiShowcase />
        <ParallaxGallery />
        <WidgetShowcase />
        <TrustSection />
      </main>
      <LandingFooter />
    </div>
  );
}
