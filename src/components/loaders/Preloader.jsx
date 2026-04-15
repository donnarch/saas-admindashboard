import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { preloaderVariants, logoVariants } from "@/utils/animations/variants";
import { APP_NAME } from "@/constants";

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const steps = [
      { target: 30, delay: 100 },
      { target: 60, delay: 500 },
      { target: 85, delay: 900 },
      { target: 100, delay: 1400 },
    ];

    const timers = steps.map(({ target, delay }) =>
      setTimeout(() => setProgress(target), delay),
    );

    // Trigger exit after progress completes
    const exitTimer = setTimeout(() => {
      setDone(true);
      setTimeout(() => onComplete?.(), 700);
    }, 2200);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          variants={preloaderVariants}
          initial="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center
                     bg-white dark:bg-neutral-950"
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                            w-96 h-96 rounded-full
                            bg-indigo-500/10 dark:bg-indigo-500/5 blur-3xl"
            />
          </div>

          {/* Logo mark */}
          <motion.div
            variants={logoVariants}
            initial="initial"
            animate="animate"
            className="relative mb-10 flex flex-col items-center gap-4"
          >
            {/* Icon */}
            <div
              className="w-16 h-16 rounded-2xl bg-indigo-500 flex items-center
                            justify-center shadow-lg shadow-indigo-500/30"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="4"
                  y="4"
                  width="10"
                  height="10"
                  rx="2.5"
                  fill="white"
                  fillOpacity="0.9"
                />
                <rect
                  x="18"
                  y="4"
                  width="10"
                  height="10"
                  rx="2.5"
                  fill="white"
                  fillOpacity="0.6"
                />
                <rect
                  x="4"
                  y="18"
                  width="10"
                  height="10"
                  rx="2.5"
                  fill="white"
                  fillOpacity="0.6"
                />
                <rect
                  x="18"
                  y="18"
                  width="10"
                  height="10"
                  rx="2.5"
                  fill="white"
                  fillOpacity="0.3"
                />
              </svg>
            </div>

            {/* App name */}
            <span
              className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {APP_NAME}
            </span>
          </motion.div>

          {/* Progress bar track */}
          <div className="w-48 h-0.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-indigo-500"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Percentage */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-3 text-xs font-medium tabular-nums
                       text-neutral-400 dark:text-neutral-500"
          >
            {progress}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
