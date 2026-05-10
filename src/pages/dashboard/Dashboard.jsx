import React, { useEffect, useState, useMemo } from 'react';
import { StatsCard } from "@/components/dashboard/StatsCard";
import {
  Users, TrendingUp, ReceiptIndianRupee, BadgeIndianRupee,
  Loader2, Calendar, Download, ChevronUp, ChevronDown,
  Clock, AlertCircle, CheckCircle, TrendingDown, TrendingUp as TrendUpIcon
} from "lucide-react";
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import BarChartOverview from '../../components/dashboard/BarCharOverview';
import LineChartOverview from '../../components/dashboard/LineChartOverview';

// ---------- Helpers (identical to IndividualSummary) ----------
const checkBoolean = (value) => {
  if (value === true || value === "true" || value === "Yes" || value === 1) return true;
  return false;
};

const getAmount = (val) => {
  if (typeof val === 'number') return val;
  if (!val) return 0;
  return Number(String(val).replace(/,/g, '')) || 0;
};

const formatCurrency = (value = 0) => {
  if (value === undefined || value === null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR',
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(value);
};

const formatPercent = (value = 0) => {
  if (value === undefined || value === null) return '—';
  return `${value.toFixed(2)}%`;
};

const determineStatus = (netInvestment, netReturns, totalPaid, maturityDateStr, manualStatus) => {
  const balanceRemaining = netInvestment + netReturns;
  let isMatured = false;
  if (maturityDateStr) {
    const matDate = new Date(maturityDateStr);
    if (!isNaN(matDate.getTime())) {
      const today = new Date();
      today.setHours(0,0,0,0);
      matDate.setHours(0,0,0,0);
      if (matDate <= today) isMatured = true;
    }
  }
  if (balanceRemaining > 0 && totalPaid > 0) {
    return isMatured ? "Partially Paid Matured" : "Partially Paid Active";
  }
  if (balanceRemaining <= 0 && totalPaid > 0) return "Settled";
  if (checkBoolean(manualStatus) && balanceRemaining <= 0) return "Settled";
  return isMatured ? "Matured" : "Active";
};

// Helper: returns both gross and net totals for a set of investments
const calculateGrossAndNetAmounts = (investments) => {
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
        paidRetActual: 0,
        paidRetVisible: 0,
        maturityDate: inv.maturityDate,
        reinvested: false,
        investmentDate: inv.date,
        maturityDateForExport: inv.maturityDate,
      };
    }

    const isReinvested = checkBoolean(inv.reinvested);
    const currentAmount = getAmount(inv.amount);
    
    if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
      investmentMap[investId].initialInvestment = currentAmount;
    }

    if (isReinvested) {
      investmentMap[investId].reinvested = true;
      const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
      const rAmount = getAmount(inv.reinvestedAmount);
      if (shouldAddToPrincipal) {
        investmentMap[investId].reinvestedToPrincipal += rAmount;
      } else {
        investmentMap[investId].reinvestedNotAdded += rAmount;
      }
    }

    investmentMap[investId].totalProfit += getAmount(inv.consolidatedProfit);

    const isPaid = checkBoolean(inv.status);
    const shouldDeduct = inv.deductFromTotal !== false;
    if (isPaid && shouldDeduct) {
      investmentMap[investId].paidInv += getAmount(inv.paidInvestmentAmount);
      const paidRet = getAmount(inv.paidReturnsAmount);
      investmentMap[investId].paidRetActual += paidRet;
      if (inv.showOnDashboard !== false) {
        investmentMap[investId].paidRetVisible += paidRet;
      }
    }

    if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
      investmentMap[investId].maturityDate = inv.maturityDate;
    }
    if (inv.date && (!investmentMap[investId].investmentDate || new Date(inv.date) < new Date(investmentMap[investId].investmentDate))) {
      investmentMap[investId].investmentDate = inv.date;
    }
    if (inv.maturityDate && (!investmentMap[investId].maturityDateForExport || new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDateForExport))) {
      investmentMap[investId].maturityDateForExport = inv.maturityDate;
    }
  });

  let grossTotal = 0;
  let netTotal = 0;

  Object.keys(investmentMap).forEach(id => {
    const item = investmentMap[id];
    const totalInvestment = item.initialInvestment + item.reinvestedToPrincipal;
    const netInvestment = Math.max(0, totalInvestment - item.paidInv);
    const netReturns = Math.max(0, item.totalProfit - item.paidRetActual);
    const totalPaidOut = item.paidInv + item.paidRetVisible;
    const calcStatus = determineStatus(netInvestment, netReturns, totalPaidOut, item.maturityDate, false);

    grossTotal += totalInvestment;
    if (calcStatus !== "Settled") {
      netTotal += netInvestment;
    }
  });

  return { grossTotal, netTotal };
};

