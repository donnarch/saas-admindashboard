// ─── Shared easing ────────────────────────────────────────────────────────
export const EASE_SMOOTH = [0.22, 1, 0.36, 1];
export const EASE_SPRING = { type: "spring", stiffness: 400, damping: 30 };
export const EASE_OUT = [0.0, 0.0, 0.2, 1];

// ─── Fade ─────────────────────────────────────────────────────────────────
export const fadeVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: EASE_SMOOTH } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } },
};

// ─── Fade + slide up (page & card entrance) ───────────────────────────────
export const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.25, ease: EASE_OUT },
  },
};

// ─── Fade + slide down (dropdowns) ────────────────────────────────────────
export const fadeDownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.97,
    transition: { duration: 0.15, ease: EASE_OUT },
  },
};

// ─── Modal ────────────────────────────────────────────────────────────────
export const modalOverlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.2, ease: EASE_OUT } },
};

export const modalContentVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 10,
    transition: { duration: 0.2, ease: EASE_OUT },
  },
};

// ─── Sidebar ──────────────────────────────────────────────────────────────
export const sidebarVariants = {
  expanded: {
    width: 240,
    transition: { duration: 0.35, ease: EASE_SMOOTH },
  },
  collapsed: {
    width: 68,
    transition: { duration: 0.35, ease: EASE_SMOOTH },
  },
};

export const sidebarLabelVariants = {
  expanded: {
    opacity: 1,
    x: 0,
    display: "block",
    transition: { duration: 0.2, delay: 0.1, ease: EASE_SMOOTH },
  },
  collapsed: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.15, ease: EASE_OUT },
    transitionEnd: { display: "none" },
  },
};

export const activeIndicatorVariants = {
  initial: { scaleY: 0, opacity: 0 },
  animate: {
    scaleY: 1,
    opacity: 1,
    transition: { duration: 0.25, ease: EASE_SPRING },
  },
};

// ─── Staggered container ──────────────────────────────────────────────────
export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

export const staggerItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_SMOOTH },
  },
};

// ─── Table row stagger ────────────────────────────────────────────────────
export const tableContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

export const tableRowVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: EASE_SMOOTH },
  },
};

// ─── Page transition ──────────────────────────────────────────────────────
export const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.25, ease: EASE_OUT },
  },
};

// ─── Preloader ────────────────────────────────────────────────────────────
export const preloaderVariants = {
  visible: { opacity: 1, y: 0 },
  exit: {
    opacity: 0,
    y: "-100%",
    transition: { duration: 0.6, ease: EASE_SMOOTH, delay: 0.2 },
  },
};

export const logoVariants = {
  initial: { opacity: 0, scale: 0.85, rotate: -4 },
  animate: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.6, ease: EASE_SMOOTH },
  },
};

// ─── Notification panel ───────────────────────────────────────────────────
export const notificationVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.22, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -8,
    transition: { duration: 0.15, ease: EASE_OUT },
  },
};

// ─── Tooltip ─────────────────────────────────────────────────────────────
export const tooltipVariants = {
  hidden: { opacity: 0, scale: 0.9, x: -4 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.15, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.1 },
  },
};

// ─── Card hover (used inline with whileHover) ─────────────────────────────
export const cardHover = {
  y: -4,
  scale: 1.02,
  transition: { duration: 0.25, ease: EASE_SMOOTH },
};

export const cardTap = {
  scale: 0.98,
  transition: { duration: 0.1 },
};

// ─── Button ───────────────────────────────────────────────────────────────
export const buttonHover = {
  scale: 1.03,
  transition: { duration: 0.2, ease: EASE_SPRING },
};

export const buttonTap = {
  scale: 0.96,
  transition: { duration: 0.1 },
};

// ─── Badge / icon bounce ──────────────────────────────────────────────────
export const iconHover = {
  rotate: [0, -8, 8, 0],
  transition: { duration: 0.4, ease: EASE_SMOOTH },
};

// ─── Scale in (generic) ───────────────────────────────────────────────────
export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: EASE_SMOOTH },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    transition: { duration: 0.2 },
  },
};

// ─── Slide in from left (sidebar drawer on mobile) ────────────────────────
export const drawerVariants = {
  hidden: { x: "-100%", opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: EASE_SMOOTH },
  },
  exit: {
    x: "-100%",
    opacity: 0,
    transition: { duration: 0.3, ease: EASE_OUT },
  },
};
