"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Menu,
  Pause,
  Play,
  Sun,
  X,
} from "lucide-react";
import { useTextMotion } from "./useTextMotion";
import { useEntranceFallback } from "./useEntranceFallback";
import { HangingTasbih } from "./HangingTasbih";
import { Kitab } from "./Kitab";
import { books, hadithTotal } from "@/lib/hadith";
import { links } from "@/lib/navigation";
import { assetPath } from "@/lib/asset";
import { previewUrl, numberLabel } from "@/lib/screens";

const slides = [
  {
    label: "Al-Qur’an",
    tag: "Al-Qur’an • 114 surah",
    title: "Buka Mushaf,",
    accent: "lanjutkan ayat.",
    text: "Baca Al-Qur’an tanpa internet. Tandai ayat terakhir dan lanjutkan bacaan saat Anda siap.",
    images: ["home_dark", "quran_mushaf", "asbabun_nuzul"],
    target: "fitur",
  },
  {
    label: "Jadwal salat",
    tag: "Waktu salat • Kemenag RI",
    title: "Dari Subuh",
    accent: "hingga Isya.",
    text: "Cek jadwal salat, atur alarm azan, dan lihat sisa waktu menuju salat berikutnya.",
    images: ["home_dark", "home", "qibla"],
    target: "atmosfer",
  },
  {
    label: "Hadits",
    tag: "Ensiklopedia Hadits",
    title: "Sembilan kitab,",
    accent: "dalam genggaman.",
    text: `Baca ${hadithTotal} entri hadis tanpa internet. Cari kata kunci dan tandai bacaan terakhir.`,
    images: [null, "hadits", null],
    target: "hadits",
  },
  {
    label: "Kiblat AR",
    tag: "Kiblat • Tiga mode",
    title: "Temukan arah",
    accent: "di tempat baru.",
    text: "Lihat arah kiblat lewat kamera, peta satelit, atau garis rute menuju Ka’bah.",
    images: ["qibla", "qibla_ar", "qibla_route"],
    target: "kiblat",
  },
  {
    label: "Mode Kiswah",
    tag: "Beranda • Mode gelap",
    title: "Saat malam",
    accent: "mulai tiba.",
    text: "Baca dan cek waktu salat dalam cahaya redup dengan mode gelap Kiswah.",
    images: ["home", "home_dark", "doa_categories"],
    target: "fitur",
  },
  {
    label: "NISA AI",
    tag: "Asisten Islami • NISA",
    title: "Mulai dari",
    accent: "satu pertanyaan.",
    text: "Tanyakan hal seputar ibadah, lalu baca ayat atau hadis rujukannya.",
    images: ["asbabun_nuzul", "nisa_ai", "hadits"],
    target: "nisa",
  },
  {
    label: "Panduan",
    tag: "Panduan ibadah • Ilustrasi",
    title: "Ikuti langkah",
    accent: "satu per satu.",
    text: "Pelajari gerakan, bacaan salat, dan artinya lewat panduan bergambar.",
    images: ["guide_1", "guide_2", "guide_3"],
    target: "panduan",
  },
];

const moreLinks = [
  ["atmosfer", "Atmosfer"],
  ["mushaf", "Mushaf"],
  ["hadits", "Hadits"],
  ["nisa", "NISA AI"],
  ["widget", "Widget"],
];

// Subtract the arch from a solid plane. The two inset faces and their cast
// shadows always follow the same profile, including at mobile aspect ratios.
const arch =
  "M12 597 L12 254 L42 258 C11 192 42 149 176 125 C155 68 333 75 342 8 C351 75 529 68 508 125 C642 149 673 192 642 258 L672 254 L672 597Z";

const wall = "M-100 -100H800V720H-100Z " + arch;

function MosqueWindow() {
  return (
    <>
      <div className="vista" />
      <svg viewBox="0 0 684 610" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id="gate" clipPathUnits="objectBoundingBox">
            <path d={arch} transform="scale(.0014619883 .0016393443)" />
          </clipPath>
          <clipPath id="opening">
            <path d={arch} />
          </clipPath>
          <filter id="recess" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="edge" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="4.6" />
          </filter>
          <linearGradient id="reveal" x1="0" y1="0" x2=".5" y2=".9">
            <stop stopColor="var(--jamb)" />
            <stop offset=".38" stopColor="var(--soffit)" />
            <stop offset=".73" stopColor="var(--jamb)" />
            <stop offset="1" stopColor="var(--sill)" />
          </linearGradient>
        </defs>
        <g clipPath="url(#opening)" fillRule="evenodd">
          <path
            d={wall}
            fill="#010c0e"
            opacity=".47"
            filter="url(#recess)"
            transform="translate(17 22) scale(.975 .963)"
          />
          <path
            d={wall}
            fill="#0c0905"
            opacity=".34"
            filter="url(#edge)"
            transform="translate(11 13) scale(.98 .973)"
          />
          <path
            d={wall}
            fill="url(#reveal)"
            filter="url(#edge)"
            transform="translate(8 10) scale(.985 .978)"
          />
          <path
            d={wall}
            fill="#150c06"
            opacity=".34"
            filter="url(#edge)"
            transform="translate(2 2)"
          />
        </g>
      </svg>
    </>
  );
}