// ---------- Dashboard Component ----------
const Dashboard = () => {
  const { user } = useAuth();
  const { userContext, investorContext, summaryContext, individualSummaryContext } = useData();

  const [investorCount, setInvestorCount] = useState(0);
  const [allSummaries, setAllSummaries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: 'year', direction: 'asc' });
  const [filterValues, setFilterValues] = useState({ startFy: "", endFy: "", investor: [], status: "" });

  const getFinancialYearFromDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return null;
    const year = date.getFullYear();
    const month = date.getMonth();
    const fyStart = month >= 3 ? year : year - 1;
    return `${fyStart}-${fyStart + 1}`;
  };

  const filterIndividuals = (records, filters) => {
    const { startFy, endFy, investor = [] } = filters;
    let filtered = [...records];
    if (startFy && endFy) {
      filtered = filtered.filter(item => {
        const originalYear = item?.yearSummaryId?.year;
        let itemFy;
        if (originalYear === "2020-2021" || originalYear === "2021-2022") itemFy = originalYear;
        else itemFy = getFinancialYearFromDate(item.date) || originalYear;
        return itemFy && itemFy >= startFy && itemFy <= endFy;
      });
    }
    if (investor.length) {
      filtered = filtered.filter(p => investor.includes(p?.investorId?.name));
    }
    return filtered;
  };

  const filteredIndividualsTotal = useMemo(() => {
    if (!individualSummaryContext) return [];
    return filterIndividuals(individualSummaryContext, filterValues);
  }, [individualSummaryContext, filterValues]);

  const grossInvestmentByYear = useMemo(() => {
    if (!individualSummaryContext) return {};
    const years = [...new Set((summaryContext || []).map(s => s.year).filter(Boolean))];
    const result = {};
    years.forEach(year => {
      const yearFiltered = filterIndividuals(individualSummaryContext, {
        ...filterValues,
        startFy: year,
        endFy: year,
      });
      result[year] = calculateGrossAndNetAmounts(yearFiltered).grossTotal;
    });
    return result;
  }, [individualSummaryContext, summaryContext, filterValues]);

  const individualNetByYear = useMemo(() => {
    if (!individualSummaryContext) return {};
    const years = [...new Set((summaryContext || []).map(s => s.year).filter(Boolean))];
    const result = {};
    years.forEach(year => {
      const yearFiltered = filterIndividuals(individualSummaryContext, {
        ...filterValues,
        startFy: year,
        endFy: year,
      });
      result[year] = calculateGrossAndNetAmounts(yearFiltered).netTotal;
    });
    return result;
  }, [individualSummaryContext, summaryContext, filterValues]);

  const totalGrossInvestment = useMemo(() => {
    return Object.values(grossInvestmentByYear).reduce((sum, val) => sum + val, 0);
  }, [grossInvestmentByYear]);

  const totalNetInvestment = useMemo(() => {
    return Object.values(individualNetByYear).reduce((sum, val) => sum + val, 0);
  }, [individualNetByYear]);

  useEffect(() => {
    setIsLoading(true);
    try {
      setInvestorCount(investorContext?.length || 0);
      if (summaryContext && summaryContext.length > 0) {
        const sorted = [...summaryContext].sort((a, b) => {
          const startA = parseInt(a.year?.split('-')[0] || 0);
          const startB = parseInt(b.year?.split('-')[0] || 0);
          return startA - startB;
        });
        setAllSummaries(sorted);
      } else setAllSummaries([]);
    } catch (error) { console.error('Dashboard data error:', error); }
    finally { setIsLoading(false); }
  }, [investorContext, summaryContext]);

  const sortedSummaries = useMemo(() => {
    if (!allSummaries.length) return [];
    const sorted = [...allSummaries];
    sorted.sort((a, b) => {
      let aVal = a[sortConfig.key], bVal = b[sortConfig.key];
      if (sortConfig.key === 'year') {
        aVal = parseInt(a.year?.split('-')[0] || 0);
        bVal = parseInt(b.year?.split('-')[0] || 0);
      }
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [allSummaries, sortConfig]);

  // 👇 NEW: Filter out future/pending years for charts (2025-2026 and beyond)
  const chartData = useMemo(() => {
    return sortedSummaries.filter(s => s.year !== '2025-2026' && s.year !== '2026-2027');
  }, [sortedSummaries]);

  const totalIncome = useMemo(() => {
    return chartData.reduce((sum, summary) => sum + (summary.totalIncome || 0), 0);
  }, [chartData]);

  const totalExpense = useMemo(() => {
    return chartData.reduce((sum, summary) => sum + (summary.totalExpense || 0), 0);
  }, [chartData]);

  const totalNetProfit = useMemo(() => {
    return chartData.reduce((sum, summary) => sum + (summary.netProfitAfterTax || 0), 0);
  }, [chartData]);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const downloadCSV = () => {
    const headers = ['Year', 'Gross Investment (Original)', 'Individual Net Investment', 'Income (₹)', 'Expense (₹)', 'Net Profit (₹)', 'Profit %', 'Turnover %', 'Tax (₹)', 'Status'];
    const rows = sortedSummaries.map(s => [
      s.year,
      grossInvestmentByYear[s.year] || 0,
      individualNetByYear[s.year] || 0,
      s.totalIncome || 0,
      s.totalExpense || 0,
      s.netProfitAfterTax || 0,
      s.profitPercentage || '',
      s.turnoverRatio || '',
      s.incomeTaxPaid || '',
      ['2025-2026', '2026-2027'].includes(s.year) ? 'Pending' : 'Finalized'
    ]);
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `financial_summary_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const insights = useMemo(() => {
    if (!chartData.length) return null;
    const highestIncome = Math.max(...chartData.map(s => s.totalIncome || 0));
    const bestProfitPct = Math.max(...chartData.map(s => s.profitPercentage || 0));
    const bestProfitYear = chartData.find(s => s.profitPercentage === bestProfitPct)?.year;
    return { highestIncome, bestProfitPct, bestProfitYear };
  }, [chartData]);

  const maxNetProfit = Math.max(...chartData.map(s => s.netProfitAfterTax || 0), 0);
  const rowToHighlight = chartData.find(s => (s.netProfitAfterTax || 0) === maxNetProfit)?.year;

  if (isLoading) return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
    </div>
  );
  if (!allSummaries.length) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center bg-white p-8 rounded-2xl shadow-md">
        <AlertCircle className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p className="text-gray-600">No financial data available</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <div className="max-w-7xl mx-auto space-y-8 px-4 py-6 md:px-6 md:py-8">
        
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                Financial Dashboard
              </h1>
              <p className="text-gray-500 mt-1">Welcome back, <span className="font-semibold text-gray-700">{userContext?.name}</span></p>
            </div>
            <div className="flex items-center gap-3">
              {user?.role === "Admin" && (
                <div className="bg-indigo-100 px-4 py-2 rounded-full text-sm font-semibold text-indigo-800 flex items-center gap-2 shadow-sm">
                  <Users className="w-4 h-4" /> {investorCount} Investors
                </div>
              )}
              <button onClick={downloadCSV} className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold shadow-md transition-all duration-200 hover:shadow-lg">
                <Download className="w-4 h-4" /> Export CSV
              </button>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          <StatsCard
            title="Total Gross Investment (Original)"
            value={formatCurrency(totalGrossInvestment)}
            icon={<ReceiptIndianRupee className="w-5 h-5" />}
            description="Sum of Gross Investment (Original) column – all years"
            className="bg-white border-l-4 border-l-indigo-500 shadow-md hover:shadow-lg transition-all duration-200"
          />
          <StatsCard
            title="Total Net Investment (Remaining)"
            value={formatCurrency(totalNetInvestment)}
            icon={<ReceiptIndianRupee className="w-5 h-5" />}
            description="Sum of Individual Net Investment column – all years"
            className="bg-white border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-all duration-200"
          />
          <StatsCard
            title="Total Income in MRG"
            value={formatCurrency(totalIncome)}
            description="sum of Income column (excluding future years)"
            icon={<TrendingUp className="w-5 h-5" />}
            className="bg-white border-l-4 border-l-green-500 shadow-md hover:shadow-lg transition-all duration-200"
          />
          <StatsCard
            title="Total Expense in MRG"
            value={formatCurrency(totalExpense)}
            description="sum of Expense column (excluding future years)"
            icon={<ReceiptIndianRupee className="w-5 h-5" />}
            className="bg-white border-l-4 border-l-amber-500 shadow-md hover:shadow-lg transition-all duration-200"
          />
          <StatsCard
            title="Net Profit in MRG"
            value={formatCurrency(totalNetProfit)}
            description="sum of Net Profit column (excluding future years)"
            icon={<BadgeIndianRupee className="w-5 h-5" />}
            className="bg-white border-l-4 border-l-red-500 shadow-md hover:shadow-lg transition-all duration-200"
          />
        </div>

        {/* Year‑by‑Year Table (unchanged) */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-red-500" />
                Year‑by‑Year Breakdown
              </h2>
              <div className="text-xs text-gray-500 bg-gray-200 px-3 py-1 rounded-full font-mono">{sortedSummaries.length} years</div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 sticky top-0 z-10 shadow-sm">
                <tr className="border-b border-gray-300">
                  <th className="px-5 py-4 text-left text-xs font-bold uppercase tracking-wider text-gray-600">Year</th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-600 cursor-pointer hover:text-gray-900" onClick={() => requestSort('grossInvestment')}>
                    Gross Investment (Original) {sortConfig.key === 'grossInvestment' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3 inline ml-1" /> : <ChevronDown className="w-3 h-3 inline ml-1" />)}
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-600 cursor-pointer hover:text-gray-900" onClick={() => requestSort('individualNet')}>
                    Individual Net Investment {sortConfig.key === 'individualNet' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3 inline ml-1" /> : <ChevronDown className="w-3 h-3 inline ml-1" />)}
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-600 cursor-pointer hover:text-gray-900" onClick={() => requestSort('totalIncome')}>
                    Income {sortConfig.key === 'totalIncome' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3 inline ml-1" /> : <ChevronDown className="w-3 h-3 inline ml-1" />)}
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-600 cursor-pointer hover:text-gray-900" onClick={() => requestSort('totalExpense')}>
                    Expense {sortConfig.key === 'totalExpense' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3 inline ml-1" /> : <ChevronDown className="w-3 h-3 inline ml-1" />)}
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-600 cursor-pointer hover:text-gray-900" onClick={() => requestSort('netProfitAfterTax')}>
                    Net Profit {sortConfig.key === 'netProfitAfterTax' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3 inline ml-1" /> : <ChevronDown className="w-3 h-3 inline ml-1" />)}
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-600">Profit %</th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-600">Turnover</th>
                  <th className="px-5 py-4 text-right text-xs font-bold uppercase tracking-wider text-gray-600">Tax</th>
                  <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-wider text-gray-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sortedSummaries.map((summary) => {
                  const pending = ['2025-2026', '2026-2027'].includes(summary.year);
                  const grossTotal = grossInvestmentByYear[summary.year] || 0;
                  const individualTotal = individualNetByYear[summary.year] || 0;
                  const isHighlighted = summary.year === rowToHighlight;
                  const profitPositive = (summary.netProfitAfterTax || 0) > 0;

                  return (
                    <tr key={summary.year} className={`transition-all duration-200 ${isHighlighted ? 'bg-red-50 hover:bg-red-100 border-l-4 border-l-red-500' : 'hover:bg-gray-50'}`}>
                      <td className="px-5 py-4 font-semibold text-gray-800">{summary.year}</td>
                      <td className="px-5 py-4 text-right font-mono text-indigo-700 font-semibold">{formatCurrency(grossTotal)}</td>
                      <td className="px-5 py-4 text-right font-mono text-blue-700 font-semibold">{formatCurrency(individualTotal)}</td>
                      <td className="px-5 py-4 text-right font-mono text-red-600">{formatCurrency(summary.totalIncome || 0)}</td>
                      <td className="px-5 py-4 text-right font-mono text-gray-500">{formatCurrency(summary.totalExpense || 0)}</td>
                      <td className="px-5 py-4 text-right font-mono font-semibold flex items-center justify-end gap-1">
                        {profitPositive ? <TrendUpIcon className="w-4 h-4 text-emerald-500" /> : <TrendingDown className="w-4 h-4 text-red-400" />}
                        <span className={profitPositive ? 'text-emerald-700' : 'text-red-600'}>{formatCurrency(summary.netProfitAfterTax || 0)}</span>
                      </td>
                      <td className="px-5 py-4 text-right text-gray-600">{pending ? '—' : formatPercent(summary.profitPercentage)}</td>
                      <td className="px-5 py-4 text-right text-gray-600">{pending ? '—' : formatPercent(summary.turnoverRatio)}</td>
                      <td className="px-5 py-4 text-right text-gray-600">{pending ? '—' : formatCurrency(summary.incomeTaxPaid)}</td>
                    <td className="px-5 py-4 text-center">
  {summary.year === '2025-2026' ? (
    <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold shadow-sm">
      <Clock className="w-3 h-3" /> Auditing is in Progress
    </span>
  ) : summary.year === '2026-2027' ? (
    <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold shadow-sm">
      <Clock className="w-3 h-3" /> Still Counting
    </span>
  ) : pending ? (
    <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold shadow-sm">
      <Clock className="w-3 h-3" /> Pending
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold shadow-sm">
      <CheckCircle className="w-3 h-3" /> Finalized
    </span>
  )}
</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-3 bg-gray-50 text-xs text-gray-500 border-t border-gray-200 flex justify-between items-center">
            <span className="flex items-center gap-1">📊 Gross Investment (Original) = total principal ever invested (original + reinvested amounts added to principal) before any payments. Values are <strong>live</strong> from Individual Summary records.</span>
            <span className="text-red-600 font-medium">🔴 Red row = highest Net Profit ({maxNetProfit > 0 ? formatCurrency(maxNetProfit) : 'none'})</span>
          </div>
        </div>

        {/* Charts – now using chartData (future years excluded) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
            <BarChartOverview 
              title="Investment Analysis" 
              data={chartData} 
              xAxisKey="year" 
              barKeys={[
                { key: "totalIncome", color: "#E53935", name: "Income" },
                { key: "totalExpense", color: "#808080", name: "Expense" },
                { key: "netProfitAfterTax", color: "#1e3a8a", name: "Profit" },
              ]} 
            />
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-5 border border-gray-100">
            <LineChartOverview 
              title="Yearly Trends" 
              data={chartData} 
              xAxisKey="year" 
              lineKeys={[
                { key: "totalIncome", color: "#E53935", name: "Income" },
                { key: "totalExpense", color: "#808080", name: "Expense" },
                { key: "netProfitAfterTax", color: "#1e3a8a", name: "Profit" },
              ]} 
            />
          </div>
        </div>

        {/* Insight Cards (using chartData) */}
        {insights && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition">
              <div className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-3">📈 Highest Income Year</div>
              <p className="text-3xl font-black text-red-600">{formatCurrency(insights.highestIncome)}</p>
              <p className="text-sm text-gray-500 mt-2">{chartData.find(s => s.totalIncome === insights.highestIncome)?.year}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition">
              <div className="flex items-center gap-2 text-lg font-bold text-gray-800 mb-3">💹 Best Profit Margin</div>
              <p className="text-3xl font-black text-emerald-700">{formatPercent(insights.bestProfitPct)}</p>
              <p className="text-sm text-gray-500 mt-2">{insights.bestProfitYear}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;