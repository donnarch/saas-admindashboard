import { USER_ROLE, USER_STATUS } from "@/constants";

// ─── Variant map ──────────────────────────────────────────────────────────
const variantMap = {
  // Semantic
  success:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50",
  warning:
    "bg-amber-100   text-amber-700   dark:bg-amber-900/30   dark:text-amber-400   border-amber-200   dark:border-amber-800/50",
  danger:
    "bg-red-100     text-red-700     dark:bg-red-900/30     dark:text-red-400     border-red-200     dark:border-red-800/50",
  info: "bg-blue-100    text-blue-700    dark:bg-blue-900/30    dark:text-blue-400    border-blue-200    dark:border-blue-800/50",
  brand:
    "bg-violet-100  text-violet-700  dark:bg-violet-900/30  dark:text-violet-400  border-violet-200  dark:border-violet-800/50",
  neutral:
    "bg-[var(--color-surface-overlay)] text-[var(--color-text-secondary)] border-[var(--color-border)]",
};

// ─── Status → variant ─────────────────────────────────────────────────────
const statusVariant = {
  [USER_STATUS.ACTIVE]: "success",
  [USER_STATUS.INACTIVE]: "neutral",
  [USER_STATUS.PENDING]: "warning",     
};

// ─── Role → variant ───────────────────────────────────────────────────────
const roleVariant = {
  [USER_ROLE.ADMIN]: "brand",
  [USER_ROLE.EDITOR]: "info",
  [USER_ROLE.VIEWER]: "neutral",
};

// ─── Size map ─────────────────────────────────────────────────────────────
const sizeMap = {
  sm: "text-[10px] px-1.5 py-0.5 gap-1",
  md: "text-xs     px-2   py-0.5 gap-1",
  lg: "text-sm     px-2.5 py-1   gap-1.5",
};

// ─── Dot indicator ────────────────────────────────────────────────────────
const dotColor = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-blue-500",
  brand: "bg-violet-500",
  neutral: "bg-gray-400",
};

// ─── Component ────────────────────────────────────────────────────────────
export default function Badge({
  children,
  variant = "neutral",
  size = "md",
  dot = false,
  className = "",
}) {
  return (
    <span
      className={[
        "inline-flex items-center font-medium rounded-full border",
        variantMap[variant] || variantMap.neutral,
        sizeMap[size] || sizeMap.md,
        className,
      ].join(" ")}
    >
      {dot && (
        <span
          className={[
            "rounded-full shrink-0",
            size === "sm" ? "w-1 h-1" : "w-1.5 h-1.5",
            dotColor[variant] || dotColor.neutral,
          ].join(" ")}
        />
      )}
      {children}
    </span>
  );
}

// ─── Convenience wrappers ─────────────────────────────────────────────────
export function StatusBadge({ status, size }) {
  const variant = statusVariant[status] || "neutral";
  const label = status ? status.charAt(0).toUpperCase() + status.slice(1) : "—";

  return (
    <Badge variant={variant} size={size} dot>
      {label}
    </Badge>
  );
}

export function RoleBadge({ role, size }) {
  const variant = roleVariant[role] || "neutral";
  const label = role ? role.charAt(0).toUpperCase() + role.slice(1) : "—";

  return (
    <Badge variant={variant} size={size}>
      {label}
    </Badge>
  );
}
