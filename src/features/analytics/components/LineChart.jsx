import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { useTheme } from "@/providers/ThemeProvider";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { ChartSkeleton } from "@/components/loaders/Skeleton";

// ─── Tooltip ──────────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label, suffix }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="bg-white dark:bg-neutral-900
                    border border-neutral-200 dark:border-neutral-700
                    rounded-xl px-3.5 py-2.5 shadow-xl text-sm min-w-35"
    >
      <p className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
        {label}
      </p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: p.color }}
            />
            <span className="text-neutral-500 dark:text-neutral-400 text-xs">
              {p.name === "value" ? "Current" : "Previous"}
            </span>
          </div>
          <span className="font-semibold text-neutral-900 dark:text-neutral-100 text-xs tabular-nums">
            {p.value}
            {suffix}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────
export default function LineChartCard({
  data = [],
  title,
  description,
  suffix = "",
  loading = false,
  color = "#22c55e",
  prevColor,
  height = 240,
  showAverage = false,
}) {
  const { isDark } = useTheme();

  const gridColor = isDark ? "#1e293b" : "#f1f5f9";
  const textColor = isDark ? "#64748b" : "#94a3b8";
  const pColor = prevColor || (isDark ? "#334155" : "#e2e8f0");

  const average =
    showAverage && data.length > 0
      ? data.reduce((s, d) => s + d.value, 0) / data.length
      : null;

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
        {/* Current value pill */}
        {data.length > 0 && (
          <div className="flex flex-col items-end">
            <span
              className="text-xl font-bold text-neutral-900 dark:text-white tabular-nums"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {data[data.length - 1].value}
              {suffix}
            </span>
            <span className="text-xs text-neutral-400 dark:text-neutral-500">
              Latest
            </span>
          </div>
        )}
      </CardHeader>

      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ReLineChart
            data={data}
            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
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
              tickFormatter={(v) => `${v}${suffix}`}
            />
            <Tooltip
              content={<CustomTooltip suffix={suffix} />}
              cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: "3 3" }}
            />

            {/* Average reference line */}
            {average !== null && (
              <ReferenceLine
                y={average}
                stroke={color}
                strokeDasharray="6 3"
                strokeOpacity={0.4}
                label={{
                  value: `Avg ${average.toFixed(1)}${suffix}`,
                  position: "insideTopRight",
                  fontSize: 10,
                  fill: textColor,
                }}
              />
            )}

            {/* Previous */}
            <Line
              type="monotone"
              dataKey="prev"
              stroke={pColor}
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
              activeDot={false}
            />

            {/* Current */}
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 5,
                fill: color,
                strokeWidth: 2,
                stroke: isDark ? "#0d1117" : "#fff",
              }}
            />
          </ReLineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
