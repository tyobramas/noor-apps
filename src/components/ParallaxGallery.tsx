"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Grid2X2, X } from "lucide-react";
import { numberLabel, previewUrl, screenUrl } from "@/lib/screens";
import { hadithTotal } from "@/lib/hadith";

const screens = [
  {
    key: "home_dark",
    title: "Mode Kiswah",
    pos: 4,
    text: "Lihat jadwal salat dan hitung mundur dalam enam suasana waktu.",
  },
  {
    key: "qibla_ar",
    title: "Kiblat AR",
    pos: 49,
    text: "Sajadah 3D mengikuti arah kiblat dan berpendar saat sejajar.",
  },
  {
    key: "qibla_route",
    title: "Rute ke Ka’bah",
    pos: 16,
    text: "Lihat garis arah ke Makkah, jarak, dan kompas mini yang tetap aktif.",
  },
  {
    key: "hadits",
    title: "Ensiklopedia Hadits",
    pos: 46,
    text: `Baca ${hadithTotal} entri dari sembilan kitab, termasuk Shahih Al-Bukhari dan Shahih Muslim.`,
  },
  {
    key: "qibla",
    title: "Kiblat satelit",
    pos: 70,
    text: "Cocokkan kompas emas dengan nama jalan dan bangunan di peta satelit.",
  },
  {
    key: "tasbih_mint",
    title: "Tasbih Digital",
    pos: 52,
    text: "Ketuk atau geser butir Mutiara Mint. Atur target dan pantau zikir hari ini.",
  },
  {
    key: "asbabun_nuzul",
    title: "Asbabun Nuzul",
    pos: 6,
    text: "Baca sebab turunnya ayat beserta rujukan takhrij dari LPMQ.",
  },
  {
    key: "home",
    title: "Mode terang",
    pos: 6,
    text: "Buka jadwal salat, Ramadhan Hub, dan menu utama dari beranda.",
  },
  {
    key: "doa_categories",
    title: "Doa dan wirid",
    pos: 18,
    text: "Cari 316 doa dalam 10 kategori atau beralih ke mode wirid.",
  },
  {
    key: "nisa_ai",
    title: "NISA AI",
    pos: 26,
    text: "Tanya jawab edukatif dengan rujukan Al-Qur’an dan hadis.",
  },
  {
    key: "menu",
    title: "Menu Lainnya",
    pos: 55,
    text: "Cari masjid, imsakiyah, zakat dan waris. Ambulans dan Pengobatan segera hadir.",
  },
];

const last = screens.length - 1;
const clamp = (t: number) => Math.max(0, Math.min(1, t));

