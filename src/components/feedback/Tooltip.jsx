import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { tooltipVariants } from "@/utils/animations/variants";

const positionMap = {
  right: {
    wrapper: "left-full top-1/2 -translate-y-1/2 ml-2",
    arrow:
      "right-full top-1/2 -translate-y-1/2 border-r-neutral-800 dark:border-r-neutral-700",
  },
  left: {
    wrapper: "right-full top-1/2 -translate-y-1/2 mr-2",
    arrow:
      "left-full top-1/2 -translate-y-1/2 border-l-neutral-800 dark:border-l-neutral-700",
  },
  top: {
    wrapper: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    arrow:
      "top-full left-1/2 -translate-x-1/2 border-t-neutral-800 dark:border-t-neutral-700",
  },
  bottom: {
    wrapper: "top-full left-1/2 -translate-x-1/2 mt-2",
    arrow:
      "bottom-full left-1/2 -translate-x-1/2 border-b-neutral-800 dark:border-b-neutral-700",
  },
};

export default function Tooltip({
  children,
  content,
  position = "right",
  delay = 300,
  className = "",
  disabled = false,
}) {
  const [visible, setVisible] = useState(false);
  const [timerId, setTimerId] = useState(null);
  const pos = positionMap[position] || positionMap.right;

  function show() {
    if (disabled) return;
    const id = setTimeout(() => setVisible(true), delay);
    setTimerId(id);
  }

  function hide() {
    clearTimeout(timerId);
    setVisible(false);
  }

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}

      <AnimatePresence>
        {visible && (
          <motion.div
            role="tooltip"
            variants={tooltipVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={[
              "absolute z-50 pointer-events-none whitespace-nowrap",
              "px-2.5 py-1.5 rounded-lg",
              "text-xs font-medium text-white",
              "bg-neutral-800 dark:bg-neutral-700",
              "shadow-lg",
              pos.wrapper,
              className,
            ].join(" ")}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
