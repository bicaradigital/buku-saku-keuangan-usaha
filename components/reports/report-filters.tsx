"use client"

interface ReportFiltersProps {
  period: "daily" | "weekly" | "monthly"
  onPeriodChange: (period: "daily" | "weekly" | "monthly") => void
}

export default function ReportFilters({ period, onPeriodChange }: ReportFiltersProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-sm">
      <h3 className="mb-3 font-semibold text-gray-900">Filter Laporan</h3>
      <div className="space-y-2">
        {(["daily", "weekly", "monthly"] as const).map((p) => (
          <label key={p} className="flex items-center gap-3">
            <input
              type="radio"
              name="period"
              value={p}
              checked={period === p}
              onChange={() => onPeriodChange(p)}
              className="h-4 w-4"
            />
            <span className="text-sm font-medium text-gray-700">
              {p === "daily" ? "Harian" : p === "weekly" ? "Mingguan" : "Bulanan"}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
