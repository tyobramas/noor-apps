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
import { siteUrl } from "@/lib/site";
import type { CSSProperties } from "react";
import "./landing.css";
import "./landing-motion.css";
import "./hadith.css";

const site = siteUrl();
const title = "Noor Qalam — Al-Qur’an & Ibadah Harian";
const description =
  "Baca Al-Qur’an dan 9 kitab hadis secara offline di Noor Qalam. Cek jadwal salat, atur pengingat azan, dan temukan arah kiblat dengan kamera AR tanpa iklan.";
const image = {
  url: siteUrl("assets/noor-qalam-dashboard.png"),
  alt: "Beranda Noor Qalam dengan jadwal salat di tengah, Mushaf Al-Fatihah di kiri, dan Asbabun Nuzul di kanan.",
};

export const metadata: Metadata = {
  title: "Noor Qalam – Al-Qur’an Offline, Jadwal Salat & Kiblat AR",
  description,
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

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl("#website"),
      name: "Noor Qalam",
      url: site,
      inLanguage: "id",
    },
    {
      "@type": "MobileApplication",
      "@id": siteUrl("#app"),
      name: "Noor Qalam",
      description,
      operatingSystem: "Android",
      inLanguage: "id",
      url: site,
      image: image.url,
      screenshot: siteUrl("assets/ss_home_preview.webp"),
      mainEntityOfPage: site,
    },
  ],
};

export default function HomePage() {
  const day = assetPath("/assets/mosque-day.webp");
  const night = assetPath("/assets/mosque-night.webp");
  const art = {
    "--day": `url("${day}")`,
    "--night": `url("${night}")`,
    "--paper": `url("${assetPath("/assets/paper.webp")}")`,
  } as CSSProperties;

  return (
    <div
      id="beranda"
      className="noor"
      style={art}
      data-day={day}
      data-night={night}
      suppressHydrationWarning
    >
      {/* Apply the saved preference before the first paint of the static export. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(() => {
            let mode;
            try { mode = localStorage.getItem("noor-theme"); } catch {}
            const page = document.currentScript.parentElement;
            const dark = mode === "dark" || (mode !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
            page.dataset.theme = dark ? "dark" : "light";
            // Request only the chosen landscape before the stylesheet resolves.
            const preload = document.createElement("link");
            preload.rel = "preload";
            preload.as = "image";
            preload.fetchPriority = "high";
            preload.href = dark ? page.dataset.night : page.dataset.day;
            document.head.appendChild(preload);
          })()`,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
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
