import { useState } from "react";
import { getAvatarColor } from "@/data/users";

// ─── Size map ─────────────────────────────────────────────────────────────
const sizeMap = {
  xs: {
    wrapper: "w-6  h-6",
    text: "text-[10px]",
    indicator: "w-1.5 h-1.5 border",
  },
  sm: { wrapper: "w-8  h-8", text: "text-xs", indicator: "w-2   h-2   border" },
  md: {
    wrapper: "w-9  h-9",
    text: "text-sm",
    indicator: "w-2.5 h-2.5 border-2",
  },
  lg: {
    wrapper: "w-11 h-11",
    text: "text-base",
    indicator: "w-3   h-3   border-2",
  },
  xl: {
    wrapper: "w-14 h-14",
    text: "text-lg",
    indicator: "w-3.5 h-3.5 border-2",
  },
  "2xl": {
    wrapper: "w-20 h-20",
    text: "text-2xl",
    indicator: "w-4   h-4   border-2",
  },
};

// ─── Component ────────────────────────────────────────────────────────────
export default function Avatar({
  src,
  initials = "??",
  name,
  size = "md",
  online,
  className = "",
}) {
  const [imgError, setImgError] = useState(false);
  const sz = sizeMap[size] || sizeMap.md;
  const colors = getAvatarColor(initials);
  const label = name || initials;

  const showImage = src && !imgError;

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      <div
        role="img"
        aria-label={label}
        className={[
          "rounded-full overflow-hidden flex items-center justify-center",
          "font-semibold select-none",
          sz.wrapper,
          showImage ? "" : `${colors.bg} ${colors.text}`,
        ].join(" ")}
      >
        {showImage ? (
          <img
            src={src}
            alt={label}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className={sz.text}>{initials}</span>
        )}
      </div>

      {/* Online indicator */}
      {online !== undefined && (
        <span
          className={[
            "absolute bottom-0 right-0 rounded-full",
            "border-[(--color-surface-raised)]",
            sz.indicator,
            online ? "bg-emerald-500" : "bg-[(--color-text-muted)]",
          ].join(" ")}
        />
      )}
    </div>
  );
}

// ─── Avatar group ─────────────────────────────────────────────────────────
export function AvatarGroup({ users = [], max = 4, size = "sm" }) {
  const visible = users.slice(0, max);
  const overflow = users.length - max;

  return (
    <div className="flex items-center -space-x-2">
      {visible.map((user, i) => (
        <div
          key={user.id || i}
          className="ring-2 ring-[(--color-surface-raised)] rounded-full"
          style={{ zIndex: visible.length - i }}
        >
          <Avatar
            initials={user.avatar || user.name?.slice(0, 2).toUpperCase()}
            name={user.name}
            src={user.src}
            size={size}
          />
        </div>
      ))}

      {overflow > 0 && (
        <div
          className={[
            "ring-2 ring-[(--color-surface-raised)] rounded-full",
            "flex items-center justify-center",
            "bg-[(--color-surface-overlay)]",
            "text-[(--color-text-secondary)] font-medium",
            sizeMap[size]?.wrapper,
            sizeMap[size]?.text,
          ].join(" ")}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}
