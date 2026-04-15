import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE_SMOOTH = "cubic-bezier(0.22, 1, 0.36, 1)";

// ─── Preloader counter animation ──────────────────────────────────────────
/**
 * Animates a counter element from 0 to 100
 * @param {HTMLElement} el - The DOM element to update
 * @param {Function} onComplete - Called when animation finishes
 */
export function animatePreloaderCounter(el, onComplete) {
  const obj = { value: 0 };
  return gsap.to(obj, {
    value: 100,
    duration: 2.2,
    ease: "power2.inOut",
    onUpdate() {
      if (el) el.textContent = `${Math.round(obj.value)}%`;
    },
    onComplete,
  });
}

// ─── Progress bar animation ───────────────────────────────────────────────
/**
 * Animates a progress bar element width from 0 to 100%
 * @param {HTMLElement} el
 * @param {Function} onComplete
 */
export function animateProgressBar(el, onComplete) {
  return gsap.fromTo(
    el,
    { width: "0%" },
    {
      width: "100%",
      duration: 2,
      ease: "power2.inOut",
      onComplete,
    },
  );
}

// ─── Stat number counter ──────────────────────────────────────────────────
/**
 * Animates a number from 0 to target value
 * @param {HTMLElement} el
 * @param {number} target
 * @param {string} [prefix='']
 * @param {string} [suffix='']
 */
export function animateStatCounter(el, target, prefix = "", suffix = "") {
  const obj = { value: 0 };
  return gsap.to(obj, {
    value: target,
    duration: 1.4,
    ease: "power2.out",
    delay: 0.2,
    onUpdate() {
      if (el) {
        const formatted = Number.isInteger(target)
          ? Math.round(obj.value).toLocaleString()
          : obj.value.toFixed(1);
        el.textContent = `${prefix}${formatted}${suffix}`;
      }
    },
  });
}

// ─── Scroll reveal ────────────────────────────────────────────────────────
/**
 * Reveals elements as they enter the viewport
 * @param {string|HTMLElement} targets - CSS selector or element(s)
 * @param {object} options
 */
export function scrollReveal(targets, options = {}) {
  const {
    y = 30,
    opacity = 0,
    duration = 0.7,
    stagger = 0.08,
    delay = 0,
    start = "top 88%",
  } = options;

  return gsap.fromTo(
    targets,
    { y, opacity },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: EASE_SMOOTH,
      scrollTrigger: {
        trigger: typeof targets === "string" ? targets : targets[0],
        start,
        toggleActions: "play none none none",
      },
    },
  );
}

// ─── Parallax ─────────────────────────────────────────────────────────────
/**
 * Applies a subtle parallax effect on scroll
 * @param {HTMLElement} el
 * @param {number} speed - parallax multiplier (0.1–0.5 recommended)
 */
export function parallax(el, speed = 0.2) {
  return gsap.to(el, {
    yPercent: -20 * speed * 10,
    ease: "none",
    scrollTrigger: {
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
}

// ─── Staggered fade-up for a list ─────────────────────────────────────────
/**
 * Staggers child elements into view on scroll
 * @param {string} containerSelector
 * @param {string} childSelector
 */
export function staggerReveal(containerSelector, childSelector = ":scope > *") {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const children = container.querySelectorAll(childSelector);

  return gsap.fromTo(
    children,
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.07,
      ease: EASE_SMOOTH,
      scrollTrigger: {
        trigger: container,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    },
  );
}

// ─── Bar chart bars animation ─────────────────────────────────────────────
/**
 * Animates bar chart bars from 0 height to their full height
 * @param {string|NodeList} bars - selector for bar elements
 */
export function animateBars(bars) {
  const els = typeof bars === "string" ? document.querySelectorAll(bars) : bars;
  if (!els?.length) return;

  return gsap.fromTo(
    els,
    { scaleY: 0, transformOrigin: "bottom" },
    {
      scaleY: 1,
      duration: 0.6,
      stagger: 0.04,
      ease: EASE_SMOOTH,
      delay: 0.2,
    },
  );
}

// ─── Navbar shrink on scroll ──────────────────────────────────────────────
/**
 * Shrinks the navbar height slightly when user scrolls
 * @param {HTMLElement} el - navbar element
 */
export function navbarScrollEffect(el) {
  ScrollTrigger.create({
    start: "top -40",
    onEnter: () => el?.classList.add("navbar-scrolled"),
    onLeaveBack: () => el?.classList.remove("navbar-scrolled"),
  });
}

// ─── Cleanup ──────────────────────────────────────────────────────────────
export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
}

export { gsap, ScrollTrigger };
