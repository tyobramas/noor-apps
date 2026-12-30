import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";

type Engine = typeof import("gsap").gsap;

// Load after hydration. Leave the server-rendered copy visible on slow
// connections, for reduced motion, and if the separate chunk fails to load.
export function useTextMotion(
  hero: RefObject<HTMLElement | null>,
  slide: number,
) {
  const engine = useRef<Engine | null>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const root = hero.current?.closest(".noor");
    if (!root) return;
    let disposed = false;
    const headings = root.querySelectorAll<HTMLElement>("main h2");
    const observer = new IntersectionObserver((entries) => {
      const gsap = engine.current;
      if (!gsap) return;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        // Do not replay on reverse scroll or animate text already being read.
        if (entry.boundingClientRect.top < innerHeight * 0.45) continue;
        const next = entry.target.nextElementSibling;
        const lines = next?.matches("p")
          ? [entry.target, next]
          : [entry.target];
        gsap.from(lines, {
          opacity: 0.6,
          y: 10,
          duration: 0.5,
          stagger: 0.065,
          ease: "power2.out",
          clearProps: "opacity,transform",
        });
      }
    });
    async function enable() {
      if (motion.matches) return;
      const mod = await import("gsap").catch(() => null);
      if (!mod || disposed || motion.matches) return;
      engine.current = mod.gsap;
      headings.forEach((el) => observer.observe(el));
    }
    function reset() {
      observer.disconnect();
      const gsap = engine.current;
      if (!gsap) return;
      const targets = root!.querySelectorAll(
        "main h2, main h2 + p, .slide-copy .headline, .slide-copy p",
      );
      gsap.getTweensOf(targets).forEach((tween) => tween.revert());
      engine.current = null;
    }
    function sync() {
      if (motion.matches) reset();
      else void enable();
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      disposed = true;
      motion.removeEventListener("change", sync);
      reset();
    };
  }, [hero]);

  // The container handles the crossfade. Only move the incoming lines after
  // the corresponding phone images have decoded, never on the initial paint.
  useLayoutEffect(() => {
    const gsap = engine.current;
    const text = hero.current?.querySelectorAll(
      '.slide-copy[aria-hidden="false"] :is(.headline,p)',
    );
    if (!gsap || !text?.length) return;
    const tween = gsap.from(text, {
      y: 9,
      duration: 0.52,
      delay: 0.09,
      stagger: 0.06,
      ease: "power2.out",
      clearProps: "transform",
    });
    return () => {
      tween.revert();
    };
  }, [hero, slide]);
}
