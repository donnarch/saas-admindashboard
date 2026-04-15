import { forwardRef, useId, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, AlertCircle, CheckCircle2 } from "lucide-react";

// ─── Component ────────────────────────────────────────────────────────────
const Input = forwardRef(function Input(
  {
    label,
    hint,
    error,
    success,
    iconLeft,
    iconRight,
    type = "text",
    size = "md",
    disabled = false,
    className = "",
    containerClassName = "",
    ...props
  },
  ref,
) {
  const id = useId();
  const [showPwd, setShowPwd] = useState(false);
  const [focused, setFocused] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (showPwd ? "text" : "password") : type;

  const hasError = Boolean(error);
  const hasSuccess = Boolean(success) && !hasError;

  // ── Size map ─────────────────────────────────────────────────────────
  const sizeMap = {
    sm: { input: "h-8  text-xs  px-3", icon: 14, label: "text-xs" },
    md: { input: "h-10 text-sm  px-3.5", icon: 16, label: "text-sm" },
    lg: { input: "h-12 text-base px-4", icon: 18, label: "text-sm" },
  };
  const sz = sizeMap[size] || sizeMap.md;

  // ── Border color ──────────────────────────────────────────────────────
  const borderColor = hasError
    ? "border-red-400  dark:border-red-500"
    : hasSuccess
      ? "border-emerald-400 dark:border-emerald-500"
      : focused
        ? "border-[var(--color-brand-500)]"
        : "border-[var(--color-border)]";

  const ringColor = hasError
    ? "shadow-[0_0_0_3px_rgb(239_68_68_/_0.15)]"
    : hasSuccess
      ? "shadow-[0_0_0_3px_rgb(34_197_94_/_0.15)]"
      : focused
        ? "shadow-[var(--shadow-glow)]"
        : "";

  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {/* Label */}
      {label && (
        <label
          htmlFor={id}
          className={`font-medium text-[(--color-text-primary)] ${sz.label}`}
        >
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div className="relative flex items-center">
        {/* Left icon */}
        {iconLeft && (
          <span className="absolute left-3 text-[(--color-text-muted)] pointer-events-none z-10">
            {iconLeft}
          </span>
        )}

        {/* Input */}
        <input
          ref={ref}
          id={id}
          type={inputType}
          disabled={disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={[
            "w-full rounded-lg border outline-none",
            "bg-[(--color-surface-raised)]",
            "text-[(--color-text-primary)]",
            "placeholder:text-[(--color-text-muted)]",
            "transition-all duration-200",
            sz.input,
            iconLeft ? "pl-9" : "",
            iconRight || isPassword || hasError || hasSuccess ? "pr-9" : "",
            borderColor,
            focused ? ringColor : "",
            disabled
              ? "opacity-50 cursor-not-allowed bg-[(--color-surface-overlay)]"
              : "",
            className,
          ].join(" ")}
          {...props}
        />

        {/* Right slot: password toggle / success / error icon */}
        <span className="absolute right-3 flex items-center text-[(--color-text-muted)]">
          {isPassword ? (
            <button
              type="button"
              tabIndex={-1}
              onClick={() => setShowPwd((v) => !v)}
              className="hover:text-[(--color-text-primary)] transition-colors duration-150"
            >
              {showPwd ? <EyeOff size={sz.icon} /> : <Eye size={sz.icon} />}
            </button>
          ) : hasError ? (
            <AlertCircle size={sz.icon} className="text-red-500" />
          ) : hasSuccess ? (
            <CheckCircle2 size={sz.icon} className="text-emerald-500" />
          ) : iconRight ? (
            iconRight
          ) : null}
        </span>
      </div>

      {/* Error / hint */}
      <AnimatePresence mode="wait">
        {(error || hint) && (
          <motion.p
            key={error ? "error" : "hint"}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={[
              "text-xs leading-snug",
              error ? "text-red-500" : "text-[(--color-text-muted)]",
            ].join(" ")}
          >
            {error || hint}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

Input.displayName = "Input";
export default Input;