function StoreStatus() {
  return (
    <a className="store" href="#android">
      <svg
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 2L21 12 3 22Z M3 2L16 15 M3 22L16 9" />
      </svg>
      <span>Segera hadir di Google Play</span>
    </a>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    const page = document.getElementById("beranda")!;
    function syncTheme() {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("noor-theme");
      } catch {
        // The page still follows the system if storage is disabled.
      }
      const next =
        saved === "dark" || saved === "light"
          ? saved
          : system.matches
            ? "dark"
            : "light";
      page.dataset.theme = next;
      setDark(next === "dark");
    }
    syncTheme();
    system.addEventListener("change", syncTheme);
    return () => system.removeEventListener("change", syncTheme);
  }, []);

  function toggleTheme() {
    const page = document.getElementById("beranda")!;
    const next = page.dataset.theme === "dark" ? "light" : "dark";
    page.dataset.theme = next;
    setDark(next === "dark");
    try {
      localStorage.setItem("noor-theme", next);
    } catch {
      // Keep this choice for the current visit.
    }
  }

  return (
    <header
      className="mast wrap"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a className="wordmark" href="#beranda">
        <img
          src={assetPath("/assets/lantern.webp")}
          width="41"
          height="41"
          alt=""
        />
        NOOR QALAM
      </a>
      <nav className="main-links" aria-label="Navigasi utama">
        {links.map(([id, l]) => (
          <a key={id} href={"#" + id}>
            {l}
          </a>
        ))}
      </nav>
      <div className="right-links">
        <StoreStatus />
        <button
          type="button"
          className="theme-switch"
          role="switch"
          aria-label="Mode gelap"
          aria-checked={dark}
          title={dark ? "Gunakan mode terang" : "Gunakan mode gelap"}
          onClick={toggleTheme}
        >
          <span className="theme-track" aria-hidden="true">
            <Sun className="theme-sun" size={18} />
            <svg
              className="theme-moon"
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="currentColor"
            >
              <path d="M13.5 2a10 10 0 1 0 8.3 14A9 9 0 0 1 13.5 2Z" />
              <path d="m17 7 .5 1.8 1.8.5-1.8.5-.5 1.8-.5-1.8-1.8-.5 1.8-.5Z" />
              <circle cx="20.6" cy="5.6" r=".72" />
            </svg>
          </span>
        </button>
        <button
          type="button"
          ref={trigger}
          className="hamburger"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-controls="mobile-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        id="mobile-nav"
        hidden={!open}
        aria-label="Menu ponsel"
        onClick={() => setOpen(false)}
      >
        {[...links, ...moreLinks].map(([id, l]) => (
          <a key={id} href={"#" + id}>
            {l}
          </a>
        ))}
        <a href="mailto:bramastyokusumo@gmail.com">Hubungi pengembang</a>
      </nav>
    </header>
  );
}

const count = slides.length;
const dwell = 5600;

