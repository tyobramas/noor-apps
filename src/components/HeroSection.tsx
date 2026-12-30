"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Menu,
  Moon,
  Pause,
  Play,
  Sun,
  X,
} from "lucide-react";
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

const links = [
  ["beranda", "Beranda"],
  ["fitur", "Fitur"],
  ["panduan", "Panduan"],
  ["galeri", "Galeri"],
  ["tanya", "Tanya jawab"],
];
const moreLinks = [
  ["atmosfer", "Atmosfer"],
  ["mushaf", "Mushaf"],
  ["nisa", "NISA AI"],
  ["widget", "Widget"],
];
const arch =
  "M12 597 L12 254 L42 258 C11 192 42 149 176 125 C155 68 333 75 342 8 C351 75 529 68 508 125 C642 149 673 192 642 258 L672 254 L672 597Z";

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
  function applyTheme(next?: string) {
    const page = document.getElementById("beranda")!;
    try {
      const choice = next ?? localStorage.getItem("noor-theme");
      if (choice === "dark" || choice === "light") page.dataset.theme = choice;
      if (next) localStorage.setItem("noor-theme", next);
    } catch {
      if (next) page.dataset.theme = next;
    }
  }
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    function syncTheme() {
      const page = document.getElementById("beranda")!;
      page.dataset.theme = system.matches ? "dark" : "light";
      applyTheme();
    }
    syncTheme();
    system.addEventListener("change", syncTheme);
    return () => system.removeEventListener("change", syncTheme);
  }, []);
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
          className="circle"
          aria-label="Ganti tema terang atau gelap"
          onClick={(e) =>
            applyTheme(
              getComputedStyle(e.currentTarget).colorScheme === "dark"
                ? "light"
                : "dark",
            )
          }
        >
          <Moon className="on-day" />
          <Sun className="on-night" />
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

export function HeroSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const slide = slides[index];
  const count = slides.length;
  function select(i: number) {
    setPaused(true);
    setIndex((i + count) % count);
  }
  useEffect(() => {
    if (paused || hover) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let visible = false;
    function sync() {
      window.clearInterval(timer);
      if (visible && !document.hidden && !motion.matches)
        timer = window.setInterval(
          () => setIndex((v) => (v + 1) % count),
          8000,
        );
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(hero.current!);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [paused, hover, count]);
  function swipe(e: TouchEvent) {
    if (!touch.current) return;
    const [x, y] = touch.current,
      end = e.changedTouches[0],
      dx = x - end.clientX;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(y - end.clientY))
      select(index + Math.sign(dx));
    touch.current = null;
  }
  return (
    <section ref={hero} className="intro" aria-label="Sorotan Noor Qalam">
      <Navigation />
      <div
        className="showcase wrap"
        onFocus={() => setPaused(true)}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onTouchStart={(e) =>
          (touch.current = [e.touches[0].clientX, e.touches[0].clientY])
        }
        onTouchEnd={swipe}
      >
        <div className="intro-copy">
          <div
            className="intro-text"
            key={index}
            aria-live={paused ? "polite" : "off"}
          >
            <div className="eyebrow">{slide.tag}</div>
            <h1>
              {slide.title}
              <br />
              <em>{slide.accent}</em>
            </h1>
            <p>{slide.text}</p>
          </div>
          <div className="actions">
            <a className="primary" href={"#" + slide.target}>
              Jelajahi fitur <ArrowDown size={20} />
            </a>
            <StoreStatus />
          </div>
        </div>
        <div className="portal">
          <div className="vista" />
          <svg
            viewBox="0 0 684 610"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="gate" clipPathUnits="objectBoundingBox">
                <path d={arch} transform="scale(.0014619883 .0016393443)" />
              </clipPath>
            </defs>

            <path
              d={arch}
              transform="translate(-9.576 -6) scale(1.028 1.026)"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="none"
            />
          </svg>
          {slide.images.map((image, n) => (
            <div key={image + n} className={"device handset phone-" + n}>
              <img
                src={previewUrl(image)}
                alt={n === 1 ? "Noor Qalam — " + slide.label : ""}
                width="720"
                height="1600"
                fetchPriority={n === 1 ? "high" : "auto"}
              />
            </div>
          ))}
        </div>
      </div>
      <div
        className="chooser wrap"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") select(index - 1);
          if (e.key === "ArrowRight") select(index + 1);
        }}
      >
        <div className="tabs">
          {slides.map((s, i) => (
            <button
              key={s.label}
              aria-pressed={index === i}
              onClick={() => select(i)}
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
            onClick={() => select(index - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="circle"
            aria-label="Sorotan berikutnya"
            onClick={() => select(index + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
