import { motion } from "framer-motion";
import {
  staggerContainerVariants,
  staggerItemVariants,
} from "@/utils/animations/variants";
import { useAnalytics } from "../hooks/useAnalytics";
import AreaChartCard from "../components/AreaChart";
import BarChartCard from "../components/BarChart";
import LineChartCard from "../components/LineChart";
import PageTransition from "@/components/loaders/PageTransition";
import { StatCardSkeleton } from "@/components/loaders/Skeleton";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

// ─── Summary metric ───────────────────────────────────────────────────────
function SummaryMetric({ label, value, change, up }) {
  return (
    <motion.div
      variants={staggerItemVariants}
      className="flex flex-col gap-1 p-4 rounded-xl
                 bg-white dark:bg-neutral-900
                 border border-neutral-200 dark:border-neutral-800"
    >
      <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
        {label}
      </span>
      <span
        className="text-xl font-bold text-neutral-900 dark:text-white tracking-tight tabular-nums"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {value}
      </span>
      <Badge variant={up ? "success" : "danger"} size="sm" dot>
        {up ? "+" : ""}
        {change}% vs last period
      </Badge>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────
export default function Analytics() {
  const { revenue, users, conversion, traffic, loading, error } =
    useAnalytics();

  const summaryMetrics = [
    { label: "Total Revenue", value: "$84,320", change: 12.5, up: true },
    { label: "Active Users", value: "3,842", change: 8.1, up: true },
    { label: "Conversion Rate", value: "24.8%", change: 4.6, up: true },
    { label: "Avg. Session", value: "3m 42s", change: -1.2, up: false },
  ];

  return (
    <PageTransition>
      {/* ── Header ──────────────────────────────────────────────── */}
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
          Performance metrics and trends for the last 12 months.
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

      {/* ── Summary metrics ─────────────────────────────────────── */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          {summaryMetrics.map((m) => (
            <SummaryMetric key={m.label} {...m} />
          ))}
        </motion.div>
      )}

      {/* ── Revenue area chart ───────────────────────────────────── */}
      <div className="mb-4">
        <AreaChartCard
          data={revenue}
          title="Revenue Over Time"
          description="Monthly revenue vs previous year"
          prefix="$"
          loading={loading}
          color="#6366f1"
          height={260}
        />
      </div>

      {/* ── Users + Conversion ───────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <AreaChartCard
          data={users}
          title="Active Users"
          description="Daily active users this week"
          loading={loading}
          color="#3b82f6"
          height={220}
        />
        <LineChartCard
          data={conversion}
          title="Conversion Rate"
          description="Last 6 months vs previous"
          suffix="%"
          loading={loading}
          color="#22c55e"
          height={220}
          showAverage
        />
      </div>

      {/* ── Traffic sources ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <BarChartCard
          data={traffic}
          title="Traffic Sources"
          description="Visitors by acquisition channel"
          loading={loading}
          height={220}
        />

        {/* Insights card */}
        <Card padding="md">
          <CardHeader border>
            <div>
              <CardTitle>Key Insights</CardTitle>
              <CardDescription className="mt-0.5">
                AI-powered observations
              </CardDescription>
            </div>
            <Badge variant="brand" size="sm">
              AI
            </Badge>
          </CardHeader>

          <motion.ul
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            {[
              {
                color: "bg-indigo-500",
                text: "Revenue grew 12.5% this month — highest in Q4.",
              },
              {
                color: "bg-emerald-500",
                text: "Organic traffic up 18% after latest SEO push.",
              },
              {
                color: "bg-amber-500",
                text: "Conversion dipped slightly on mobile — review CTA placement.",
              },
              {
                color: "bg-sky-500",
                text: "User retention improved 6% vs last quarter.",
              },
              {
                color: "bg-rose-500",
                text: "Paid channel ROI dropped — consider budget reallocation.",
              },
            ].map((item, i) => (
              <motion.li
                key={i}
                variants={staggerItemVariants}
                className="flex items-start gap-3 text-sm
                           text-neutral-700 dark:text-neutral-300"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${item.color}`}
                />
                {item.text}
              </motion.li>
            ))}
          </motion.ul>
        </Card>
      </div>
    </PageTransition>
  );
}