export function HeroSection() {
  useEntranceFallback();
  const [requested, setRequested] = useState(0);
  const [layers, setLayers] = useState([0, -1]);
  const [front, setFront] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const index = layers[front];
  useTextMotion(hero, index);
  const slide = slides[index];
  const back = 1 - front;
  function step(delta: number) {
    setRequested((i) => (i + delta + count) % count);
  }

  // Reuse both screens in each bezel. The previous image stays fully opaque
  // behind its replacement, even when a swipe arrives mid-transition.
  useEffect(() => {
    if (index === requested) return;
    let cancelled = false;
    const container = hero.current!;
    async function swap() {
      // A new request can supersede a pending decode. Only recycle the
      // rear surface after the opaque screen above it covers the whole bezel.
      const current = container.querySelector(".phone-1 img.current");
      const running = current?.getAnimations?.() ?? [];
      if (running.length) {
        await Promise.allSettled(running.map((animation) => animation.finished));
        if (cancelled) return;
      }
      if (layers[back] !== requested) {
        setLayers((values) =>
          values.map((v, i) => (i === back ? requested : v)),
        );
        return;
      }
      try {
        const incoming = Array.from(
          container.querySelectorAll<HTMLImageElement>(
            slides[requested].target === "hadits"
              ? ".phone-1 img:not(.current), .hero-books img"
              : ".handset img:not(.current)",
          ),
        );
        await Promise.all(incoming.map((image) => image.decode()));
        if (cancelled) return;
        setPrevious(index);
        setFront(back);
      } catch {
        // Failed or interrupted downloads must never replace a working screen.
        if (!cancelled) {
          setLayers((values) => values.map((v, i) => (i === back ? -1 : v)));
          setRequested(index);
        }
      }
    }
    void swap();
    return () => {
      cancelled = true;
    };
  }, [back, index, layers, requested]);

  useEffect(() => {
    if (paused || requested !== index) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let visible = false;
    function sync() {
      window.clearTimeout(timer);
      if (visible && !document.hidden && !motion.matches)
        timer = window.setTimeout(() => step(1), dwell);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(hero.current!);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [paused, index, requested]);
  function swipe(e: TouchEvent) {
    if (!touch.current) return;
    const [x, y] = touch.current,
      end = e.changedTouches[0],
      dx = x - end.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(y - end.clientY))
      step(Math.sign(dx));
    touch.current = null;
  }
  return (
    <section ref={hero} className="intro" aria-label="Sorotan Noor Qalam">
      <Navigation />
      <HangingTasbih />
      <div
        className="showcase wrap"
        onTouchStart={(e) =>
          (touch.current = [e.touches[0].clientX, e.touches[0].clientY])
        }
        onTouchEnd={swipe}
        onTouchCancel={() => {
          touch.current = null;
        }}
      >
        <div className="intro-copy">
          <div className="intro-text" aria-live={paused ? "polite" : "off"}>
            {slides.map((item, i) => {
              const Heading = i === index ? "h1" : "div";
              return (
                <div
                  className={"slide-copy copy-" + item.target}
                  key={item.label}
                  aria-hidden={index !== i}
                >
                  <div className="eyebrow">{item.tag}</div>
                  <Heading className="headline">
                    {item.title}
                    <br />
                    <em>{item.accent}</em>
                  </Heading>
                  <p>{item.text}</p>
                </div>
              );
            })}
          </div>
          <div className="actions">
            <a className="primary" href={"#" + slide.target}>
              {slide.target === "hadits" ? "Jelajahi kitab" : "Jelajahi fitur"}{" "}
              <ArrowDown size={20} />
            </a>
            <StoreStatus />
          </div>
        </div>
        <div
          className="portal"
          data-scene={slide.target}
          data-reverse={
            previous !== null && (index - previous + count) % count > count / 2
          }
        >
          <MosqueWindow />
          {layers.some((i) => slides[i]?.target === "hadits") && (
            <div className="hero-books">
              <Kitab book={books[0]} />
              <Kitab book={books[1]} />
            </div>
          )}
          {slides[0].images.map((_, n) => (
            <div key={n} className={"device handset phone-" + n}>
              <div className="display-glass">
                {layers.map((slideIndex, layer) => {
                  const key = slides[slideIndex]?.images[n];
                  if (!key) return null;
                  const prior =
                    previous === null ? null : slides[previous].images[n];
                  const moving = prior && prior !== key;
                  return (
                    <img
                      key={layer}
                      className={
                        layer === front
                          ? moving ? "current entering" : "current"
                          : undefined
                      }
                      src={previewUrl(key)}
                      alt={
                        layer === front && n === 1
                          ? "Noor Qalam — " + slide.label
                          : ""
                      }
                      width="720"
                      height="1600"
                      decoding="async"
                      fetchPriority={n === 1 ? "high" : "auto"}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        className="chooser wrap"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className="tabs">
          {slides.map((s, i) => (
            <button
              key={s.label}
              aria-pressed={index === i}
              onClick={() => setRequested(i)}
            >
              <i>{numberLabel(i)}</i>
              {s.label}
            </button>
          ))}
        </div>
        <div className="slide-label">
          {numberLabel(index)} / {numberLabel(count - 1)} <b>{slide.label}</b>
        </div>
        <div className="arrows">
          <button
            className="autoplay"
            aria-label={paused ? "Putar otomatis" : "Jeda pemutaran"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button
            className="circle"
            aria-label="Sorotan sebelumnya"
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            aria-label="Sorotan berikutnya"
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
