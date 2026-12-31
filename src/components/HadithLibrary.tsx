"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { assetPath } from "@/lib/asset";
import { books, hadithTotal } from "@/lib/hadith";
import { Kitab } from "./Kitab";
import { numberLabel, screenUrl } from "@/lib/screens";

const count = books.length;

export function HadithLibrary() {
  // Preserve the outgoing cover while it moves to the back of the stack.
  const [stack, setStack] = useState([{ index: 1, key: -1 }, { index: 0, key: 0 }]);
  const { index, key } = stack[stack.length - 1];
  const book = books[index];
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reduced, setReduced] = useState(false);
  const art = useRef<HTMLDivElement>(null);
  const shelf = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const pending = useRef(0);
  const touch = useRef<[number, number] | null>(null);
  const engine = useRef<typeof import("gsap").gsap | null>(null);
  const running = visible && !paused && !hovering && !reduced;

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => {
      setReduced(motion.matches);
      setVisible(inView && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.5;
      sync();
    }, { threshold: 0.5 });
    sync();
    observer.observe(art.current!);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!visible || reduced || engine.current) return;
    void import("gsap").then(({ gsap }) => { engine.current = gsap; }).catch(() => {});
  }, [visible, reduced]);

  useLayoutEffect(() => {
    if (reduced || !engine.current || !caption.current) return;
    const tween = engine.current.from(caption.current.children, {
      y: 7, opacity: 0.48, stagger: 0.055, duration: 0.48,
      ease: "power2.out", clearProps: "opacity,transform",
    });
    return () => { tween.revert(); };
  }, [index, reduced]);

  async function select(position: number, automatic = false) {
    if (!automatic) setPaused(true);
    const i = (position + count) % count;
    const request = ++pending.current;
    if (i === index) return;
    const row = shelf.current;
    const button = row?.children[i] as HTMLButtonElement | undefined;
    // A fast swipe can reach a thumbnail before its lazy image has loaded.
    const image = button?.querySelector("img");
    if (image && !image.complete) {
      image.loading = "eager";
      await image.decode().catch(() => {}); // The printed title still works offline.
      if (request !== pending.current || !row?.isConnected) return;
    }
    // Keep the back layer for the crossfade, including when going in reverse.
    setStack([...stack.slice(-2), { index: i, key: key + 1 }]);
    // Scroll just the strip. The selected title can wrap from either end.
    if (!row || !button || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({
      left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2,
      behavior: reduced ? "instant" : "smooth",
    });
  }

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    setHovering(true);
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.setProperty("--yaw", (x - 0.5) * 6 + "deg");
    el.style.setProperty("--pitch", (0.5 - y) * 6 + "deg");
    el.style.setProperty("--glint", (x - 0.5) * 125 + "%");
  }

  return (
    <section id="hadits" className="chapter tone library" aria-labelledby="library-title"
      aria-roledescription="karusel"
      onFocus={(e) => {
        if (e.target.matches(":focus-visible:not(.library-play)")) setPaused(true);
      }}
    >
      <div className="wrap">
        <div className="library-layout">
          <div className="library-copy">
            <div className="eyebrow">Ensiklopedia Hadits</div>
            <h2 id="library-title">Pilih kitab,<br /><em>temukan hadis.</em></h2>
            <p>
              Telusuri {hadithTotal} entri di aplikasi tanpa internet.
              Cari kata kunci atau nomor hadis, lalu tandai bacaan terakhir.
            </p>
          </div>
          <div className="library-art" ref={art}
            onTouchStart={({ touches }) => {
              touch.current = touches.length === 1 ? [touches[0].clientX, touches[0].clientY] : null;
              setHovering(true);
            }}
            onTouchCancel={() => { touch.current = null; setHovering(false); }}
            onTouchEnd={({ changedTouches }) => {
              setHovering(false);
              if (!touch.current) return;
              const [x, y] = touch.current;
              touch.current = null;
              const dx = x - changedTouches[0].clientX;
              if (Math.abs(dx) > Math.max(40, Math.abs(y - changedTouches[0].clientY))) {
                select(index + Math.sign(dx));
              }
            }}
          >
            <div className="volumes">
              <div className="book-stack" onPointerMove={tilt}
                onPointerLeave={(e) => {
                  setHovering(false);
                  for (const name of ["--yaw", "--pitch", "--glint"]) e.currentTarget.style.removeProperty(name);
                }}
              >
                {stack.map((layer) => <Kitab book={books[layer.index]} key={layer.key} titled />)}
              </div>
            </div>
            <div className="device">
              <img src={screenUrl("hadits")} width="720" height="1600" loading="lazy"
                alt="Daftar kitab di Ensiklopedia Hadits pada aplikasi Noor Qalam" />
            </div>
          </div>
          <div className="library-choice">
            <div ref={caption} aria-live={running ? "off" : "polite"} aria-atomic="true">
              <h3>{book.title}</h3>
              <p>{book.count} entri</p>
            </div>
            <div className="arrows">
              <button className="circle library-play" aria-label={paused ? "Putar pergantian kitab" : "Jeda pergantian kitab"}
                onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</button>
              <button className="circle" aria-label="Kitab sebelumnya" onClick={() => select(index - 1)}><ArrowLeft /></button>
              <button className="circle" aria-label="Kitab berikutnya" onClick={() => select(index + 1)}><ArrowRight /></button>
            </div>
          </div>
        </div>
        <div className="book-shelf" data-paused={paused} ref={shelf} role="group" aria-label="Pilih kitab"
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setHovering(true); }}
          onPointerLeave={() => setHovering(false)}
          onTouchStart={() => setPaused(true)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            const buttons = e.currentTarget.children;
            const origin = Array.from(buttons).indexOf(e.target as Element);
            const i = (origin + (e.key === "ArrowLeft" ? -1 : 1) + count) % count;
            (buttons[i] as HTMLButtonElement).focus({ preventScroll: true });
            select(i);
          }}
        >
          {books.map((item, i) => (
            <button key={item.id} aria-pressed={i === index}
              aria-label={item.title} onClick={() => select(i)}>
              <img width="440" height="420" loading={visible ? "eager" : "lazy"} decoding="async" src={item.cover} alt="" />
              {item.short}
              {i === index && (
                <span className="book-clock" aria-hidden="true"
                  style={{ animationPlayState: running ? "running" : "paused" }}
                  onAnimationEnd={() => { if (running) select(index + 1, true); }}
                />
              )}
            </button>
          ))}
        </div>
        <div className="shelf-progress" aria-hidden="true">
          <div><span style={{ width: ((index + 1) / count * 100) + "%" }} /></div>
          {numberLabel(index)} / {numberLabel(count - 1)}
        </div>
        <p className="library-note">
          Derajat riwayat beragam. Nomor hadis bisa berbeda menurut edisi.{" "}
          <a href={assetPath("/terms/#sumber-hadits")}>Sumber dan penomoran</a>
        </p>
      </div>
    </section>
  );
}
