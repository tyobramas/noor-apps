"use client";

import { useEffect, useRef, type CSSProperties } from "react";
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
  const gutter = canvas.parentElement!.clientWidth;
  const bleed = width - gutter;
  const joint = Math.max(gutter / 2, gutter - 92);
  canvas.parentElement!.style.setProperty("--joint", joint + "px");
  // Rasterize the stones only on resize. The thread moves as a single layer.
  ctx.scale(ratio, ratio);
  ctx.translate(joint + bleed, 0);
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
    const glint = ctx!.createRadialGradient(x - 3, y - 4, .2, x - 2, y - 3, 12);
    glint.addColorStop(0, "#fffaddaa");
    glint.addColorStop(.17, "#eefff01c");
    glint.addColorStop(.68, "#28351800");
    glint.addColorStop(1, "#00160ab8");
    ctx!.fillStyle = glint;
    ctx!.fillRect(x - 9, y - 9, 18, 18);
    ctx!.restore();
  }
  // Keep the bead spacing constant along both curves as the gutter widens.
  const run = joint / scale;
  for (let i = 0, x = 0; x < run + bleed / scale + 18; i++) {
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

const source = assetPath("/assets/tasbih-jade.webp");
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function HangingTasbih() {
  const beads = useRef<HTMLCanvasElement>(null);
  const drop = useRef<HTMLSpanElement>(null);
  const fringe = useRef<HTMLSpanElement>(null);
  const photo = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const canvas = beads.current!;
    const button = canvas.parentElement!;
    const pendant = drop.current!;
    const silk = fringe.current!;
    const image = photo.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let length = 1, limit = 0, frame = 0, timer = 0, last = 0;
    let angle = 0, speed = 0, tail = 0, tailSpeed = 0, direction = 1;
    let drag: { id: number; x: number; start: number; target: number; moved: boolean } | null = null;

    function draw() {
      // The top stays anchored. The clasp yields slightly to the moving weight.
      const shift = -angle * length * .0014;
      canvas.style.transform = `skewX(${Math.atan(shift / (length * 1.1))}rad)`;
      pendant.style.transform = `translateX(${shift}px) rotate(${angle}deg) rotateY(${speed * .17}deg)`;
      silk.style.transform = `rotate(${tail - angle}deg)`;
      const lift = Math.min(1, Math.abs(speed) / 120 + Math.abs(angle) / 28 + (drag ? .35 : 0));
      pendant.style.setProperty("--lift", String(lift));
      pendant.style.setProperty("--shine", (speed * .65 + angle * 2) + "%");
    }

    function enabled() {
      return visible && !document.hidden && !reduced.matches;
    }

    function wake() {
      window.clearTimeout(timer);
      if (!frame && enabled()) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    function nudge(strength: number) {
      if (drag || !enabled()) return;
      speed = clamp(speed + strength * direction, limit * 8);
      direction *= -1;
      wake();
    }

    function tick(now: number) {
      frame = 0;
      const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
      last = now;
      // Damped pendulum followed by a lighter, separately hinged tassel.
      // Integrate in small steps even when a mobile frame is delayed.
      const steps = Math.max(1, Math.ceil(dt * 120));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        const force = drag
          ? (drag.target - angle) * 1100 - 54 * speed
          : -43 * angle - 2.9 * speed;
        speed = clamp(speed + force * h, limit * 10);
        angle = clamp(angle + speed * h, limit);
        tailSpeed += (112 * (angle - tail) - 9.5 * tailSpeed) * h;
        tail = clamp(tail + tailSpeed * h, limit);
      }
      if (Math.abs(angle - (drag?.target ?? 0)) + Math.abs(tail - angle) +
          (Math.abs(speed) + Math.abs(tailSpeed)) / 6 < .06) {
        angle = tail = drag?.target ?? 0;
        speed = tailSpeed = 0;
        if (!drag) timer = window.setTimeout(() => nudge(13), 6500);
      } else {
        frame = requestAnimationFrame(tick);
      }
      draw();
    }

    function resize() {
      drawStrand(canvas, image);
      length = Math.max(1, pendant.offsetHeight);
      const margin = Math.min(button.clientWidth / 2, 92);
      // Leave clearance for the logo and the left edge, even at 320px.
      limit = Math.min(19, Math.max(5, (margin / length - .13) * 48));
      angle = clamp(angle, limit);
      tail = clamp(tail, limit);
      draw();
    }

    function sync() {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      drag = null;
      speed = tailSpeed = angle = tail = 0;
      draw();
      if (enabled()) nudge(23);
    }

    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0 || !enabled()) return;
      button.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, x: e.clientX, start: angle, target: angle, moved: false };
      speed = 0;
      wake();
    }

    function move(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      drag.moved ||= Math.abs(dx) > 3;
      drag.target = clamp(drag.start - Math.atan2(dx, length) * 180 / Math.PI, limit);
      wake();
    }

    function release(e: PointerEvent) {
      if (!drag || drag.id !== e.pointerId) return;
      const tap = !drag.moved && e.type === "pointerup";
      // Retain momentum if a fast flick ends between animation frames.
      if (drag.moved && e.type === "pointerup") {
        speed = clamp(speed + (drag.target - angle) * 6, limit * 8);
      }
      drag = null;
      if (tap) nudge(limit * 6.6);
      else wake();
    }

    function hover(e: PointerEvent) {
      if (e.pointerType === "mouse" && Math.abs(speed) < 14) nudge(28);
    }

    function click(e: MouseEvent) {
      if (e.detail === 0) nudge(limit * 6.6); // Keyboard and assistive technology.
    }

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    view.observe(button);
    const events = new AbortController();
    const { signal } = events;
    image.addEventListener("load", resize, { signal });
    reduced.addEventListener("change", sync, { signal });
    document.addEventListener("visibilitychange", sync, { signal });
    button.addEventListener("pointerenter", hover, { signal });
    button.addEventListener("pointerdown", down, { signal });
    button.addEventListener("pointermove", move, { signal });
    button.addEventListener("pointerup", release, { signal });
    button.addEventListener("lostpointercapture", release, { signal });
    button.addEventListener("click", click, { signal });
    return () => {
      observer.disconnect();
      view.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      events.abort();
    };
  }, []);

  return (
    <button type="button" className="tasbih" aria-label="Ayunkan tasbih"
      style={{ "--jade": `url("${source}")` } as CSSProperties}>
      <canvas ref={beads} aria-hidden="true" />
      <span className="strand" ref={drop} aria-hidden="true">
        <span className="crescent">
          <img ref={photo} width="341" height="1024" src={source} alt="" draggable={false} />
        </span>
        <span className="tassel" ref={fringe} />
      </span>
    </button>
  );
}
