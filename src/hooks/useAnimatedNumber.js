import { useEffect, useRef, useState } from "react";

/**
 * Animates a number from 0 (or previous value) to `target`.
 * Uses requestAnimationFrame for 60fps performance.
 *
 * @param {number}  target    - The number to animate to
 * @param {object}  options
 * @param {number}  options.duration  - Animation duration in ms (default: 1400)
 * @param {number}  options.delay     - Delay before starting in ms (default: 0)
 * @param {boolean} options.enabled   - Toggle animation on/off (default: true)
 *
 * @returns {number} current animated value
 *
 * @example
 * const count = useAnimatedNumber(3842)
 * return <span>{count.toLocaleString()}</span>
 */
export function useAnimatedNumber(
  target,
  { duration = 1400, delay = 0, enabled = true } = {},
) {
  const [current, setCurrent] = useState(0);
  const rafRef = useRef(null);
  const startTimeRef = useRef(null);
  const startValueRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      setCurrent(target);
      return;
    }

    // Respect reduced motion
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      setCurrent(target);
      return;
    }

    let delayTimer;

    function start() {
      startValueRef.current = 0;
      startTimeRef.current = null;

      function step(timestamp) {
        if (!startTimeRef.current) startTimeRef.current = timestamp;

        const elapsed = timestamp - startTimeRef.current;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out expo
        const eased = 1 - Math.pow(2, -10 * progress);
        const value =
          startValueRef.current + (target - startValueRef.current) * eased;

        setCurrent(value);

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          setCurrent(target);
        }
      }

      rafRef.current = requestAnimationFrame(step);
    }

    if (delay > 0) {
      delayTimer = setTimeout(start, delay);
    } else {
      start();
    }

    return () => {
      clearTimeout(delayTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, delay, enabled]);

  return current;
}

/**
 * Formats an animated number for display.
 *
 * @param {number} value
 * @param {string} [prefix='']
 * @param {string} [suffix='']
 * @param {boolean} [isDecimal=false]
 * @returns {string}
 */
export function formatAnimatedValue(
  value,
  prefix = "",
  suffix = "",
  isDecimal = false,
) {
  const formatted = isDecimal
    ? value.toFixed(1)
    : Math.round(value).toLocaleString();
  return `${prefix}${formatted}${suffix}`;
}
