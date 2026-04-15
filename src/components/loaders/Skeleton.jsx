// ─── Base skeleton block ──────────────────────────────────────────────────
export default function Skeleton({ className = "", rounded = "rounded-lg" }) {
  return (
    <div
      className={[
        "shimmer",
        "bg-neutral-200 dark:bg-neutral-800",
        rounded,
        className,
      ].join(" ")}
    />
  );
}

// ─── Stat card skeleton ───────────────────────────────────────────────────
export function StatCardSkeleton() {
  return (
    <div
      className="rounded-xl border border-neutral-200 dark:border-neutral-800
                    bg-white dark:bg-neutral-900 p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-9 w-9" rounded="rounded-lg" />
      </div>
      <Skeleton className="h-8 w-32" />
      <Skeleton className="h-3 w-20" />
    </div>
  );
}

// ─── Table skeleton ───────────────────────────────────────────────────────
export function TableSkeleton({ rows = 6 }) {
  return (
    <div
      className="space-y-0 rounded-xl border border-neutral-200 dark:border-neutral-800
                    bg-white dark:bg-neutral-900 overflow-hidden"
    >
      {/* Header */}
      <div
        className="flex items-center gap-4 px-5 py-3.5
                      border-b border-neutral-100 dark:border-neutral-800"
      >
        {[40, 100, 80, 60, 50].map((w, i) => (
          <Skeleton
            key={i}
            className={`h-3 w-${w === 40 ? "10" : w === 100 ? "24" : w === 80 ? "20" : w === 60 ? "16" : "12"}`}
          />
        ))}
      </div>

      {/* Rows */}
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 px-5 py-4
                     border-b border-neutral-50 dark:border-neutral-800/50 last:border-0"
        >
          {/* Avatar + name */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <Skeleton className="w-8 h-8 shrink-0" rounded="rounded-full" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-2.5 w-36" />
            </div>
          </div>
          <Skeleton className="h-5 w-14" rounded="rounded-full" />
          <Skeleton className="h-5 w-14" rounded="rounded-full" />
          <Skeleton className="h-3 w-20 hidden md:block" />
          <Skeleton className="h-7 w-7" rounded="rounded-md" />
        </div>
      ))}
    </div>
  );
}

// ─── Chart skeleton ───────────────────────────────────────────────────────
export function ChartSkeleton({ height = "h-64" }) {
  return (
    <div
      className={[
        "rounded-xl border border-neutral-200 dark:border-neutral-800",
        "bg-white dark:bg-neutral-900 p-5",
      ].join(" ")}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="space-y-1.5">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-8 w-24" rounded="rounded-lg" />
      </div>

      {/* Chart area */}
      <div className={`${height} flex items-end gap-2 px-2`}>
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton
            key={i}
            rounded="rounded-t-md"
            className="flex-1"
            style={{ height: `${30 + Math.random() * 60}%` }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Activity feed skeleton ───────────────────────────────────────────────
export function ActivitySkeleton({ rows = 5 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-start gap-3">
          <Skeleton className="w-8 h-8 shrink-0" rounded="rounded-full" />
          <div className="flex-1 space-y-1.5 pt-0.5">
            <Skeleton className="h-3 w-full max-w-70" />
            <Skeleton className="h-2.5 w-16" />
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Profile / settings skeleton ──────────────────────────────────────────
export function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Skeleton className="w-16 h-16" rounded="rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-48" />
        </div>
      </div>
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-1.5">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-10 w-full" rounded="rounded-lg" />
        </div>
      ))}
    </div>
  );
}
