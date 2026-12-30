import { useEffect } from "react";

// Older browsers without CSS view timelines still get a light entrance
// when a section comes into view. Never hide content before hydration.
export function useEntranceFallback() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (motion.matches) continue;
        entry.target.animate(
          [
            { opacity: 0.6, transform: "translateY(24px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 620, easing: "cubic-bezier(.22,.7,.25,1)" },
        );
      }
    });
    document
      .querySelectorAll(
        ".noor :is(.chapter .device,.models figure,.sky .wrap,.central,.notes article,.story h2,.points article)",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
