import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "@/providers/ThemeProvider";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { ChartSkeleton } from "@/components/loaders/Skeleton";

// ─── Tooltip ──────────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="bg-white dark:bg-neutral-900
                    border border-neutral-200 dark:border-neutral-700
                    rounded-xl px-3.5 py-2.5 shadow-xl text-sm"
    >
      <p className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
        {label}
      </p>
      <p className="text-neutral-500 dark:text-neutral-400">
        Visitors:{" "}
        <span className="font-semibold text-neutral-900 dark:text-neutral-100">
          {payload[0]?.value?.toLocaleString()}
        </span>
      </p>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────
export default function BarChartCard({
  data = [],
  title,
  description,
  loading = false,
  height = 240,
}) {
  const { isDark } = useTheme();

  const gridColor = isDark ? "#1e293b" : "#f1f5f9";
  const textColor = isDark ? "#64748b" : "#94a3b8";

  // Max value for % bar
  const max = Math.max(...data.map((d) => d.value), 1);

  if (loading) return <ChartSkeleton height={`h-[${height + 80}px]`} />;

  return (
    <Card padding="md">
      <CardHeader border>
        <div>
          <CardTitle>{title}</CardTitle>
          {description && (
            <CardDescription className="mt-0.5">{description}</CardDescription>
          )}
        </div>
      </CardHeader>

      {/* Recharts bar chart */}
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ReBarChart
            data={data}
            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
            barCategoryGap="28%"
          >
            <CartesianGrid
              stroke={gridColor}
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: textColor }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: textColor }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v.toLocaleString()}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                fill: isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
                radius: 6,
              }}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color || "#6366f1"} />
              ))}
            </Bar>
          </ReBarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend rows with progress bars */}
      <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-3">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-3">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ background: d.color }}
            />
            <span className="text-xs text-neutral-600 dark:text-neutral-400 w-16 truncate">
              {d.label}
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${(d.value / max) * 100}%`,
                  background: d.color,
                  opacity: 0.8,
                }}
              />
            </div>
            <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300 w-12 text-right tabular-nums">
              {d.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
