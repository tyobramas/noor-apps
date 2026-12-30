import { AtmosphereShowcase } from "@/components/AtmosphereShowcase";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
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
        <FeatureSpread chapter="qibla" />
        <FeatureSpread chapter="daily" />
        <IbadahGuideShowcase />
        <NisaAiShowcase />
        <ParallaxGallery />
        <WidgetShowcase />
        <TrustSection />
      </main>
      <Footer landing />
    </div>
  );
}
