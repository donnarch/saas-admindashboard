import { motion } from "framer-motion";
import { cardHover, cardTap } from "@/utils/animations/variants";

// ─── Variant styles ───────────────────────────────────────────────────────
const variants = {
  default: [
    "bg-[var(--color-surface-raised)]",
    "border border-[var(--color-border)]",
    "shadow-[var(--shadow-card)]",
  ].join(" "),

  elevated: [
    "bg-[var(--color-surface-raised)]",
    "border border-[var(--color-border)]",
    "shadow-[var(--shadow-raised)]",
  ].join(" "),

  ghost: ["bg-transparent", "border border-[var(--color-border-subtle)]"].join(
    " ",
  ),

  brand: [
    "bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-brand-700)]",
    "border border-[var(--color-brand-600)]",
    "text-white shadow-[var(--shadow-glow-brand)]",
  ].join(" "),
};

// ─── Padding map ──────────────────────────────────────────────────────────
const paddingMap = {
  none: "",
  sm: "p-3",
  md: "p-4 md:p-5",
  lg: "p-5 md:p-6",
  xl: "p-6 md:p-8",
};

// ─── Component ────────────────────────────────────────────────────────────
export default function Card({
  children,
  variant = "default",
  padding = "md",
  hoverable = false,
  clickable = false,
  className = "",
  onClick,
  ...props
}) {
  const interactive = hoverable || clickable || Boolean(onClick);

  const base = [
    "rounded-xl overflow-hidden",
    variants[variant] || variants.default,
    paddingMap[padding],
    interactive ? "cursor-pointer" : "",
    className,
  ].join(" ");

  if (interactive) {
    return (
      <motion.div
        whileHover={cardHover}
        whileTap={clickable ? cardTap : {}}
        onClick={onClick}
        className={base}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={base} {...props}>
      {children}
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────
export function CardHeader({ children, className = "", border = false }) {
  return (
    <div
      className={[
        "flex items-center justify-between gap-3",
        border ? "pb-4 mb-4 border-b border-[(--color-border)]" : "mb-4",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "" }) {
  return (
    <h3
      className={[
        "text-base font-semibold text-[(--color-text-primary)] tracking-tight",
        className,
      ].join(" ")}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, className = "" }) {
  return (
    <p className={["text-sm text-[(--color-text-muted)]", className].join(" ")}>
      {children}
    </p>
  );
}

export function CardFooter({ children, className = "", border = false }) {
  return (
    <div
      className={[
        "flex items-center gap-3",
        border ? "pt-4 mt-4 border-t border-[(--color-border)]" : "mt-4",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
