import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { staggerItemVariants, cardHover } from "@/utils/animations/variants";
import {
  useAnimatedNumber,
  formatAnimatedValue,
} from "@/hooks/useAnimatedNumber";

// ─── Color map ────────────────────────────────────────────────────────────
const colorMap = {
  brand: {
    icon: "bg-indigo-50   dark:bg-indigo-500/10 text-indigo-600  dark:text-indigo-400",
    glow: "shadow-indigo-500/10",
  },
  sky: {
    icon: "bg-sky-50      dark:bg-sky-500/10    text-sky-600     dark:text-sky-400",
    glow: "shadow-sky-500/10",
  },
  amber: {
    icon: "bg-amber-50    dark:bg-amber-500/10  text-amber-600   dark:text-amber-400",
    glow: "shadow-amber-500/10",
  },
  emerald: {
    icon: "bg-emerald-50  dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    glow: "shadow-emerald-500/10",
  },
  rose: {
    icon: "bg-rose-50     dark:bg-rose-500/10   text-rose-600    dark:text-rose-400",
    glow: "shadow-rose-500/10",
  },
};

export default function StatCard({ stat, index = 0 }) {
  const {
    label,
    value,
    prefix = "",
    suffix = "",
    change,
    trend,
    icon: Icon,
    color = "brand",
    description,
  } = stat;

  const colors = colorMap[color] || colorMap.brand;
  const isDecimal = !Number.isInteger(value);
  const animated = useAnimatedNumber(value, {
    duration: 1400,
    delay: index * 80,
  });
  const isUp = trend === "up";

  return (
    <motion.div
      variants={staggerItemVariants}
      whileHover={cardHover}
      className="relative rounded-xl p-5
                 bg-white dark:bg-neutral-900
                 border border-neutral-200 dark:border-neutral-800
                 shadow-sm hover:shadow-md
                 transition-shadow duration-300 cursor-default overflow-hidden"
    >
      {/* Subtle top gradient accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgb(99 102 241 / 0.4), transparent)",
        }}
      />

      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 leading-snug">
          {label}
        </p>

        {/* Icon */}
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${colors.icon}`}
        >
          <Icon size={17} strokeWidth={2} />
        </div>
      </div>

      {/* Value */}
      <p
        className="text-2xl font-bold text-neutral-900 dark:text-white
                    tracking-tight tabular-nums mb-2"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {formatAnimatedValue(animated, prefix, suffix, isDecimal)}
      </p>

      {/* Trend */}
      <div className="flex items-center gap-1.5">
        <span
          className={[
            "inline-flex items-center gap-0.5 text-xs font-semibold",
            isUp
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-500    dark:text-red-400",
          ].join(" ")}
        >
          {isUp ? (
            <TrendingUp size={13} strokeWidth={2.5} />
          ) : (
            <TrendingDown size={13} strokeWidth={2.5} />
          )}
          {Math.abs(change)}%
        </span>
        <span className="text-xs text-neutral-400 dark:text-neutral-500">
          {description}
        </span>
      </div>
    </motion.div>
  );
}
