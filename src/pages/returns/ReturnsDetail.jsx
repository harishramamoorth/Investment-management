import React, { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useData } from "@/context/DataContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft, TrendingUp, IndianRupee, Info,
  ChevronDown, ChevronUp, Search, BarChart3, FileSpreadsheet
} from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import BarChartOverview from "@/components/dashboard/BarCharOverview";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import * as XLSX from "xlsx";

// ---------- Helpers ----------
const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 }).format(amount || 0);
const formatDate = (date) => (date ? new Date(date).toLocaleDateString() : "N/A");
const getYear = (summary) => summary?.year || "Unknown";
const checkBoolean = (val) => val === true || val === "true" || val === "Yes" || val === 1;
const checkIfMatured = (date) => date && new Date(date) < new Date();

// ------------------------------------------------------------------
// Manual totals use `consolidatedProfit` (matches Investor Detail page)
// Auto totals use `autoCalculatedReturn`
// ------------------------------------------------------------------
const calculateNetAmounts = (investments, useAuto = false) => {
  const investmentMap = {};
  investments.forEach(inv => {
    const investId = inv.investId;
    if (!investmentMap[investId]) {
      investmentMap[investId] = {
        initialInvestment: 0,
        reinvestedToPrincipal: 0,
        reinvestedNotAdded: 0,
        totalProfit: 0,
        paidInv: 0,
        paidRet: 0,
        paidRetActual: 0,
        maturityDate: inv.maturityDate,
        reinvested: false,
        hasPaid: false,
      };
    }
    const isReinvested = checkBoolean(inv.reinvested);
    const currentAmount = Number(inv.amount) || 0;
    if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
      investmentMap[investId].initialInvestment = currentAmount;
    }
  });
  investments.forEach(inv => {
    const investId = inv.investId;
    const isReinvested = checkBoolean(inv.reinvested);
    const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
    const rAmount = Number(inv.reinvestedAmount) || 0;
    if (isReinvested) {
      investmentMap[investId].reinvested = true;
      if (shouldAddToPrincipal) {
        investmentMap[investId].reinvestedToPrincipal += rAmount;
      } else {
        investmentMap[investId].reinvestedNotAdded += rAmount;
      }
    }
    // Manual = consolidatedProfit, Auto = autoCalculatedReturn
    const returnValue = useAuto ? (Number(inv.autoCalculatedReturn) || 0) : (Number(inv.consolidatedProfit) || 0);
    investmentMap[investId].totalProfit += returnValue;
    
    const isPaid = checkBoolean(inv.status);
    const shouldDeduct = checkBoolean(inv.deductFromTotal);
    const showReturnsOnDashboard = inv.showOnDashboard !== false;
    
    if (isPaid && (shouldDeduct === true || inv.deductFromTotal === undefined)) {
      investmentMap[investId].paidInv += Number(inv.paidInvestmentAmount) || 0;
      const pRet = Number(inv.paidReturnsAmount) || 0;
      investmentMap[investId].paidRetActual += pRet;
      if (showReturnsOnDashboard) {
        investmentMap[investId].paidRet += pRet;
      }
    }
    if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
      investmentMap[investId].maturityDate = inv.maturityDate;
    }
  });
  
  let tInv = 0, tRet = 0, tPInv = 0, tPRet = 0, tPRetActual = 0;
  let active = 0, matured = 0, reinvestedCount = 0;
  for (const item of Object.values(investmentMap)) {
    tInv += item.initialInvestment + item.reinvestedToPrincipal;
    tRet += item.totalProfit;
    tPInv += item.paidInv;
    tPRet += item.paidRet;
    tPRetActual += item.paidRetActual;
    if (item.reinvested) reinvestedCount++;
    if (checkIfMatured(item.maturityDate)) matured++;
    else active++;
  }
  return {
    totalOriginalInvestment: tInv,
    totalOriginalReturns: tRet,
    totalInvestmentPaid: tPInv,
    totalReturnsPaid: tPRet,
    netInvestmentDue: Math.max(0, tInv - tPInv),
    netReturnsDue: Math.max(0, tRet - tPRetActual),
    netTotalDue: Math.max(0, tInv - tPInv) + Math.max(0, tRet - tPRetActual),
    totalPortfolioValue: tInv + tRet,
    totalPaidAmount: tPInv + tPRet,
    activeInvestments: active,
    maturedInvestments: matured,
    reinvestedInvestments: reinvestedCount,
  };
};

