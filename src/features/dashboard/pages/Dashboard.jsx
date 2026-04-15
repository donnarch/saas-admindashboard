import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  staggerContainerVariants,
  staggerItemVariants,
} from "@/utils/animations/variants";
import { useDashboard } from "../hooks/useDashboard";
import StatCard from "../components/StatCard";
import ActivityFeed from "../components/ActivityFeed";
import PageTransition from "@/components/loaders/PageTransition";
import {
  StatCardSkeleton,
  ActivitySkeleton,
  ChartSkeleton,
} from "@/components/loaders/Skeleton";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { useTheme } from "@/providers/ThemeProvider";
import { topPages } from "@/data/analytics";

// ─── Custom tooltip ───────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="bg-white dark:bg-neutral-900 border border-neutral-200
                    dark:border-neutral-700 rounded-xl px-3 py-2.5 shadow-lg text-sm"
    >
      <p className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
        {label}
      </p>
      {payload.map((p, i) => (
        <p key={i} className="text-neutral-500 dark:text-neutral-400">
          <span style={{ color: p.color }} className="font-medium">
            ${p.value.toLocaleString()}
          </span>{" "}
          {p.name === "value" ? "This year" : "Last year"}
        </p>
      ))}
    </div>
  );
}

// ─── Top pages table ──────────────────────────────────────────────────────
function TopPages({ pages }) {
  return (
    <Card padding="md">
      <CardHeader border>
        <div>
          <CardTitle>Top Pages</CardTitle>
          <CardDescription className="mt-0.5">
            Most visited this month
          </CardDescription>
        </div>
      </CardHeader>

      <div className="space-y-0 -mx-5 -mb-5">
        {pages.map((p, i) => (
          <motion.div
            key={p.page}
            variants={staggerItemVariants}
            className="flex items-center gap-4 px-5 py-3
                       hover:bg-neutral-50 dark:hover:bg-neutral-800/50
                       transition-colors duration-150
                       border-t border-neutral-100 dark:border-neutral-800
                       first:border-0"
          >
            {/* Rank */}
            <span className="text-xs font-bold text-neutral-300 dark:text-neutral-600 w-4">
              {i + 1}
            </span>

            {/* Page */}
            <p className="flex-1 text-sm font-medium text-neutral-700 dark:text-neutral-300 truncate font-mono">
              {p.page}
            </p>

            {/* Stats */}
            <div className="hidden sm:flex items-center gap-6 text-xs text-neutral-400 dark:text-neutral-500">
              <span>{p.bounce} bounce</span>
              <span>{p.duration}</span>
            </div>

            {/* Views */}
            <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
              {p.views.toLocaleString()}
            </span>
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const { stats, activity, revenue, loading, error } = useDashboard();
  const { isDark } = useTheme();

  const chartColors = {
    current: "#6366f1",
    prev: isDark ? "#334155" : "#e2e8f0",
    grid: isDark ? "#1e293b" : "#f1f5f9",
    text: isDark ? "#64748b" : "#94a3b8",
    gradient: isDark
      ? [
          { offset: "0%", opacity: 0.25 },
          { offset: "100%", opacity: 0.02 },
        ]
      : [
          { offset: "0%", opacity: 0.15 },
          { offset: "100%", opacity: 0.01 },
        ],
  };

  return (
    <PageTransition>
      {/* ── Page header ─────────────────────────────────────────── */}
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Welcome back, Alex — here's what's happening today.
        </p>
      </div>

      {/* ── Error ───────────────────────────────────────────────── */}
      {error && (
        <div
          className="mb-6 px-4 py-3 rounded-xl text-sm text-red-600 dark:text-red-400
                        bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
        >
          {error}
        </div>
      )}

      {/* ── Stat cards ──────────────────────────────────────────── */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6"
        >
          {stats.map((stat, i) => (
            <StatCard key={stat.id} stat={stat} index={i} />
          ))}
        </motion.div>
      )}

      {/* ── Revenue chart + Activity ─────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {/* Revenue chart — 2/3 width */}
        <div className="lg:col-span-2">
          {loading ? (
            <ChartSkeleton height="h-72" />
          ) : (
            <Card padding="md">
              <CardHeader border>
                <div>
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription className="mt-0.5">
                    Monthly revenue vs previous year
                  </CardDescription>
                </div>
              </CardHeader>

              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={revenue}
                    margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="gradCurrent"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        {chartColors.gradient.map((g, i) => (
                          <stop
                            key={i}
                            offset={g.offset}
                            stopColor={chartColors.current}
                            stopOpacity={g.opacity}
                          />
                        ))}
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke={chartColors.grid}
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 11, fill: chartColors.text }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: chartColors.text }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="prev"
                      stroke={chartColors.prev}
                      strokeWidth={1.5}
                      fill="none"
                      dot={false}
                      strokeDasharray="4 4"
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={chartColors.current}
                      strokeWidth={2}
                      fill="url(#gradCurrent)"
                      dot={false}
                      activeDot={{
                        r: 4,
                        fill: chartColors.current,
                        strokeWidth: 0,
                      }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Legend */}
              <div
                className="flex items-center gap-5 mt-4 pt-3
                              border-t border-neutral-100 dark:border-neutral-800"
              >
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="w-4 h-0.5 rounded bg-indigo-500" />
                  This year
                </div>
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                  <span
                    className="w-4 h-0.5 rounded bg-neutral-300 dark:bg-neutral-600"
                    style={{ borderTop: "2px dashed" }}
                  />
                  Last year
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Activity feed — 1/3 width */}
        <div className="lg:col-span-1">
          {loading ? (
            <Card padding="md">
              <ActivitySkeleton rows={5} />
            </Card>
          ) : (
            <ActivityFeed items={activity} />
          )}
        </div>
      </div>

      {/* ── Top pages ────────────────────────────────────────────── */}
      <motion.div
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        <TopPages pages={topPages} />
      </motion.div>
    </PageTransition>
  );
}
