"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { assetPath } from "@/lib/asset";
import { books, hadithTotal } from "@/lib/hadith";
import { Kitab } from "./Kitab";
import { numberLabel, screenUrl } from "@/lib/screens";

export function HadithLibrary() {
  const [index, setIndex] = useState(0);
  const shelf = useRef<HTMLDivElement>(null);
  const touch = useRef<[number, number] | null>(null);
  const book = books[index];
  const count = books.length;
  const next = books[(index + 1) % count];

  function select(position: number) {
    const i = (position + count) % count;
    setIndex(i);
    // Move only the book strip, never the surrounding document.
    const row = shelf.current;
    const button = row?.children[i] as HTMLButtonElement | undefined;
    if (!row || !button) return;
    row.scrollTo({
      left: button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section id="hadits" className="chapter tone library" aria-labelledby="library-title">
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
          <div className="library-art"
            onTouchStart={({ touches }) => {
              touch.current = touches.length === 1 ? [touches[0].clientX, touches[0].clientY] : null;
            }}
            onTouchCancel={() => { touch.current = null; }}
            onTouchEnd={({ changedTouches }) => {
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
              <Kitab book={next} />
              <Kitab book={book} key={book.id} titled />
            </div>
            <div className="device">
              <img src={screenUrl("hadits")} width="720" height="1600" loading="lazy"
                alt="Daftar kitab di Ensiklopedia Hadits pada aplikasi Noor Qalam" />
            </div>
          </div>
          <div className="library-choice">
            <div aria-live="polite" aria-atomic="true">
              <h3>{book.title}</h3>
              <p>{book.count} entri</p>
            </div>
            <div className="arrows">
              <button className="circle" aria-label="Kitab sebelumnya" onClick={() => select(index - 1)}><ArrowLeft /></button>
              <button className="circle" aria-label="Kitab berikutnya" onClick={() => select(index + 1)}><ArrowRight /></button>
            </div>
          </div>
        </div>
        <div className="book-shelf" ref={shelf} role="group" aria-label="Pilih kitab"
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
              <img width="440" height="420" loading="lazy" decoding="async" src={item.cover} alt="" />
              {item.short}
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