export function ParallaxGallery() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const handset = useRef<HTMLButtonElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const [{ active, previous }, setScreen] = useState({
    active: 0,
    previous: -1,
  });
  const [zoom, setZoom] = useState<number | null>(null);
  const [grid, setGrid] = useState(false);
  const current = screens[active];
  const start = useRef<[number, number] | null>(null);

  useEffect(() => {
    if (grid) return;
    const box = root.current!,
      scene = stage.current!,
      rail = track.current!,
      phone = handset.current!,
      label = caption.current!;
    const tiles = Array.from(rail.querySelectorAll("button"));
    const images = phone.querySelectorAll("img");
    // Commit the label and image together. A slow decode must never win
    // against a more recent scroll position or blank out the current screen.
    function select(index: number) {
      selected = index;
      const image = images[index];
      function show() {
        if (selected !== index) return;
        setScreen((old) =>
          old.active === index ? old : { active: index, previous: old.active },
        );
      }
      if (image.complete && image.naturalWidth) show();
      else {
        image.loading = "eager";
        image.decode().then(show, () => {
          if (selected === index) selected = -1;
        });
      }
    }
    let progress = 0,
      lastTime = 0;
    let travel = 0,
      step = 0,
      range = 0,
      limit = 0,
      frame = 0,
      selected = -1,
      visible = false;
    // Measure on resize only. Scroll moves the strip and phone together, without
    // intercepting wheel/touch input or committing a React render every frame.
    function paint(now: number) {
      frame = 0;
      if (!travel || !visible) return;
      const target = clamp(-box.getBoundingClientRect().top / travel);
      // Dampen coarse wheel steps but keep touch input direct. Never leave a
      // partially blended screen visible when scrolling stops between features.
      const delta = target - progress;
      const ease =
        range && Math.abs(delta) < 0.15 && target > 0 && target < 1
          ? 1 - Math.exp(-Math.min(32, now - lastTime) / 52)
          : 1;
      lastTime = now;
      progress = Math.abs(delta) < 0.00015 ? target : progress + delta * ease;
      if (progress !== target) update();
      const slide = progress * last;
      const index = Math.round(slide);
      const x = (progress * 2 - 1) * range;
      const turn = range ? 1 - 2 * progress : 0;
      rail.style.transform = `translate3d(${x - step * slide}px,0,0)`;
      phone.style.transform = `translate3d(${x}px,0,0) perspective(1300px) rotateY(${turn * 14}deg) rotateX(2deg) rotateZ(${-turn * 3}deg) scale(${1 + 0.045 * Math.sin(Math.PI * progress)})`;
      label.style.transform = `translate3d(${Math.max(-limit, Math.min(limit, x))}px,0,0)`;
      if (index !== selected) select(index);
      tiles.forEach((tile, i) => {
        const distance = Math.abs(i - slide);
        const tileOpacity = String(clamp((distance - 0.18) / 0.38));
        if (tile.style.opacity !== tileOpacity)
          tile.style.opacity = tileOpacity;
      });
    }
    function update() {
      if (visible && !frame) frame = requestAnimationFrame(paint);
    }
    function measure() {
      step = tiles[0].getBoundingClientRect().width;
      travel = step ? box.offsetHeight - scene.offsetHeight : 0;
      const width = scene.clientWidth;
      range =
        width < 760 || width < scene.offsetHeight * 0.85
          ? 0
          : Math.min(width * 0.32, (width - phone.offsetWidth) / 2 - 44);
      limit = Math.max(0, (width - label.offsetWidth) / 2 - 18);
      window.removeEventListener("scroll", update);
      if (visible && step) {
        window.addEventListener("scroll", update, { passive: true });
        update();
      }
    }
    const resize = new ResizeObserver(measure);
    [box, scene, tiles[0], label].forEach((el) => resize.observe(el));
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        measure();
      },
      { rootMargin: "300px" },
    );
    observer.observe(box);
    return () => {
      selected = -1;
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, [grid]);

  function jump(index: number) {
    const box = root.current!,
      scene = stage.current!;
    const offset =
      (box.offsetHeight - scene.offsetHeight) * clamp(index / last);
    window.scrollTo({
      top: scrollY + box.getBoundingClientRect().top + offset,
      behavior: "smooth",
    });
  }
  function toggleGrid() {
    setGrid(!grid);
    requestAnimationFrame(() =>
      root.current?.scrollIntoView({ behavior: "instant" }),
    );
  }
  function enlarge(i: number) {
    setZoom(i);
    modal.current?.showModal();
  }

  return (
    <section
      id="galeri"
      ref={root}
      className={"gallery" + (grid ? " expanded" : "")}
      style={{ "--steps": last } as CSSProperties}
      aria-label="Galeri tangkapan layar aplikasi"
    >
      <div
        className="gallery-stage"
        ref={stage}
        onKeyDown={(e) => {
          if (grid || !track.current?.offsetWidth) return;
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            jump(active + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        <div className="gallery-head wrap">
          <h2>
            Di dalam <em>Noor Qalam.</em>
          </h2>
          <button
            className="grid-switch"
            onClick={toggleGrid}
            aria-expanded={grid}
          >
            <Grid2X2 size={16} />
            {grid ? "Kembali ke galeri" : "Semua fitur"}
          </button>
        </div>
        <div
          className="gallery-art"
          onTouchStart={(e) => {
            start.current = [e.touches[0].clientX, e.touches[0].clientY];
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const end = e.changedTouches[0],
              dx = start.current[0] - end.clientX;
            if (
              Math.abs(dx) > 45 &&
              Math.abs(dx) > Math.abs(start.current[1] - end.clientY)
            )
              jump(active + Math.sign(dx));
            start.current = null;
          }}
        >
          <div className="strip" ref={track} aria-hidden="true">
            {screens.map((s, i) => (
              <button tabIndex={-1} key={s.key} onClick={() => jump(i)}>
                <span>
                  <img
                    loading="lazy"
                    decoding="async"
                    alt=""
                    src={previewUrl(s.key)}
                    style={{ objectPosition: "center " + s.pos + "%" }}
                  />
                  <b>
                    <i>{numberLabel(i)}</i>
                    {s.title}
                  </b>
                </span>
              </button>
            ))}
          </div>
          <button
            className="lens"
            ref={handset}
            onClick={() => enlarge(active)}
            aria-label={"Perbesar " + current.title}
          >
            <span>
              {screens.map((s, i) => (
                <img
                  className={
                    active === i
                      ? "selected"
                      : previous === i
                        ? "previous"
                        : undefined
                  }
                  key={s.key}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  src={previewUrl(s.key)}
                  alt=""
                />
              ))}
            </span>
          </button>
        </div>
        <div
          className="gallery-caption"
          ref={caption}
          aria-live="polite"
          aria-atomic="true"
        >
          <h3>{current.title}</h3>
          <p>{current.text}</p>
        </div>
        <div className="gallery-controls wrap">
          <div className="count">
            {numberLabel(active)}
            <span>
              <i
                style={{
                  transform: "scaleX(" + (active + 1) / screens.length + ")",
                }}
              />
            </span>
            {screens.length}
          </div>
          <a href="#widget">
            Lewati galeri <ArrowDown size={16} />
          </a>
          <div className="arrows">
            <button
              className="circle"
              aria-label="Layar sebelumnya"
              disabled={active === 0}
              onClick={() => jump(active - 1)}
            >
              <ArrowLeft />
            </button>
            <button
              className="circle"
              aria-label="Layar berikutnya"
              disabled={active === last}
              onClick={() => jump(active + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <div className="screen-index wrap">
        {screens.map((s, i) => (
          <article key={s.key}>
            <button
              onClick={() => enlarge(i)}
              aria-label={"Perbesar " + s.title}
            >
              <img
                loading="lazy"
                src={screenUrl(s.key)}
                width="720"
                height="1600"
                alt={s.title}
              />
            </button>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
      <dialog
        ref={modal}
        aria-label={zoom === null ? undefined : screens[zoom].title}
        onClose={() => setZoom(null)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current?.close();
        }}
      >
        {zoom !== null && (
          <img src={screenUrl(screens[zoom].key)} alt={screens[zoom].title} />
        )}
        <button onClick={() => modal.current?.close()}>
          Tutup <X size={17} />
        </button>
      </dialog>
    </section>
  );
}
