// Investor-Front/src/components/YearlyAnalysis.jsx
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import BarChartOverview from "@/components/dashboard/BarCharOverview";

// Helper functions (copied from original to keep standalone)
const getAmount = (val) => {
  if (typeof val === "number") return val;
  if (!val) return 0;
  return Number(String(val).replace(/,/g, "")) || 0;
};

/**
 * YearlyAnalysis Component
 * Renders:
 *  - Year range selector (start FY / end FY)
 *  - One BarChartOverview per financial year present in activeData
 *
 * @param {Array} activeData - Filtered + allocated data (each item has yearSummaryId.year, investId, amount, consolidatedProfit, investorId.name)
 * @param {Array} fyOptions - List of all available financial years (strings like "2023-2024")
 * @param {Object} filterValues - Current filters { startFy, endFy, investor, status }
 * @param {Function} onYearRangeChange - (type, value) => void, called when start or end FY changes
 * @param {Function} onClearYearRange - () => void, clears both startFy and endFy
 * @param {Function} formatCurrency - (amount) => formatted INR string
 */
export default function YearlyAnalysis({
  activeData,
  fyOptions,
  filterValues,
  onYearRangeChange,
  onClearYearRange,
  formatCurrency,
}) {
  // Build charts grouped by financial year (same logic as original)
  const chartsByYear = useMemo(() => {
    // Get distinct years from the already filtered/allocated data
    let yearsToRender = Array.from(
      new Set(activeData.map((s) => s?.yearSummaryId?.year).filter(Boolean))
    );
    yearsToRender.sort(
      (a, b) =>
        (parseInt(String(a).split("-")[0]) || 0) -
        (parseInt(String(b).split("-")[0]) || 0)
    );

    return yearsToRender.map((yearLabel) => {
      const items = activeData
        .filter((r) => r?.yearSummaryId?.year === yearLabel)
        .map((inv) => ({
          year: yearLabel,
          investId: inv?.investId,
          consolidatedProfit: getAmount(inv?.consolidatedProfit),
          investment: getAmount(inv?.amount),
          investor: inv?.investorId?.name,
        }));
      return { year: yearLabel, items };
    });
  }, [activeData]);

  // If there are no years to show, display a placeholder
  if (chartsByYear.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No investment data available for the selected filters.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Year Range Filter UI (matching original design) */}
      <div className="flex items-center gap-2 bg-accent rounded-md px-2 py-1 border w-fit">
        <span className="text-xs font-medium text-muted-foreground">
          FY Range:
        </span>
        <select
          className="bg-transparent text-sm focus:outline-none cursor-pointer"
          value={filterValues.startFy || ""}
          onChange={(e) => onYearRangeChange("startFy", e.target.value)}
        >
          <option value="">Start Year</option>
          {[...fyOptions].reverse().map((fy) => (
            <option key={`start-${fy}`} value={fy}>
              {fy}
            </option>
          ))}
        </select>
        <span className="text-muted-foreground">-</span>
        <select
          className="bg-transparent text-sm focus:outline-none cursor-pointer"
          value={filterValues.endFy || ""}
          onChange={(e) => onYearRangeChange("endFy", e.target.value)}
        >
          <option value="">End Year</option>
          {[...fyOptions].reverse().map((fy) => (
            <option key={`end-${fy}`} value={fy}>
              {fy}
            </option>
          ))}
        </select>
        {(filterValues.startFy || filterValues.endFy) && (
          <Button
            variant="ghost"
            size="icon"
            className="h-4 w-4 ml-1"
            onClick={onClearYearRange}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        )}
      </div>

      {/* Per‑Year Bar Charts */}
      <div className="space-y-6">
        {chartsByYear.map((chartDataObj) => {
          const title = `Investment Analysis — ${chartDataObj.year}`;
          return (
            <div key={chartDataObj.year}>
              <BarChartOverview
                title={title}
                data={chartDataObj.items}
                xAxisKey="investId"
                barKeys={[
                  { key: "investment", color: "#000000", name: "Investment (Net)" },
                  { key: "consolidatedProfit", color: "#E53935", name: "Returns (Net)" },
                ]}
                extraTooltipFields={["investor"]}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}