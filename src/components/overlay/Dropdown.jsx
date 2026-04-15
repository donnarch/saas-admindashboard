import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { fadeDownVariants } from "@/utils/animations/variants";

// ─── Dropdown Item ─────────────────────────────────────────────────────────
export function DropdownItem({
  children,
  icon,
  onClick,
  active = false,
  disabled = false,
  danger = false,
  className = "",
}) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={[
        "w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg",
        "transition-colors duration-100 text-left",
        disabled
          ? "opacity-40 cursor-not-allowed"
          : danger
            ? "text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            : active
              ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium"
              : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800",
        className,
      ].join(" ")}
    >
      {icon && <span className="shrink-0 text-current opacity-70">{icon}</span>}
      <span className="flex-1 truncate">{children}</span>
      {active && <Check size={14} className="shrink-0 text-indigo-500" />}
    </button>
  );
}

// ─── Dropdown Divider ──────────────────────────────────────────────────────
export function DropdownDivider() {
  return <hr className="my-1 border-neutral-100 dark:border-neutral-800" />;
}

// ─── Dropdown Label ────────────────────────────────────────────────────────
export function DropdownLabel({ children }) {
  return (
    <p className="px-3 py-1.5 text-xs font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
      {children}
    </p>
  );
}

// ─── Main Dropdown ─────────────────────────────────────────────────────────
export default function Dropdown({
  trigger,
  children,
  align = "left",
  width = "w-48",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handler(e) {
      if (!containerRef.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    function handler(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open]);

  const alignClass = align === "right" ? "right-0" : "left-0";

  return (
    <div ref={containerRef} className="relative inline-block">
      {/* Trigger */}
      <div onClick={() => setOpen((v) => !v)}>
        {typeof trigger === "function" ? trigger({ open }) : trigger}
      </div>

      {/* Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            variants={fadeDownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setOpen(false)}
            className={[
              "absolute top-full mt-1.5 z-30",
              "bg-white dark:bg-neutral-900",
              "border border-neutral-200 dark:border-neutral-800",
              "rounded-xl shadow-xl p-1.5",
              alignClass,
              width,
              className,
            ].join(" ")}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Select dropdown variant ───────────────────────────────────────────────
export function SelectDropdown({
  options = [],
  value,
  onChange,
  placeholder = "Select...",
  width = "w-44",
}) {
  const selected = options.find((o) => o.value === value);

  return (
    <Dropdown
      width={width}
      trigger={({ open: isOpen }) => (
        <button
          className={[
            "flex items-center gap-2 px-3 h-9 text-sm rounded-lg",
            "bg-white dark:bg-neutral-900",
            "border border-neutral-200 dark:border-neutral-800",
            "text-neutral-700 dark:text-neutral-300",
            "hover:bg-neutral-50 dark:hover:bg-neutral-800",
            "transition-colors duration-150 w-full justify-between",
          ].join(" ")}
        >
          <span className={selected ? "" : "text-neutral-400"}>
            {selected?.label || placeholder}
          </span>
          <ChevronDown
            size={14}
            className={[
              "text-neutral-400 transition-transform duration-200",
              isOpen ? "rotate-180" : "",
            ].join(" ")}
          />
        </button>
      )}
    >
      {options.map((opt) => (
        <DropdownItem
          key={opt.value}
          active={opt.value === value}
          onClick={() => onChange?.(opt.value)}
        >
          {opt.label}
        </DropdownItem>
      ))}
    </Dropdown>
  );
}
