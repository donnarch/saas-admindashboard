import { motion } from "framer-motion";
import {
  Plus,
  Pencil,
  UserPlus,
  CheckCircle2,
  FileText,
  MessageSquare,
} from "lucide-react";
import {
  staggerContainerVariants,
  staggerItemVariants,
} from "@/utils/animations/variants";
import Avatar from "@/components/ui/Avatar";
import Card, { CardHeader, CardTitle } from "@/components/ui/Card";

// ─── Action icon map ──────────────────────────────────────────────────────
const actionIcon = {
  create: {
    icon: Plus,
    bg: "bg-indigo-50  dark:bg-indigo-500/10",
    color: "text-indigo-500",
  },
  update: {
    icon: Pencil,
    bg: "bg-amber-50   dark:bg-amber-500/10",
    color: "text-amber-500",
  },
  invite: {
    icon: UserPlus,
    bg: "bg-sky-50     dark:bg-sky-500/10",
    color: "text-sky-500",
  },
  resolve: {
    icon: CheckCircle2,
    bg: "bg-emerald-50 dark:bg-emerald-500/10",
    color: "text-emerald-500",
  },
  publish: {
    icon: FileText,
    bg: "bg-violet-50  dark:bg-violet-500/10",
    color: "text-violet-500",
  },
  comment: {
    icon: MessageSquare,
    bg: "bg-neutral-100 dark:bg-neutral-800",
    color: "text-neutral-500",
  },
};

// ─── Single item ──────────────────────────────────────────────────────────
function ActivityItem({ item }) {
  const config = actionIcon[item.type] || actionIcon.comment;
  const Icon = config.icon;

  return (
    <motion.div
      variants={staggerItemVariants}
      className="flex items-start gap-3 group"
    >
      {/* Avatar */}
      <Avatar
        initials={item.avatar}
        name={item.user}
        size="sm"
        className="shrink-0 mt-0.5"
      />

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-snug">
          <span className="font-semibold text-neutral-900 dark:text-neutral-100">
            {item.user}
          </span>{" "}
          {item.action}{" "}
          <span className="font-medium text-indigo-600 dark:text-indigo-400">
            {item.target}
          </span>
        </p>
        <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-0.5">
          {item.time}
        </p>
      </div>

      {/* Action icon badge */}
      <div
        className={[
          "w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5",
          config.bg,
          config.color,
        ].join(" ")}
      >
        <Icon size={11} strokeWidth={2.2} />
      </div>
    </motion.div>
  );
}

// ─── Feed ─────────────────────────────────────────────────────────────────
export default function ActivityFeed({ items = [] }) {
  return (
    <Card padding="md" className="h-full">
      <CardHeader border>
        <CardTitle>Recent Activity</CardTitle>
        <button
          className="text-xs font-medium text-indigo-500 hover:text-indigo-600
                           dark:text-indigo-400 dark:hover:text-indigo-300
                           transition-colors duration-150"
        >
          View all
        </button>
      </CardHeader>

      {items.length === 0 ? (
        <p className="text-sm text-neutral-400 dark:text-neutral-500 py-6 text-center">
          No recent activity.
        </p>
      ) : (
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {items.map((item) => (
            <ActivityItem key={item.id} item={item} />
          ))}
        </motion.div>
      )}
    </Card>
  );
}
    