import { useState } from "react";
import {
  AreaChart as ReAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTheme } from "@/providers/ThemeProvider";
import Card, {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";
import { ChartSkeleton } from "@/components/loaders/Skeleton";
import { SelectDropdown } from "@/components/overlay/Dropdown";

// ─── Tooltip ──────────────────────────────────────────────────────────────
function CustomTooltip({ active, payload, label, prefix, suffix }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="bg-white dark:bg-neutral-900
                    border border-neutral-200 dark:border-neutral-700
                    rounded-xl px-3.5 py-2.5 shadow-xl text-sm"
    >
      <p className="font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
        {label}
      </p>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: p.color }}
          />
          <span className="text-neutral-500 dark:text-neutral-400">
            {p.name === "value" ? "Current" : "Previous"}:
          </span>
          <span className="font-medium text-neutral-900 dark:text-neutral-100">
            {prefix}
            {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
            {suffix}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────
export default function AreaChartCard({
  data = [],
  title,
  description,
  prefix = "",
  suffix = "",
  loading = false,
  color = "#6366f1",
  height = 240,
}) {
  const { isDark } = useTheme();
  const [range, setRange] = useState("all");

  const gridColor = isDark ? "#1e293b" : "#f1f5f9";
  const textColor = isDark ? "#64748b" : "#94a3b8";
  const prevColor = isDark ? "#334155" : "#e2e8f0";

  const rangeOptions = [
    { value: "all", label: "All time" },
    { value: "6m", label: "Last 6M" },
    { value: "3m", label: "Last 3M" },
  ];

  const sliced =
    range === "6m" ? data.slice(-6) : range === "3m" ? data.slice(-3) : data;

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
        <SelectDropdown
          options={rangeOptions}
          value={range}
          onChange={setRange}
          width="w-32"
        />
      </CardHeader>

      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ReAreaChart
            data={sliced}
            margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id={`areaGrad-${title}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={color}
                  stopOpacity={isDark ? 0.2 : 0.15}
                />
                <stop offset="100%" stopColor={color} stopOpacity={0.01} />
              </linearGradient>
            </defs>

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
              tickFormatter={(v) =>
                suffix === "%"
                  ? `${v}%`
                  : prefix === "$"
                    ? `$${(v / 1000).toFixed(0)}k`
                    : v.toLocaleString()
              }
            />
            <Tooltip
              content={<CustomTooltip prefix={prefix} suffix={suffix} />}
              cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: "3 3" }}
            />

            {/* Previous period dashed */}
            <Area
              type="monotone"
              dataKey="prev"
              stroke={prevColor}
              strokeWidth={1.5}
              strokeDasharray="4 4"
              fill="none"
              dot={false}
            />

            {/* Current period */}
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              fill={`url(#areaGrad-${title})`}
              dot={false}
              activeDot={{ r: 4, fill: color, strokeWidth: 0 }}
            />
          </ReAreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div
        className="flex items-center gap-5 mt-4 pt-3
                      border-t border-neutral-100 dark:border-neutral-800"
      >
        <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="w-4 h-0.5 rounded" style={{ background: color }} />
          Current period
        </div>
        <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="w-4 h-px border-t-2 border-dashed border-neutral-300 dark:border-neutral-600" />
          Previous period
        </div>
      </div>
    </Card>
  );
}
