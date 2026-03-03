import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

import {
  ArrowLeft,
  ReceiptIndianRupee,
  Tags,
  Percent,
  TrendingUp,
  Wallet,
  Coins,
  FileText,
  Download,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { useData } from "@/context/DataContext";
import API from "@/axios";

/* ----------------------- Helpers ----------------------- */
const formatCurrency = (amount) => {
  if (amount === null || amount === undefined || amount === "") return "N/A";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(amount));
};

const clamp100 = (v) => Math.max(0, Math.min(100, Number(v || 0)));

function normalizeFY(v) {
  return String(v ?? "")
    .replace(/\s+/g, "")
    .replace(/FY/gi, "")
    .replace(/[–—]/g, "-")
    .trim()
    .toLowerCase();
}

/* ---------------- KPI Card ---------------- */
function MetricCard({ icon: Icon, title, value, sub }) {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-0">
        <div className="p-4 md:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-muted-foreground">
                {title}
              </div>
              <div className="mt-1 text-2xl font-black tracking-tight">
                {value}
              </div>
              {sub ? (
                <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
              ) : null}
            </div>

            <div className="rounded-2xl border bg-muted/40 p-2.5">
              <Icon className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-transparent via-muted to-transparent" />
      </CardContent>
    </Card>
  );
}

