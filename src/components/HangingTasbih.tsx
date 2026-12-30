"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { assetPath } from "@/lib/asset";

// Sample individual stones and spacers from the same product photo as the
// pendant. Coordinates are in its original 724 × 2172 design space.
const jade = [
  [236, 66],
  [254, 231],
  [270, 401],
  [286, 572],
  [302, 743],
  [310, 829],
];

function drawStrand(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const ctx = canvas.getContext("2d");
  const { clientWidth: width, clientHeight: height } = canvas;
  if (!ctx || !image.naturalWidth || !height || !width) return;
  const ratio = Math.min(3, Math.max(2, window.devicePixelRatio));
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const scale = height / 440;
  const joint = Math.max(width / 2, width - 92);
  canvas.parentElement!.style.setProperty("--joint", joint + "px");
  ctx.scale(ratio, ratio);
  ctx.translate(joint, 0);
  ctx.scale(scale, scale);
  ctx.imageSmoothingQuality = "high";
  const sx = image.naturalWidth / 724,
    sy = image.naturalHeight / 2172;
  function stone(x: number, y: number, i: number, angle: number) {
    const [u, v] = jade[i % jade.length];
    ctx!.save();
    ctx!.translate(x, y);
    ctx!.rotate(angle);
    ctx!.drawImage(image, 214 * sx, 16 * sy, 40 * sx, 16 * sy, -6, 6, 12, 7);
    ctx!.restore();
    ctx!.save();
    ctx!.beginPath();
    ctx!.arc(x, y, 8.4, 0, Math.PI * 2);
    ctx!.clip();
    ctx!.drawImage(
      image,
      (u - 38) * sx,
      (v - 38) * sy,
      76 * sx,
      76 * sy,
      x - 8.5,
      y - 8.5,
      17,
      17,
    );
    ctx!.restore();
  }
  // Keep the bead spacing constant along both curves as the gutter widens.
  const run = joint / scale;
  for (let i = 0, x = 0; x < run + 18; i++) {
    const slope = 0.06 + (0.86 * x) / run;
    stone(
      -9 - x,
      197 - 0.06 * x - (0.43 * x * x) / run,
      i,
      Math.PI / 2 + Math.atan(slope),
    );
    x += 18.2 / Math.hypot(1, slope);
  }
  for (let i = 0, y = 0; y < 205; i++) {
    stone(7 - 0.00065 * y * y, 191 - y, i + 2, -Math.atan(0.0013 * y));
    y += 18.2 / Math.hypot(1, 0.0013 * y);
  }
  ctx.drawImage(
    image,
    310 * sx,
    1104 * sy,
    98 * sx,
    110 * sy,
    -10,
    202,
    22,
    25,
  );
}

export function HangingTasbih() {
  const beads = useRef<HTMLCanvasElement>(null);
  const drop = useRef<HTMLSpanElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  const direction = useRef(1);

  useEffect(() => {
    const canvas = beads.current!,
      image = photo.current!;
    const redraw = () => drawStrand(canvas, image);
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    image.addEventListener("load", redraw);
    return () => {
      observer.disconnect();
      image.removeEventListener("load", redraw);
    };
  }, []);

  function swing(from = 0, push = 0) {
    const el = drop.current!;
    el.getAnimations().forEach((a) => a.cancel());
    el.style.transform = "";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames = Array.from({ length: 91 }, (_, i) => {
      const t = i / 45;
      const angle =
        (from * Math.cos(10 * t) + push * Math.sin(10 * t)) *
        Math.exp(-2.9 * t);
      return { transform: "rotate(" + (i === 90 ? 0 : angle) + "deg)" };
    });
    el.animate(frames, { duration: 2000 });
  }
  function move(e: PointerEvent<HTMLButtonElement>) {
    if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId))
      return;
    const dx = e.clientX - drag.current.x;
    const angle = (Math.atan2(-dx, drop.current!.offsetHeight) * 180) / Math.PI;
    drag.current.angle = Math.max(-9, Math.min(9, angle));
    drop.current!.style.transform = "rotate(" + drag.current.angle + "deg)";
  }
  function release() {
    const angle = drag.current?.angle ?? 0;
    drag.current = null;
    if (Math.abs(angle) > 1) swing(angle);
    else {
      swing(angle, 10 * direction.current);
      direction.current *= -1;
    }
  }

  return (
    <button
      type="button"
      className="tasbih"
      title="Ayunkan tasbih"
      aria-label="Ayunkan tasbih"
      onPointerDown={(e) => {
        if (
          !e.isPrimary ||
          e.button !== 0 ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        e.currentTarget.setPointerCapture(e.pointerId);
        const el = drop.current!;
        const angle =
          (Math.asin(new DOMMatrix(getComputedStyle(el).transform).b) * 180) /
          Math.PI;
        el.getAnimations().forEach((a) => a.cancel());
        el.style.transform = "rotate(" + angle + "deg)";
        drag.current = { x: e.clientX, angle };
      }}
      onPointerMove={move}
      onPointerUp={(e) => {
        if (e.isPrimary && drag.current) release();
      }}
      onLostPointerCapture={() => {
        if (drag.current) {
          swing(drag.current.angle);
          drag.current = null;
        }
      }}
      onClick={(e) => {
        if (e.detail === 0) release();
      }}
    >
      <canvas ref={beads} aria-hidden="true" />
      <span className="strand" ref={drop}>
        <img
          ref={photo}
          width="341"
          height="1024"
          src={assetPath("/assets/tasbih-jade.webp")}
          alt=""
          draggable={false}
        />
      </span>
    </button>
  );
}
