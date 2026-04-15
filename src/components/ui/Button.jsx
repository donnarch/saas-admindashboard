import { forwardRef, useRef } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { buttonHover, buttonTap } from "@/utils/animations/variants";

// ─── Variant styles ───────────────────────────────────────────────────────
const variants = {
  primary: [
    "bg-[var(--color-brand-500)] text-white",
    "hover:bg-[var(--color-brand-600)]",
    "shadow-sm hover:shadow-[var(--shadow-glow-brand)]",
    "border border-[var(--color-brand-600)]",
  ].join(" "),

  secondary: [
    "bg-[var(--color-surface-raised)] text-[var(--color-text-primary)]",
    "hover:bg-[var(--color-surface-overlay)]",
    "border border-[var(--color-border)]",
    "shadow-sm",
  ].join(" "),

  ghost: [
    "bg-transparent text-[var(--color-text-secondary)]",
    "hover:bg-[var(--color-surface-overlay)]",
    "hover:text-[var(--color-text-primary)]",
    "border border-transparent",
  ].join(" "),

  danger: [
    "bg-red-500 text-white",
    "hover:bg-red-600",
    "border border-red-600",
    "shadow-sm hover:shadow-red-500/25 hover:shadow-lg",
  ].join(" "),

  outline: [
    "bg-transparent text-[var(--color-brand-500)]",
    "hover:bg-[var(--color-brand-50)] dark:hover:bg-[var(--color-brand-900)]/20",
    "border border-[var(--color-brand-300)] dark:border-[var(--color-brand-700)]",
  ].join(" "),
};

// ─── Size styles ──────────────────────────────────────────────────────────
const sizes = {
  xs: "h-7  px-2.5 text-xs  gap-1.5 rounded-md",
  sm: "h-8  px-3   text-sm  gap-1.5 rounded-lg",
  md: "h-9  px-4   text-sm  gap-2   rounded-lg",
  lg: "h-11 px-5   text-base gap-2  rounded-xl",
  xl: "h-13 px-7   text-base gap-2.5 rounded-xl",
};

// ─── Ripple ───────────────────────────────────────────────────────────────
function createRipple(e, el) {
  const rect = el.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple-effect opacity-20";
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;
  el.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

// ─── Component ────────────────────────────────────────────────────────────
const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    iconLeft,
    iconRight,
    fullWidth = false,
    className = "",
    onClick,
    ...props
  },
  ref,
) {
  const innerRef = useRef(null);
  const btnRef = ref || innerRef;

  const isDisabled = disabled || loading;

  function handleClick(e) {
    if (isDisabled) return;
    createRipple(e, btnRef.current);
    onClick?.(e);
  }

  return (
    <motion.button
      ref={btnRef}
      whileHover={isDisabled ? {} : buttonHover}
      whileTap={isDisabled ? {} : buttonTap}
      onClick={handleClick}
      disabled={isDisabled}
      className={[
        // Base
        "relative inline-flex items-center justify-center overflow-hidden",
        "font-medium select-none cursor-pointer",
        "transition-colors duration-150",
        "focus-visible:outline-2 focus-visible:outline-[(--color-brand-500)] focus-visible:outline-offset-2",
        // Variant + size
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        // State
        isDisabled && "opacity-50 cursor-not-allowed pointer-events-none",
        fullWidth && "w-full",
        className,
      ].join(" ")}
      {...props}
    >
      {/* Left icon */}
      {!loading && iconLeft && <span className="shrink-0">{iconLeft}</span>}

      {/* Loading spinner */}
      {loading && <Loader2 size={14} className="shrink-0 animate-spin" />}

      {/* Label */}
      {children && (
        <span className={loading ? "opacity-70" : ""}>{children}</span>
      )}

      {/* Right icon */}
      {!loading && iconRight && <span className="shrink-0">{iconRight}</span>}
    </motion.button>
  );
});

Button.displayName = "Button";
export default Button;