const computeDaysActive = (inv, fyStart, fyEnd) => {
  const start = inv.agreementDate || inv.date;
  if (!start) return 0;
  const effectiveStart = new Date(Math.max(new Date(start).getTime(), fyStart.getTime()));
  const effectiveEnd = inv.maturityDate ? new Date(Math.min(new Date(inv.maturityDate).getTime(), fyEnd.getTime())) : fyEnd;
  if (effectiveEnd <= effectiveStart) return 0;
  return Math.ceil((effectiveEnd - effectiveStart) / (1000 * 60 * 60 * 24));
};

function ReturnsDetail() {
  const { investorId } = useParams();
  const navigate = useNavigate();
  const { individualSummaryContext, summaryContext } = useData();
  const [expandedId, setExpandedId] = useState(null);
  const [showFormulaDialog, setShowFormulaDialog] = useState(false);
  const [showCalcModal, setShowCalcModal] = useState(false);
  const [selectedCalc, setSelectedCalc] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState("ALL");

  const fiscalYears = useMemo(() => {
    const years = summaryContext.map(s => s.year).filter(Boolean);
    return [...new Set(years)].sort((a, b) => {
      const sa = a.split('-')[0] || '0';
      const sb = b.split('-')[0] || '0';
      return parseInt(sb) - parseInt(sa);
    });
  }, [summaryContext]);

  const allInvestments = useMemo(() => {
    return individualSummaryContext.filter(item => item.investorId?._id === investorId);
  }, [individualSummaryContext, investorId]);

  const filteredInvestments = useMemo(() => {
    if (selectedYear === "ALL") return allInvestments;
    return allInvestments.filter(item => getYear(item.yearSummaryId) === selectedYear);
  }, [allInvestments, selectedYear]);

  // ✅ Manual = consolidatedProfit, Auto = autoCalculatedReturn
  const manualStats = useMemo(() => calculateNetAmounts(allInvestments, false), [allInvestments]);
  const autoStats = useMemo(() => calculateNetAmounts(allInvestments, true), [allInvestments]);

  const totalManual = manualStats?.totalOriginalReturns || 0;
  const totalAuto = autoStats?.totalOriginalReturns || 0;
  const totalInvested = manualStats?.totalOriginalInvestment || 0;

  const byInvestId = useMemo(() => {
    const map = new Map();
    for (const rec of filteredInvestments) {
      const id = rec.investId || rec._id;
      if (!map.has(id)) map.set(id, []);
      map.get(id).push(rec);
    }
    return map;
  }, [filteredInvestments]);

  const investmentItems = useMemo(() => {
    const items = [];
    for (const [id, recs] of byInvestId.entries()) {
      const sorted = [...recs].sort((a, b) => {
        const ya = getYear(a.yearSummaryId);
        const yb = getYear(b.yearSummaryId);
        const sa = ya.split('-')[0] || '0';
        const sb = yb.split('-')[0] || '0';
        return parseInt(sa) - parseInt(sb);
      });
      
      let initialInvestment = 0;
      let reinvestedToPrincipal = 0;
      let totalAuto = 0;
      
      const nonReinvested = sorted.find(r => !checkBoolean(r.reinvested));
      if (nonReinvested) {
          initialInvestment = Number(nonReinvested.amount) || 0;
      } else if (sorted.length > 0) {
          const validAmounts = sorted.map(r => Number(r.amount) || 0).filter(a => a > 0);
          initialInvestment = validAmounts.length > 0 ? Math.min(...validAmounts) : 0;
      }

      for (const r of sorted) {
        if (checkBoolean(r.reinvested) && checkBoolean(r.addToPrincipal)) {
            reinvestedToPrincipal += Number(r.reinvestedAmount) || 0;
        }
        totalAuto += Number(r.autoCalculatedReturn) || 0;
      }
      
      const totalInvestedInv = initialInvestment + reinvestedToPrincipal;
      const roi = totalInvestedInv > 0 ? ((totalAuto / totalInvestedInv) * 100).toFixed(2) : 0;
      const latest = sorted[sorted.length - 1];
      const isMatured = checkIfMatured(latest.maturityDate);
      
      items.push({
        investId: id,
        totalInvested: totalInvestedInv,
        totalAutoReturns: totalAuto,
        roi,
        isMatured,
        records: sorted.map(r => {
          const summary = summaryContext.find(s => s._id === r.yearSummaryId);
          const companyProfit = summary?.netProfitAfterTax || 0;
          const fyStart = summary?.fyStartDate ? new Date(summary.fyStartDate) : null;
          const fyEnd = summary?.fyEndDate ? new Date(summary.fyEndDate) : null;
          let daysActive = 0;
          let totalDaysFY = 365;
          if (fyStart && fyEnd) {
            daysActive = computeDaysActive(r, fyStart, fyEnd);
            totalDaysFY = Math.round((fyEnd - fyStart) / (1000 * 60 * 60 * 24));
          }
          return {
            ...r,
            companyProfit,
            daysActive,
            totalDays: totalDaysFY,
          };
        }),
      });
    }
    return items;
  }, [byInvestId, summaryContext]);

  const filteredItems = useMemo(() => {
    if (!searchTerm) return investmentItems;
    const lower = searchTerm.toLowerCase();
    return investmentItems.filter(item =>
      item.investId.toLowerCase().includes(lower) ||
      item.records.some(r => getYear(r.yearSummaryId).toLowerCase().includes(lower))
    );
  }, [investmentItems, searchTerm]);

  // ---------- Export to Excel ----------
  const exportToExcel = () => {
    const exportRows = [];
    for (const item of filteredItems) {
      for (const record of item.records) {
        exportRows.push({
          "Investment ID": item.investId,
          "Fiscal Year": getYear(record.yearSummaryId),
          "Principal (₹)": record.amount,
          "Auto Return (₹)": record.autoCalculatedReturn || 0,
          "Manual Return (₹)": record.currentYearReturns || 0,
          "Share %": `${record.shareRatio}%`,
          "Agreement Date": record.agreementDate ? formatDate(record.agreementDate) : "",
          "Maturity Date": record.maturityDate ? formatDate(record.maturityDate) : "",
          "Reinvested": record.reinvested ? (record.addToPrincipal ? "To Principal" : "Returns Only") : "No",
          "Status": checkIfMatured(record.maturityDate) ? "Matured" : "Active"
        });
      }
    }
    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Investor_Returns");
    XLSX.writeFile(workbook, `Investor_${investorId}_Returns_${new Date().toISOString().slice(0,19)}.xlsx`);
  };
  // ------------------------------------

  if (allInvestments.length === 0) {
    return (
      <div className="p-6 text-center">
        No investments found.
        <Button variant="outline" className="ml-4" onClick={() => navigate("/returns")}>Back</Button>
      </div>
    );
  }

  const investor = allInvestments[0]?.investorId;

  return (
    <div className="space-y-6 p-4 md:p-6 max-w-7xl mx-auto">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={() => navigate("/returns")}><ArrowLeft className="w-4 h-4 mr-2" /> Back</Button>
          <h1 className="text-2xl font-bold">Investor Returns</h1>
          <Button variant="outline" size="sm" onClick={() => setShowFormulaDialog(true)}><Info className="w-4 h-4 mr-2" /> Formula</Button>
          <Button variant="outline" size="sm" onClick={exportToExcel}>
            <FileSpreadsheet className="w-4 h-4 mr-2" /> Export Excel
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle>{investor?.name}</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div><strong>ID:</strong> {investor?.customId || investor?._id}</div>
          <div><strong>Email:</strong> {investor?.email || "—"}</div>
          <div><strong>Phone:</strong> {investor?.phone || "—"}</div>
        </CardContent>
      </Card>

      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by Investment ID or Fiscal Year..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-9" />
        </div>
        <select
          className="border rounded-md px-3 py-2 bg-background text-sm"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
        >
          <option value="ALL">All Years</option>
          {fiscalYears.map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
        <StatsCard title="Total Invested" value={formatCurrency(totalInvested)} icon={<IndianRupee />} />
        <StatsCard title="Manual Returns" value={formatCurrency(totalManual)} icon={<TrendingUp />} />
        <StatsCard title="Auto Returns" value={formatCurrency(totalAuto)} icon={<TrendingUp />} />
        <StatsCard title="Portfolio (Manual)" value={formatCurrency(totalInvested + totalManual)} icon={<IndianRupee />} />
        <StatsCard title="Portfolio (Auto)" value={formatCurrency(totalInvested + totalAuto)} icon={<IndianRupee />} />
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-semibold">Investments</h2>
        {filteredItems.map((item) => {
          const isExpanded = expandedId === item.investId;
          const missingStart = item.records.some(r => !r.agreementDate && !r.date);
          const hasWarning = missingStart;
          return (
            <Card key={item.investId} className={`transition-all ${item.isMatured ? "bg-gray-50/50" : "border-2 border-primary/20 shadow-md"}`}>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{item.investId}</CardTitle>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <Badge variant={item.isMatured ? "destructive" : "default"} className="text-xs">
                        {item.isMatured ? "MATURED" : "ACTIVE"}
                      </Badge>
                      {item.records.some(r => checkBoolean(r.reinvested)) && <Badge variant="outline" className="text-xs bg-blue-100">Reinvested</Badge>}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setExpandedId(isExpanded ? null : item.investId)}>
                    {isExpanded ? <ChevronUp /> : <ChevronDown />}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {hasWarning && (
                  <div className="mb-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                    ⚠️ <strong>Warning:</strong> missing Agreement Date. Update record.
                  </div>
                )}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm p-2 bg-muted/30 rounded mb-3">
                  <div><span className="text-muted-foreground">Invested</span><br/><span className="font-bold">{formatCurrency(item.totalInvested)}</span></div>
                  <div><span className="text-muted-foreground">Auto Returns</span><br/><span className="font-bold text-green-600">{formatCurrency(item.totalAutoReturns)}</span></div>
                  <div><span className="text-muted-foreground">ROI (Auto)</span><br/><span className="font-bold">{item.roi}%</span></div>
                </div>
                {isExpanded && (
                  <div className="space-y-4 mt-3">
                    <h4 className="text-sm font-medium">Yearly Returns</h4>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm border">
                        <thead className="bg-muted">
                          <tr>
                            <th className="p-2 text-left">Year</th>
                            <th className="p-2 text-right">Principal (₹)</th>
                            <th className="p-2 text-right">Auto Return (₹)</th>
                            <th className="p-2 text-left">Share %</th>
                            <th className="p-2 text-left">Start</th>
                            <th className="p-2 text-left">Maturity</th>
                            <th className="p-2 text-left">Reinvest</th>
                          </tr>
                        </thead>
                        <tbody>
                          {item.records.map((r, idx) => {
                            const year = getYear(r.yearSummaryId);
                            return (
                              <tr key={idx} className="border-b hover:bg-muted/20">
                                <td className="p-2 font-mono">{year}</td>
                                <td className="p-2 text-right">{formatCurrency(r.amount)}</td>
                                <td className="p-2 text-right">
                                  <span
                                    className="cursor-pointer text-green-600 hover:underline"
                                    onClick={() => {
                                      setSelectedCalc({
                                        investorName: investor?.name,
                                        investId: item.investId,
                                        fiscalYear: year,
                                        breakdown: {
                                          amount: r.amount,
                                          autoReturn: r.autoCalculatedReturn || 0,
                                          manualReturn: r.currentYearReturns || 0,
                                          shareRatio: r.shareRatio,
                                          agreementDate: r.agreementDate,
                                          maturityDate: r.maturityDate,
                                          companyProfit: r.companyProfit,
                                          daysActive: r.daysActive,
                                          totalDays: r.totalDays,
                                        },
                                      });
                                      setShowCalcModal(true);
                                    }}
                                  >
                                    {formatCurrency(r.autoCalculatedReturn || 0)}
                                  </span>
                                </td>
                                <td className="p-2">{r.shareRatio}%</td>
                                <td className="p-2">{formatDate(r.agreementDate)}</td>
                                <td className="p-2">{formatDate(r.maturityDate)}</td>
                                <td className="p-2">
                                  {checkBoolean(r.reinvested) && (
                                    <Badge variant="outline" className="text-[10px]">
                                      {checkBoolean(r.addToPrincipal) ? "To Principal" : "Returns"}
                                    </Badge>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    {item.records.length > 1 && (
                      <div className="mt-4 pt-2">
                        <h5 className="text-sm font-medium mb-2">Trend</h5>
                        <div className="h-64">
                          <BarChartOverview
                            title=""
                            data={item.records.map(r => ({
                              year: getYear(r.yearSummaryId),
                              invested: r.amount,
                              returns: r.autoCalculatedReturn || 0,
                            }))}
                            xAxisKey="year"
                            barKeys={[
                              { key: "invested", color: "#4B5563", name: "Principal" },
                              { key: "returns", color: "#10B981", name: "Auto Return" },
                            ]}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Calculation Modal - 6‑Step Profit‑Share Formula */}
      <Dialog open={showCalcModal} onOpenChange={setShowCalcModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Auto Return – 6‑Step Profit‑Share Calculation</DialogTitle>
            <DialogDescription>How the auto return is derived from company profit</DialogDescription>
          </DialogHeader>
          {selectedCalc && (
            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div><strong>Investor:</strong> {selectedCalc.investorName}</div>
                <div><strong>Investment ID:</strong> {selectedCalc.investId}</div>
                <div><strong>Fiscal Year:</strong> {selectedCalc.fiscalYear}</div>
                <div><strong>Principal (this FY):</strong> {formatCurrency(selectedCalc.breakdown.amount)}</div>
                <div><strong>Share Ratio:</strong> {selectedCalc.breakdown.shareRatio}%</div>
                <div><strong>Agreement Date:</strong> {formatDate(selectedCalc.breakdown.agreementDate)}</div>
                <div><strong>Maturity Date:</strong> {formatDate(selectedCalc.breakdown.maturityDate)}</div>
                <div><strong>Company Profit (FY):</strong> {formatCurrency(selectedCalc.breakdown.companyProfit)}</div>
                <div><strong>Days Active in FY:</strong> {selectedCalc.breakdown.daysActive} / {selectedCalc.breakdown.totalDays}</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold">6‑Step Profit‑Share Formula</h4>
                <p><strong>Step 1 – Days in FY:</strong> {selectedCalc.breakdown.daysActive} days</p>
                <p><strong>Step 2 – Duration %:</strong> ({selectedCalc.breakdown.daysActive} / {selectedCalc.breakdown.totalDays}) × 100 = {((selectedCalc.breakdown.daysActive / selectedCalc.breakdown.totalDays) * 100).toFixed(2)}%</p>
                <p><strong>Step 3 – Principal %:</strong> (Investment / Total Company Principal) × 100 → depends on all investments in this FY</p>
                <p><strong>Step 4 – Raw Share:</strong> Principal% × Duration%</p>
                <p><strong>Step 5 – Normalized Share %:</strong> (Raw Share / Sum of all Raw Shares) × 100</p>
                <p><strong>Step 6 – Actual Return:</strong> Company Profit × (Normalized% / 100) = <strong className="text-green-600">{formatCurrency(selectedCalc.breakdown.autoReturn)}</strong></p>
              </div>
              <p className="text-xs text-muted-foreground">📘 Manual return for this year (original yearly data): {formatCurrency(selectedCalc.breakdown.manualReturn)}</p>
            </div>
          )}
          <Button onClick={() => setShowCalcModal(false)}>Close</Button>
        </DialogContent>
      </Dialog>

      <Dialog open={showFormulaDialog} onOpenChange={setShowFormulaDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>Auto‑Calculation (6‑Step Formula)</DialogTitle></DialogHeader>
          <div className="space-y-2 text-sm bg-gray-50 p-4 rounded-lg">
            <p><strong>1.</strong> Days in FY = overlap between investment period and fiscal year</p>
            <p><strong>2.</strong> Duration% = (Days in FY / Total FY days) × 100</p>
            <p><strong>3.</strong> Principal% = (Investment / Total Company Principal) × 100</p>
            <p><strong>4.</strong> Raw Share = Principal% × Duration%</p>
            <p><strong>5.</strong> Normalized% = (Raw Share / Sum of all Raw Shares) × 100</p>
            <p><strong>6.</strong> Actual Returns = Company Profit × (Normalized% / 100)</p>
            <p className="text-xs text-muted-foreground">Click any <strong>Auto Return</strong> to see the step‑by‑step calculation.</p>
          </div>
          <Button onClick={() => setShowFormulaDialog(false)}>Close</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ReturnsDetail;