/* ---------------- Section Title ---------------- */
function SectionTitle({ icon: Icon, title, desc, right }) {
  return (
    <div className="flex items-start justify-between gap-4 flex-wrap">
      <div className="flex items-start gap-3">
        {Icon ? (
          <div className="rounded-2xl border bg-muted/40 p-2">
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
        <div>
          <div className="text-lg md:text-xl font-black tracking-tight">
            {title}
          </div>
          {desc ? (
            <div className="text-sm text-muted-foreground">{desc}</div>
          ) : null}
        </div>
      </div>
      {right ? <div className="ml-auto">{right}</div> : null}
    </div>
  );
}

/* ---------------- Share Ratio Ring (Image-like UI) ---------------- */
/* ── Donut palette ── */
const DONUT_COLORS = [
  "#6366f1", "#f59e0b", "#10b981", "#ef4444", "#3b82f6",
  "#ec4899", "#14b8a6", "#f97316", "#8b5cf6", "#06b6d4",
  "#84cc16", "#d946ef", "#0ea5e9", "#a3e635", "#fb923c",
  "#c084fc", "#34d399", "#fbbf24", "#f472b6", "#38bdf8",
  "#4ade80", "#fb7185", "#a78bfa", "#fdba74", "#67e8f9",
];

function polarToXY(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function donutArc(cx, cy, R, r, startDeg, endDeg) {
  const s = polarToXY(cx, cy, R, startDeg);
  const e = polarToXY(cx, cy, R, endDeg);
  const si = polarToXY(cx, cy, r, startDeg);
  const ei = polarToXY(cx, cy, r, endDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${s.x} ${s.y}`,
    `A ${R} ${R} 0 ${large} 1 ${e.x} ${e.y}`,
    `L ${ei.x} ${ei.y}`,
    `A ${r} ${r} 0 ${large} 0 ${si.x} ${si.y}`,
    "Z",
  ].join(" ");
}

function ShareRatioRing({
  title,
  fyLabel = "FY22-23",
  centerTitle = "MRG ENGINEERING",
  items = [],
}) {
  const safe = (items || []).filter(Boolean);
  const total = safe.reduce((s, it) => s + (Number(it.pct) || 0), 0);

  /* Build arcs */
  const arcs = useMemo(() => {
    if (!safe.length) return [];
    const t = total || 1;
    let cursor = 0;
    return safe.map((it, i) => {
      const sweep = (Number(it.pct) / t) * 360;
      const start = cursor;
      const end = cursor + sweep - 0.4; // tiny gap
      cursor += sweep;
      return { ...it, start, end, color: DONUT_COLORS[i % DONUT_COLORS.length] };
    });
  }, [safe, total]);

  const svgSize = 260;
  const cx = svgSize / 2;
  const cy = svgSize / 2;
  const R = 110;
  const r = 66;


  return (
    <Card className="rounded-3xl overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-center tracking-tight">{title}</CardTitle>
        <CardDescription className="text-center">
          Distribution for the selected financial year
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-6">
        {/* Donut chart */}
        <div className="flex justify-center">
          <div className="relative" style={{ width: svgSize, height: svgSize }}>
            <svg width={svgSize} height={svgSize}>
              {arcs.map((arc, i) => (
                <path
                  key={`arc-${i}`}
                  d={donutArc(cx, cy, R, r, arc.start, arc.end)}
                  fill={arc.color}
                  opacity={0.9}
                />
              ))}
              {/* centre hole background */}
              <circle cx={cx} cy={cy} r={r - 4} fill="hsl(var(--background))" />
            </svg>
            {/* centre label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-[10px] font-semibold text-muted-foreground">{fyLabel}</div>
              <div className="text-xl font-black tracking-wide leading-none mt-0.5">MRG</div>
              <div className="text-[9px] text-muted-foreground mt-0.5">{centerTitle}</div>
            </div>
          </div>
        </div>

        {/* Legend grid */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {arcs.map((arc, i) => (
            <div
              key={`leg-${i}`}
              className="flex items-center gap-2 rounded-xl border bg-background px-3 py-2 shadow-sm"
            >
              <span
                className="inline-block shrink-0 rounded-sm"
                style={{ width: 10, height: 10, background: arc.color }}
              />
              <span className="text-[11px] font-semibold text-muted-foreground truncate">{arc.name}</span>
              <span className="ml-auto text-[11px] font-black shrink-0">{Number(arc.pct).toFixed(1)}%</span>
            </div>
          ))}
        </div>

        <div className="mt-3 text-[11px] text-muted-foreground text-center">
          Values shown as percentages. Total investors: {arcs.length}
        </div>
      </CardContent>
    </Card>
  );
}



/* ---------------- Income & Expenditure ---------------- */
function IncomeExpenseUI({ yearTitle, netProfit, netProfitPct, bubbles }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="text-center tracking-tight">
          INCOME & EXPENDITURE — {yearTitle}
        </CardTitle>
        <CardDescription className="text-center">
          Breakdown of major expense heads and net profit
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="space-y-3">
            {bubbles.slice(0, 4).map((b) => (
              <div
                key={b.label}
                className="rounded-2xl border bg-card p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground">
                      {b.label}
                    </div>
                    <div className="mt-1 text-lg font-black">{b.value}</div>
                  </div>
                  {b.note ? (
                    <Badge variant="secondary" className="text-xs">
                      {b.note}
                    </Badge>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border bg-gradient-to-b from-muted/50 to-background p-6 shadow-sm flex flex-col justify-center text-center">
            <div className="mx-auto mb-3 rounded-2xl border bg-background/70 p-2">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div className="text-xs font-semibold text-muted-foreground">
              NET PROFIT
            </div>
            <div className="mt-1 text-3xl font-black tracking-tight">
              {formatCurrency(netProfit)}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              Net profit ratio:{" "}
              <span className="font-semibold">{netProfitPct}%</span>
            </div>
            <div className="mt-4">
              <Progress value={clamp100(netProfitPct)} />
            </div>
          </div>

          <div className="space-y-3">
            {bubbles.slice(4).map((b) => (
              <div
                key={b.label}
                className="rounded-2xl border bg-card p-4 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground">
                      {b.label}
                    </div>
                    <div className="mt-1 text-lg font-black">{b.value}</div>
                  </div>
                  {b.note ? (
                    <Badge variant="secondary" className="text-xs">
                      {b.note}
                    </Badge>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 text-[11px] text-muted-foreground">
          Values are denoted in INR.
        </div>
      </CardContent>
    </Card>
  );
}

/* ---------------- Loading UI ---------------- */
function PageLoading() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <Skeleton className="h-10 w-28 rounded-xl" />
        <Skeleton className="h-8 w-48 rounded-xl" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-[110px] rounded-2xl" />
        ))}
      </div>

      <Skeleton className="h-[340px] rounded-2xl" />
      <Skeleton className="h-[420px] rounded-2xl" />
    </div>
  );
}

/* ---------------- FY Report Highlights Text Component ---------------- */
function FYReportHighlightsTextOnly({
  yearTitle = "2022–2023",
  subtitle = "",
  items = [],
  note = "Note: Values shown are based on audited/summary numbers for the year.",
}) {
  return (
    <Card className="rounded-3xl overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <CardTitle className="text-2xl md:text-3xl font-black tracking-tight">
              Report <span className="text-muted-foreground">({yearTitle})</span>
            </CardTitle>
            <CardDescription className="mt-1">{subtitle}</CardDescription>
          </div>

          <Badge className="rounded-full px-3 py-1.5 text-xs font-bold">
            FY {yearTitle}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-3">
          {items.map((text, idx) => (
            <div
              key={idx}
              className="rounded-2xl border bg-background p-4 shadow-sm hover:shadow transition"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1.5 h-2.5 w-2.5 rounded-full bg-emerald-600 shrink-0" />
                <div className="text-sm leading-relaxed">{text}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border bg-muted/10 p-4 text-xs text-muted-foreground">
          {note}
        </div>
      </CardContent>
    </Card>
  );
}

/* ----------------------- Page ----------------------- */
export default function FySummaryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { summaryContext } = useData();

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPdf, setShowPdf] = useState(false);

  // ── Investor summaries for ring charts ──
  const [investorSummaries, setInvestorSummaries] = useState([]);
  const [investorLoading, setInvestorLoading] = useState(false);

  const fromContext = useMemo(
    () => summaryContext?.find((s) => s._id === id),
    [summaryContext, id]
  );

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        if (fromContext) {
          setSummary(fromContext);
          return;
        }

        const res = await API.get(`/summary/${id}`);
        setSummary(res.data);
      } catch (e) {
        console.error(e);
        setSummary(null);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id, fromContext]);

  // ── Fetch investor summaries whenever the summary doc is ready ──
  useEffect(() => {
    if (!summary?._id) return;
    const fetchInvestorSummaries = async () => {
      try {
        setInvestorLoading(true);
        const res = await API.get(`/individualSummary/by-year/${summary._id}`);
        setInvestorSummaries(res.data || []);
      } catch (e) {
        console.error("Failed to load investor summaries:", e);
        setInvestorSummaries([]);
      } finally {
        setInvestorLoading(false);
      }
    };
    fetchInvestorSummaries();
  }, [summary]);

  // ── All derived values & hooks MUST be before any early returns (Rules of Hooks) ──
  const profitPct = Number(summary?.profitPercentage || 0);
  const turnoverPct = Number(summary?.turnoverRatio || 0);

  const fyNorm = normalizeFY(summary?.year);
  const isFY2122 = fyNorm.includes("2021-2022") || fyNorm.includes("2021-22");
  const isFY2223 = fyNorm.includes("2022-2023") || fyNorm.includes("2022-23");
  const isFY2324 = fyNorm.includes("2023-2024") || fyNorm.includes("2023-24");
  const isFY2425 = fyNorm.includes("2024-2025") || fyNorm.includes("2024-25");

  /* ── Compute ring items from real investor data ── */
  const shareRatioItems = useMemo(() => {
    return investorSummaries
      .filter((s) => s.shareRatio != null && s.shareRatio > 0)
      .map((s) => ({
        name: s.investorId?.customId || s.investorId?.name || s.investId || "?",
        pct: Number(s.shareRatio),
      }));
  }, [investorSummaries]);

  const individualReturnsItems = useMemo(() => {
    return investorSummaries
      .filter((s) => s.returnsOnInvestment != null && s.returnsOnInvestment > 0)
      .map((s) => ({
        name: s.investorId?.customId || s.investorId?.name || s.investId || "?",
        pct: Number(s.returnsOnInvestment),
      }));
  }, [investorSummaries]);

  if (loading) return <PageLoading />;

  if (!summary) {
    return (
      <div className="p-6 space-y-4 max-w-3xl mx-auto">
        <Card className="rounded-3xl">
          <CardHeader>
            <CardTitle>Summary not found</CardTitle>
            <CardDescription>
              The requested financial year summary doesn’t exist or was removed.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" onClick={() => navigate("/summaries")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Summaries
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }


  const incomeExpenseFY2122 = {
    yearTitle: "FY 2021 - 2022",
    netProfit: 109620,
    netProfitPct: 8.5,
    bubbles: [
      { label: "Marketing", value: formatCurrency(23460), note: "(1.8%)" },
      { label: "Depreciations", value: formatCurrency(42128), note: "(3.2%)" },
      { label: "Salary", value: formatCurrency(345880), note: "(27%)" },
      { label: "Office", value: formatCurrency(189837), note: "(14.8%)" },
      { label: "Travel", value: formatCurrency(40380), note: "(3.1%)" },
      { label: "WWQ", value: formatCurrency(77083), note: "(6%)" },
      { label: "Reimbursement", value: formatCurrency(83525), note: "(6.5%)" },
      { label: "Employee Welfare", value: formatCurrency(65720), note: "(5.1%)" },
      { label: "Bank Charges", value: formatCurrency(4137), note: "(0.3%)" },
      { label: "Rent", value: formatCurrency(100000), note: "(7.8%)" },
      {
        label: "Repair & Maintenance",
        value: formatCurrency(65004),
        note: "(5.2%)",
      },
      { label: "Sundry", value: formatCurrency(130000), note: "(10.1%)" },
    ],
  };

  const pdfUrl = "/audited-reports/MRG_AuditedReport_21-22.pdf";
  const pdfName = "MRG_AuditedReport_21-22.pdf";

  const handleViewPdf = () => {
    window.open(pdfUrl, "_blank", "noopener,noreferrer");
  };

  const handleDownloadPdf = () => {
    const a = document.createElement("a");
    a.href = pdfUrl;
    a.download = pdfName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  /* ---------------- FY22-23 ---------------- */
  const shareRatioFY2223 = [
    { name: "EJ", pct: 2.7 },
    { name: "MA", pct: 5.4 },
    { name: "MRG", pct: 35 },
    { name: "MS", pct: 2.7 },
    { name: "HA", pct: 2.7 },
    { name: "NH", pct: 2.7 },
    { name: "NR", pct: 1.1 },
    { name: "IMT", pct: 2.7 },
    { name: "SUL", pct: 2.7 },
    { name: "SUM", pct: 8.4 },
    { name: "MUB", pct: 3.6 },
    { name: "SYA", pct: 0.8 },
    { name: "MUB", pct: 1.5 },
    { name: "ABDL", pct: 1.4 },
    { name: "RAF", pct: 1.4 },
    { name: "MFM", pct: 3 },
    { name: "AAB", pct: 16.1 },
    { name: "MH", pct: 2.9 },
    { name: "ATQ", pct: 0.1 },
    { name: "SMS", pct: 1.4 },
    { name: "RAS", pct: 0.1 },
    { name: "MA", pct: 1.8 },
  ];

  /* ── FY22-23 hardcoded income/expense data ── */
  const incomeExpenseFY2223 = {
    yearTitle: "FY 2022 - 2023",
    netProfit: 248246,
    netProfitPct: 12.41,
    bubbles: [
      { label: "Salary", value: formatCurrency(797370) },
      { label: "Purchase", value: formatCurrency(324026) },
      { label: "Office expenses", value: formatCurrency(247355) },
      { label: "EWF", value: formatCurrency(186434) },
      { label: "Asset", value: formatCurrency(169000) },
      { label: "Receivables", value: formatCurrency(135000) },
      { label: "Travel", value: formatCurrency(113640) },
      { label: "Refund", value: formatCurrency(54326) },
      { label: "Project", value: formatCurrency(14064) },
      { label: "Marketing", value: formatCurrency(14552) },
      { label: "Bank charges", value: formatCurrency(6339) },
      { label: "Supplier", value: formatCurrency(6314) },
    ],
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div className="flex items-start gap-3">
          <Button
            variant="outline"
            className="rounded-2xl"
            onClick={() => navigate("/summaries")}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div>
            <div className="text-xs font-medium text-muted-foreground">
              Financial Year
            </div>
            <div className="text-2xl md:text-3xl font-black tracking-tight">
              {summary?.year}
            </div>
          </div>
        </div>

        <Badge variant="secondary" className="rounded-xl text-sm">
          Summary ID: {summary?.customId}
        </Badge>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          icon={ReceiptIndianRupee}
          title="Total Investment"
          value={formatCurrency(summary?.totalInvestment)}
        />
        <MetricCard
          icon={Coins}
          title="Total Income"
          value={formatCurrency(summary?.totalIncome)}
        />
        <MetricCard
          icon={Wallet}
          title="Total Expense"
          value={formatCurrency(summary?.totalExpense)}
        />
        <MetricCard
          icon={TrendingUp}
          title="Net Profit After Tax"
          value={formatCurrency(summary?.netProfitAfterTax)}
        />
      </div>

      {/* Full Details */}
      <Card className="rounded-3xl overflow-hidden">
        <CardHeader>
          <SectionTitle
            icon={Tags}
            title="Full Details"
            desc="Key metrics and year summary"
          />
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            {[
              ["Net Profit Before Tax", formatCurrency(summary?.netProfitBeforeTax)],
              ["Income Tax Paid", formatCurrency(summary?.incomeTaxPaid)],
              [
                "TurnOver Ratio",
                summary?.turnoverRatio !== undefined && summary?.turnoverRatio !== null
                  ? `${summary.turnoverRatio} %`
                  : "N/A",
              ],
              [
                "Profit Percentage",
                summary?.profitPercentage !== undefined && summary?.profitPercentage !== null
                  ? `${summary?.profitPercentage} %`
                  : "N/A",
              ],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-center justify-between rounded-2xl border bg-card p-4 shadow-sm"
              >
                <span className="text-muted-foreground">{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Percent className="w-4 h-4" /> Profit %
                </span>
                <span className="font-semibold">{profitPct}%</span>
              </div>
              <Progress value={clamp100(profitPct)} />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center gap-2">
                  <Percent className="w-4 h-4" /> TurnOver %
                </span>
                <span className="font-semibold">{turnoverPct}%</span>
              </div>
              <Progress value={clamp100(turnoverPct)} />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="text-sm text-muted-foreground">Description</div>
            <div className="text-sm leading-relaxed whitespace-pre-wrap rounded-2xl border bg-muted/20 p-4">
              {summary?.description || "-"}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FY22-23 */}
      {isFY2223 && (
        <div className="space-y-6">
          <FYReportHighlightsTextOnly
            yearTitle="2022–2023"
            items={[
              <>
                MRG Engineering has made a significant growth in cash flow. We
                have achieved <span className="font-black">11.64%</span> average
                returns on investment.
              </>,
              <>
                Profit percentage stands at{" "}
                <span className="font-black">12.41%</span> before taxes, which is{" "}
                <span className="font-black">3.66%</span> more than the previous
                year.
              </>,
              <>
                Turnover for FY 22–23 stands at{" "}
                <span className="font-black">₹23.8 Lakhs</span>.
              </>,
              <>
                Net profit before tax stands at{" "}
                <span className="font-black">₹2,48,246</span>, which is{" "}
                <span className="font-black">226%</span> more than the previous
                year.
              </>,
            ]}
          />

          <IncomeExpenseUI
            yearTitle={incomeExpenseFY2223.yearTitle}
            netProfit={incomeExpenseFY2223.netProfit}
            netProfitPct={incomeExpenseFY2223.netProfitPct}
            bubbles={incomeExpenseFY2223.bubbles}
          />

          {investorLoading ? (
            <Skeleton className="h-[520px] rounded-3xl" />
          ) : shareRatioItems.length > 0 ? (
            <ShareRatioRing
              title="INVESTOR SHARE RATIO — FY22-23"
              fyLabel="FY22-23"
              items={shareRatioItems}
            />
          ) : (
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-center tracking-tight">
                  INVESTOR SHARE RATIO — FY22-23
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  No share ratio data available for this financial year.
                </p>
              </CardHeader>
            </Card>
          )}

          {investorLoading ? (
            <Skeleton className="h-[520px] rounded-3xl" />
          ) : individualReturnsItems.length > 0 ? (
            <ShareRatioRing
              title="INDIVIDUAL RETURNS — FY22-23"
              fyLabel="FY22-23"
              items={individualReturnsItems}
            />
          ) : (
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-center tracking-tight">
                  INDIVIDUAL RETURNS — FY22-23
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  No individual returns data available for this financial year.
                </p>
              </CardHeader>
            </Card>
          )}
        </div>
      )}

      {/* FY21-22 */}
      {isFY2122 && (
        <div className="space-y-6">
          {investorLoading ? (
            <Skeleton className="h-[520px] rounded-3xl" />
          ) : shareRatioItems.length > 0 ? (
            <ShareRatioRing
              title="SHARE RATIO — FY21-22"
              fyLabel="FY21-22"
              items={shareRatioItems}
            />
          ) : (
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-center tracking-tight">
                  SHARE RATIO — FY21-22
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  No share ratio data available for this financial year.
                </p>
              </CardHeader>
            </Card>
          )}

          {investorLoading ? (
            <Skeleton className="h-[520px] rounded-3xl" />
          ) : individualReturnsItems.length > 0 ? (
            <ShareRatioRing
              title="INDIVIDUAL RETURNS — FY21-22"
              fyLabel="FY21-22"
              items={individualReturnsItems}
            />
          ) : (
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-center tracking-tight">
                  INDIVIDUAL RETURNS — FY21-22
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  No individual returns data available for this financial year.
                </p>
              </CardHeader>
            </Card>
          )}

          <IncomeExpenseUI
            yearTitle={incomeExpenseFY2122.yearTitle}
            netProfit={incomeExpenseFY2122.netProfit}
            netProfitPct={incomeExpenseFY2122.netProfitPct}
            bubbles={incomeExpenseFY2122.bubbles}
          />

          {/* PDF Section */}
          <Card className="rounded-3xl overflow-hidden">
            <CardHeader>
              <SectionTitle
                icon={FileText}
                title="AUDITED REPORT PDF"
                desc="Preview inside page + view & download options"
                right={
                  <div className="flex gap-2 flex-wrap">
                    <Button variant="outline" onClick={handleViewPdf}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View
                    </Button>

                    <Button onClick={handleDownloadPdf}>
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>

                    <Button
                      variant="secondary"
                      onClick={() => setShowPdf((s) => !s)}
                    >
                      {showPdf ? (
                        <>
                          <ChevronUp className="w-4 h-4 mr-2" />
                          Hide Preview
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4 mr-2" />
                          Show Preview
                        </>
                      )}
                    </Button>
                  </div>
                }
              />
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="text-sm text-muted-foreground">
                File:{" "}
                <span className="font-semibold text-foreground">{pdfName}</span>
              </div>

              {showPdf ? (
                <>
                  <div className="rounded-2xl border overflow-hidden bg-muted/20">
                    <iframe
                      title="Audited Report Preview"
                      src={`${pdfUrl}#view=fitH`}
                      className="w-full"
                      style={{ height: "80vh" }}
                    />
                  </div>

                  <div className="text-xs text-muted-foreground">
                    If preview doesn’t show on some mobiles, use the View button.
                  </div>
                </>
              ) : (
                <div className="rounded-2xl border bg-muted/20 p-4 text-sm text-muted-foreground">
                  Click <span className="font-semibold">Show Preview</span> to
                  open it here.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* FY23-24 */}
      {isFY2324 && (
        <div className="space-y-6">
          {investorLoading ? (
            <Skeleton className="h-[520px] rounded-3xl" />
          ) : shareRatioItems.length > 0 ? (
            <ShareRatioRing
              title="INVESTOR SHARE RATIO — FY23-24"
              fyLabel="FY23-24"
              items={shareRatioItems}
            />
          ) : (
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-center tracking-tight">
                  INVESTOR SHARE RATIO — FY23-24
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  No share ratio data available for this financial year.
                </p>
              </CardHeader>
            </Card>
          )}

          {investorLoading ? (
            <Skeleton className="h-[520px] rounded-3xl" />
          ) : individualReturnsItems.length > 0 ? (
            <ShareRatioRing
              title="INDIVIDUAL RETURNS — FY23-24"
              fyLabel="FY23-24"
              items={individualReturnsItems}
            />
          ) : (
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-center tracking-tight">
                  INDIVIDUAL RETURNS — FY23-24
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  No individual returns data available for this financial year.
                </p>
              </CardHeader>
            </Card>
          )}
        </div>
      )}

      {/* FY24-25 */}
      {isFY2425 && (
        <div className="space-y-6">
          {investorLoading ? (
            <Skeleton className="h-[520px] rounded-3xl" />
          ) : shareRatioItems.length > 0 ? (
            <ShareRatioRing
              title="INVESTOR SHARE RATIO — FY24-25"
              fyLabel="FY24-25"
              items={shareRatioItems}
            />
          ) : (
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-center tracking-tight">
                  INVESTOR SHARE RATIO — FY24-25
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  No share ratio data available for this financial year.
                </p>
              </CardHeader>
            </Card>
          )}

          {investorLoading ? (
            <Skeleton className="h-[520px] rounded-3xl" />
          ) : individualReturnsItems.length > 0 ? (
            <ShareRatioRing
              title="INDIVIDUAL RETURNS — FY24-25"
              fyLabel="FY24-25"
              items={individualReturnsItems}
            />
          ) : (
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="text-center tracking-tight">
                  INDIVIDUAL RETURNS — FY24-25
                </CardTitle>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  No individual returns data available for this financial year.
                </p>
              </CardHeader>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}