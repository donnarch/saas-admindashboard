import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "@/utils/animations/gsap";

/**
 * Initializes Lenis smooth scrolling and syncs it with GSAP ScrollTrigger.
 * Call once at the app root level (inside Layout).
 *
 * @param {object} options - Lenis constructor options
 * @returns {{ lenis: React.MutableRefObject }}
 */
export function useLenis(options = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Respect reduced motion preference
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      infinite: false,
      ...options,
    });

    lenisRef.current = lenis;

    // Sync with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // RAF loop
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return { lenis: lenisRef };
}
