import { motion } from "framer-motion";
import { Inbox, SearchX, WifiOff, ShieldOff, FolderOpen } from "lucide-react";
import { fadeUpVariants } from "@/utils/animations/variants";
import Button from "@/components/ui/Button";

// ─── Preset configs ───────────────────────────────────────────────────────
const presets = {
  empty: {
    icon: Inbox,
    title: "Nothing here yet",
    description: "Get started by creating your first item.",
  },
  search: {
    icon: SearchX,
    title: "No results found",
    description: "Try adjusting your search or filters.",
  },
  offline: {
    icon: WifiOff,
    title: "You're offline",
    description: "Check your connection and try again.",
  },
  forbidden: {
    icon: ShieldOff,
    title: "Access denied",
    description: "You don't have permission to view this.",
  },
  folder: {
    icon: FolderOpen,
    title: "This folder is empty",
    description: "Add some files to get started.",
  },
};

export default function EmptyState({
  preset = "empty",
  icon: CustomIcon,
  title,
  description,
  action,
  actionLabel,
  size = "md",
  className = "",
}) {
  const config = presets[preset] || presets.empty;
  const Icon = CustomIcon || config.icon;
  const heading = title || config.title;
  const body = description || config.description;

  const sizeMap = {
    sm: {
      wrapper: "py-8",
      icon: "w-10 h-10 mb-3",
      iconSize: 20,
      title: "text-sm",
      desc: "text-xs",
    },
    md: {
      wrapper: "py-12",
      icon: "w-14 h-14 mb-4",
      iconSize: 24,
      title: "text-base",
      desc: "text-sm",
    },
    lg: {
      wrapper: "py-16",
      icon: "w-18 h-18 mb-5",
      iconSize: 28,
      title: "text-lg",
      desc: "text-sm",
    },
  };
  const sz = sizeMap[size] || sizeMap.md;

  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      className={[
        "flex flex-col items-center justify-center text-center",
        sz.wrapper,
        className,
      ].join(" ")}
    >
      {/* Icon container */}
      <div
        className={[
          "rounded-2xl flex items-center justify-center",
          "bg-neutral-100 dark:bg-neutral-800",
          "text-neutral-400 dark:text-neutral-500",
          sz.icon,
        ].join(" ")}
      >
        <Icon size={sz.iconSize} strokeWidth={1.5} />
      </div>

      {/* Text */}
      <h3
        className={[
          "font-semibold text-neutral-900 dark:text-neutral-100 tracking-tight",
          sz.title,
        ].join(" ")}
      >
        {heading}
      </h3>

      <p
        className={[
          "mt-1 text-neutral-500 dark:text-neutral-400 max-w-xs",
          sz.desc,
        ].join(" ")}
      >
        {body}
      </p>

      {/* Action button */}
      {action && actionLabel && (
        <div className="mt-5">
          <Button variant="primary" size="sm" onClick={action}>
            {actionLabel}
          </Button>
        </div>
      )}
    </motion.div>
  );
}
