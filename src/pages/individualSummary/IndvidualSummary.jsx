import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  ReceiptIndianRupee, 
  Tags,
  FileSpreadsheet, 
  FileDown,
  Info
} from "lucide-react";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import DataTable from "@/components/Table/DataTable";
import AddIndSummary from "@/components/models/AddIndSummary";
import { useData } from "@/context/DataContext";
import API from "@/axios";
import { useNavigate, useLocation } from "react-router-dom"; 
import ReportDownloader from "@/components/Report/ReportDownloader";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import FilterComp from "../../components/filter/FilterComp";
import BarChartOverview from "../../components/dashboard/BarCharOverview";

function IndvidualSummary() {
  // --- HELPERS ---
  const checkBoolean = (value) => {
    if (value === true || value === "true" || value === "Yes" || value === 1) return true;
    return false;
  };

  const getAmount = (val) => {
    if (typeof val === 'number') return val;
    if (!val) return 0;
    return Number(String(val).replace(/,/g, '')) || 0;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  const getFinancialYearFromDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return null;
    const year = date.getFullYear();
    const month = date.getMonth();
    const fyStart = month >= 3 ? year : year - 1;
    return `${fyStart}-${fyStart + 1}`;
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

  // --- COLUMNS FOR UI TABLE ---
  const fySummaryColumns = [
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button size="icon" variant="default" onClick={() => handleEdit(row.original)}>
            <Edit className="w-4 h-4" />
          </Button>
          <Button size="icon" variant="destructive" onClick={() => handleDeleteClick(row.original._id)}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
    { accessorKey: "investId", header: "Investment ID" },
    {
      accessorKey: "yearSummaryId",
      header: "Summary title",
      cell: (info) => info.getValue()?.year || "N/A",
    },
    {
      accessorKey: "investorId",
      header: "Investor",
      cell: (info) => info.getValue()?.name || "N/A",
    },
    {
      accessorKey: "date",
      header: "Investment Date",
      cell: (info) => formatDate(info.getValue()),
    },
    {
        accessorKey: "reinvested",
        header: "Reinvested",
        cell: (info) => checkBoolean(info.getValue()) ? "Yes" : "No",
    },
    {
      accessorKey: "agreementDate",
      header: "Agreement Date",
      cell: (info) => formatDate(info.getValue()),
    },
    {
      accessorKey: "amount",
      header: "Investment Amount (Net Allocated)",
      cell: (info) => formatCurrency(info.getValue()) || "N/A",
    },
    { accessorKey: "lockinYears", header: "Lockin Years" },
    {
      accessorKey: "maturityDate",
      header: "Maturity Date",
      cell: (info) => formatDate(info.getValue()),
    },
    {
      accessorKey: "shareRatio",
      header: "Share Ratio",
      cell: (info) => `${info.getValue()} %`,
    },
    {
      accessorKey: "currentYearReturns",
      header: "Current Year Returns (Net)",
      cell: (info) => formatCurrency(info.getValue()) || "N/A",
    },
    {
      accessorKey: "previousYearDueProfit",
      header: "Previous Year Due Profit",
      cell: (info) => formatCurrency(info.getValue()) || "N/A",
    },
    {
      accessorKey: "consolidatedProfit",
      header: "Consolidated Profit (Net)",
      cell: (info) => formatCurrency(info.getValue()) || "N/A",
    },
    {
      accessorKey: "returnsOnInvestment",
      header: "Returns On Investment",
      cell: (info) => `${info.getValue()} %`,
    },
    {
      accessorKey: "calculatedStatus",
      header: "Status",
      cell: (info) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold
            ${info.getValue() === 'Active' ? 'bg-green-100 text-green-800' : ''}
            ${info.getValue() === 'Matured' ? 'bg-yellow-100 text-yellow-800' : ''}
            ${String(info.getValue() || '').includes('Partially') ? 'bg-blue-100 text-blue-800' : ''}
            ${info.getValue() === 'Settled' ? 'bg-gray-100 text-gray-800' : ''}
        `}>
          {info.getValue()}
        </span>
      ),
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: (info) => String(info.getValue() || '').slice(0, 50) || "-",
    },
  ];

  const downloadColumns = fySummaryColumns
    .filter((col) => col.accessorKey)
    .map((col) => {
      let key = col.accessorKey;
      if (key === "yearSummaryId") key = "yearSummaryId.year";
      if (key === "investorId") key = "investorId.name";
      const dateKeys = ["date", "agreementDate", "maturityDate"];
      return {
        header: col.header || col.id || key,
        key,
        type: dateKeys.includes(col.accessorKey) ? "date" : undefined,
      };
    });

  downloadColumns.push({ header: "Add To Principal", key: "addToPrincipal" });
  downloadColumns.push({ header: "Add To Principal Amount", key: "reinvestedAmount" });

  // --- STATE ---
  const { individualSummaryContext, setIndividualSummaryContext, investorContext, summaryContext } = useData();
  const [allFySummary, setAllFySummary] = useState([]); 
  const [investorOptions, setInvestorOptions] = useState([]);
  const [fOptions, setFOptions] = useState([]);
  const [fyOptions, setFyOptions] = useState([]);
  const [investorStats, setInvestorStats] = useState(null);
  const [view, setView] = useState("card");
  const [globalFilter, setGlobalFilter] = useState("");
  
  const [showModal, setShowModal] = useState(false);
  const [editFySummary, setEditFySummary] = useState(null);
  const [prefillIndSummary, setPrefillIndSummary] = useState(null);

  const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });
  
  const navigate = useNavigate();
  const location = useLocation();

  const [filterValues, setFilterValues] = useState({ 
    startFy: "", 
    endFy: "", 
    investor: [],
    status: ""
  });

  // ============================================================================
  // CORRECT CALCULATION ENGINE (max principal, not sum)
  // ============================================================================
  const calculateNetAmounts = (investments) => {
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
      
      // ✅ MAXIMUM non‑reinvested amount (not sum)
      if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
        investmentMap[investId].initialInvestment = currentAmount;
      }

      // Reinvestments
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

      // Profits
      investmentMap[investId].totalProfit += getAmount(inv.consolidatedProfit);

      // Payments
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

      // Update maturity date (latest)
      if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
        investmentMap[investId].maturityDate = inv.maturityDate;
      }
      // Keep earliest investment date for export
      if (inv.date && (!investmentMap[investId].investmentDate || new Date(inv.date) < new Date(investmentMap[investId].investmentDate))) {
        investmentMap[investId].investmentDate = inv.date;
      }
      if (inv.maturityDate && (!investmentMap[investId].maturityDateForExport || new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDateForExport))) {
        investmentMap[investId].maturityDateForExport = inv.maturityDate;
      }
    });

    const resultRows = [];
    let serialNumber = 1;
    let totalGrossInv = 0;
    let totalGrossRet = 0;
    let totalPaidInv = 0;
    let totalPaidRet = 0;
    let totalNetInv = 0;
    let totalNetRet = 0;

    Object.keys(investmentMap).forEach(id => {
      const item = investmentMap[id];
      const totalInvestment = item.initialInvestment + item.reinvestedToPrincipal;
      const netInvestment = Math.max(0, totalInvestment - item.paidInv);
      const netReturns = Math.max(0, item.totalProfit - item.paidRetActual);
      const totalPaidOut = item.paidInv + item.paidRetVisible;
      const calcStatus = determineStatus(netInvestment, netReturns, totalPaidOut, item.maturityDate, false);

      resultRows.push({
        sNo: serialNumber++,
        investId: id,
        investorName: investments.find(i => i.investId === id)?.investorId?.name || "N/A",
        investmentDate: item.investmentDate ? formatDate(item.investmentDate) : "N/A",
        maturityDate: item.maturityDateForExport ? formatDate(item.maturityDateForExport) : "N/A",
        netInvestment: calcStatus === "Settled" ? 0 : netInvestment,
        netReturns: calcStatus === "Settled" ? 0 : netReturns,
        paidAmount: totalPaidOut,
        realInvestmentBeforePaid: totalInvestment,
        realReturnsBeforePaid: item.totalProfit,
        status: calcStatus
      });

      totalGrossInv += totalInvestment;
      totalGrossRet += item.totalProfit;
      totalPaidInv += item.paidInv;
      totalPaidRet += item.paidRetVisible;
      totalNetInv += netInvestment;
      totalNetRet += netReturns;
    });

    return {
      grossInvestment: totalGrossInv,
      grossReturns: totalGrossRet,
      paidInvestment: totalPaidInv,
      paidReturns: totalPaidRet,
      totalPaid: totalPaidInv + totalPaidRet,
      netInvestment: totalNetInv,
      netReturns: totalNetRet,
      netTotal: totalNetInv + totalNetRet,
      perInvestmentRows: resultRows,
    };
  };

  // ============================================================================
  // REACTIVE DATA (filters applied)
  // ============================================================================
  const filteredData = useMemo(() => {
    if (!allFySummary.length) return [];

    let filtered = [...allFySummary];

    // Year filter
    if (filterValues.startFy && filterValues.endFy) {
      filtered = filtered.filter((item) => {
        const originalYear = item?.yearSummaryId?.year;
        let itemFy;
        if (originalYear === "2020-2021" || originalYear === "2021-2022") {
          itemFy = originalYear;
        } else {
          itemFy = getFinancialYearFromDate(item.date);
          if (!itemFy) itemFy = originalYear;
        }
        if (!itemFy) return false;
        return itemFy >= filterValues.startFy && itemFy <= filterValues.endFy;
      });
    }

    // Investor filter
    if (filterValues.investor && filterValues.investor.length > 0) {
      filtered = filtered.filter(p => filterValues.investor.includes(p?.investorId?.name));
    }

    return filtered;
  }, [allFySummary, filterValues]);

  // Compute totals from filtered data (investment-level aggregation)
  const computedStats = useMemo(() => {
    if (!filteredData.length) {
      return {
        grossInvestment: 0,
        grossReturns: 0,
        paidInvestment: 0,
        paidReturns: 0,
        totalPaid: 0,
        netInvestment: 0,
        netReturns: 0,
        netTotal: 0,
        perInvestmentRows: [],
      };
    }
    return calculateNetAmounts(filteredData);
  }, [filteredData]);

  // Update stats state (gross, paid, net returns, etc.)
  useEffect(() => {
    setInvestorStats({
      grossInvestment: computedStats.grossInvestment,
      grossReturns: computedStats.grossReturns,
      grossTotal: computedStats.grossInvestment + computedStats.grossReturns,
      paidInvestment: computedStats.paidInvestment,
      paidReturns: computedStats.paidReturns,
      totalPaid: computedStats.totalPaid,
      netInvestment: computedStats.netInvestment,
      netReturns: computedStats.netReturns,
      netTotal: computedStats.netTotal,
    });
  }, [computedStats]);

  // ============================================================================
  // ALL RAW DATA (for reports, ignoring filters)
  // ============================================================================
  const allRawData = useMemo(() => allFySummary, [allFySummary]);

  // ============================================================================
  // NEW: Sum of per‑year gross investment (matches Dashboard's total)
  // ============================================================================
  const perYearGrossInvestmentTotal = useMemo(() => {
    if (!allFySummary.length) return 0;
    
    const years = [...new Set((summaryContext || []).map(s => s.year).filter(Boolean))];
    let total = 0;
    
    years.forEach(year => {
      let yearFiltered = [...allFySummary];
      
      // Apply FY range filter (same as filteredData logic)
      if (filterValues.startFy && filterValues.endFy) {
        yearFiltered = yearFiltered.filter(item => {
          const originalYear = item?.yearSummaryId?.year;
          let itemFy;
          if (originalYear === "2020-2021" || originalYear === "2021-2022") {
            itemFy = originalYear;
          } else {
            itemFy = getFinancialYearFromDate(item.date);
            if (!itemFy) itemFy = originalYear;
          }
          if (!itemFy) return false;
          return itemFy >= filterValues.startFy && itemFy <= filterValues.endFy;
        });
      }
      
      // Filter by exact year
      yearFiltered = yearFiltered.filter(item => {
        const originalYear = item?.yearSummaryId?.year;
        let itemFy;
        if (originalYear === "2020-2021" || originalYear === "2021-2022") {
          itemFy = originalYear;
        } else {
          itemFy = getFinancialYearFromDate(item.date);
          if (!itemFy) itemFy = originalYear;
        }
        return itemFy === year;
      });
      
      // Apply investor filter
      if (filterValues.investor && filterValues.investor.length > 0) {
        yearFiltered = yearFiltered.filter(p => filterValues.investor.includes(p?.investorId?.name));
      }
      
      const yearStats = calculateNetAmounts(yearFiltered);
      total += yearStats.grossInvestment;
    });
    
    return total;
  }, [allFySummary, filterValues, summaryContext]);

  // ============================================================================
  // NEW: Sum of per‑year net investment (matches Dashboard's total column)
  // ============================================================================
  const perYearNetInvestmentTotal = useMemo(() => {
    if (!allFySummary.length) return 0;
    
    const years = [...new Set((summaryContext || []).map(s => s.year).filter(Boolean))];
    let total = 0;
    
    years.forEach(year => {
      let yearFiltered = [...allFySummary];
      
      if (filterValues.startFy && filterValues.endFy) {
        yearFiltered = yearFiltered.filter(item => {
          const originalYear = item?.yearSummaryId?.year;
          let itemFy;
          if (originalYear === "2020-2021" || originalYear === "2021-2022") {
            itemFy = originalYear;
          } else {
            itemFy = getFinancialYearFromDate(item.date);
            if (!itemFy) itemFy = originalYear;
          }
          if (!itemFy) return false;
          return itemFy >= filterValues.startFy && itemFy <= filterValues.endFy;
        });
      }
      
      
      yearFiltered = yearFiltered.filter(item => {
        const originalYear = item?.yearSummaryId?.year;
        let itemFy;
        if (originalYear === "2020-2021" || originalYear === "2021-2022") {
          itemFy = originalYear;
        } else {
          itemFy = getFinancialYearFromDate(item.date);
          if (!itemFy) itemFy = originalYear;
        }
        return itemFy === year;
      });
      
      if (filterValues.investor && filterValues.investor.length > 0) {
        yearFiltered = yearFiltered.filter(p => filterValues.investor.includes(p?.investorId?.name));
      }
      
      const yearStats = calculateNetAmounts(yearFiltered);
      total += yearStats.netInvestment;
    });
    
    return total;
  }, [allFySummary, filterValues, summaryContext]);

  // ============================================================================
  // Data for "Download Totals By Investment" – includes financial year & subtotals, using ALL data
  // ============================================================================
 const enhancedTotalsData = useMemo(() => {
  // Step 1: Start with all raw data, then apply same filters as filteredData
  let filteredInvestments = [...allRawData];

  // Apply FY range filter (exact same logic as in filteredData)
  if (filterValues.startFy && filterValues.endFy) {
    filteredInvestments = filteredInvestments.filter((item) => {
      const originalYear = item?.yearSummaryId?.year;
      let itemFy;
      if (originalYear === "2020-2021" || originalYear === "2021-2022") {
        itemFy = originalYear;
      } else {
        itemFy = getFinancialYearFromDate(item.date);
        if (!itemFy) itemFy = originalYear;
      }
      if (!itemFy) return false;
      return itemFy >= filterValues.startFy && itemFy <= filterValues.endFy;
    });
  }

  // Apply investor filter
  if (filterValues.investor && filterValues.investor.length > 0) {
    filteredInvestments = filteredInvestments.filter(p =>
      filterValues.investor.includes(p?.investorId?.name)
    );
  }

  if (!filteredInvestments.length) return [];

  // Get distinct financial years from filtered data (not from all summaryContext)
  const yearsPresent = [...new Set(
    filteredInvestments.map(inv => {
      let fy = inv?.yearSummaryId?.year;
      if (!fy && inv?.date) fy = getFinancialYearFromDate(inv.date);
      return fy;
    }).filter(Boolean)
  )].sort((a, b) => parseInt(a.split('-')[0]) - parseInt(b.split('-')[0]));

  const result = [];
  let grandTotalNetInv = 0;

  for (const fy of yearsPresent) {
    const yearRecords = filteredInvestments.filter(inv => {
      let invFy = inv?.yearSummaryId?.year;
      if (!invFy && inv?.date) invFy = getFinancialYearFromDate(inv.date);
      return invFy === fy;
    });
    if (yearRecords.length === 0) continue;

    const yearStats = calculateNetAmounts(yearRecords);
    const yearRows = yearStats.perInvestmentRows.map(row => ({
      ...row,
      financialYear: fy,
    }));
    result.push(...yearRows);

    // Subtotal row
    result.push({
      sNo: '',
      investId: `SUBTOTAL - ${fy}`,
      investorName: '',
      investmentDate: '',
      maturityDate: '',
      netInvestment: yearStats.netInvestment,
      netReturns: yearStats.netReturns,
      paidAmount: 0,
      realInvestmentBeforePaid: 0,
      realReturnsBeforePaid: 0,
      status: '',
      financialYear: fy,
    });
    grandTotalNetInv += yearStats.netInvestment;
  }

  // Grand total row
  result.push({
    sNo: '',
    investId: 'TOTAL (PER-YEAR SUM)',
    investorName: '',
    investmentDate: '',
    maturityDate: '',
    netInvestment: grandTotalNetInv,
    netReturns: 0,
    paidAmount: 0,
    realInvestmentBeforePaid: 0,
    realReturnsBeforePaid: 0,
    status: '',
    financialYear: '',
  });

  return result;
}, [allRawData, filterValues]); // ← filterValues dependency is critical

  // Columns for the above report
  const enhancedTotalsDownloadColumns = [
    { header: "S.No", key: "sNo" },
    { header: "Investor ID", key: "investId" },
    { header: "Investor Name", key: "investorName" },
    { header: "Financial Year", key: "financialYear" },
    { header: "Investment Date", key: "investmentDate" },
    { header: "Maturity Date", key: "maturityDate" },
    { header: "Net Investment (Remaining)", key: "netInvestment" },
    { header: "Net Returns (Remaining)", key: "netReturns" },
    { header: "Paid Amount (Total)", key: "paidAmount" },
    { header: "Real Investment Before Paid", key: "realInvestmentBeforePaid" },
    { header: "Real Returns Before Paid", key: "realReturnsBeforePaid" },
    { header: "Status", key: "status" }
  ];

  // ============================================================================
  // Data for "Download Full Report" – uses ALL raw data (no filtering, no allocation)
  // ============================================================================
  const downloadData = useMemo(() => {
    if (!allRawData.length) return [];
    
    return allRawData.map((item, idx) => ({
      investId: item.investId || '',
      yearSummaryId: item.yearSummaryId || { year: '' },
      investorId: item.investorId || { name: '' },
      date: item.date || '',
      amount: getAmount(item.amount),
      reinvested: item.reinvested ? 'Yes' : 'No',
      addToPrincipal: item.addToPrincipal ? 'Yes' : 'No',
      reinvestedAmount: getAmount(item.reinvestedAmount),
      agreementDate: item.agreementDate || '',
      lockinYears: item.lockinYears || '',
      maturityDate: item.maturityDate || '',
      shareRatio: item.shareRatio || '',
      currentYearReturns: getAmount(item.currentYearReturns),
      previousYearDueProfit: getAmount(item.previousYearDueProfit),
      consolidatedProfit: getAmount(item.consolidatedProfit),
      returnsOnInvestment: item.returnsOnInvestment || '',
      // Compute a simple status for the report (you can refine as needed)
      calculatedStatus: determineStatus(
        getAmount(item.amount),
        getAmount(item.consolidatedProfit),
        0,
        item.maturityDate,
        item.status
      ),
      description: item.description || '',
    }));
  }, [allRawData]);

  // For table/card views – allocate net values proportionally (kept as is)
  const activeData = useMemo(() => {
    if (!filteredData.length) return [];

    const idNetMap = new Map();
    computedStats.perInvestmentRows.forEach(row => {
      idNetMap.set(row.investId, {
        netInv: row.netInvestment,
        netRet: row.netReturns,
        status: row.status
      });
    });

    const idMap = new Map();
    filteredData.forEach(item => {
      const id = item.investId;
      if (!idMap.has(id)) {
        idMap.set(id, { records: [], totalAmount: 0, totalConsProfit: 0 });
      }
      const entry = idMap.get(id);
      entry.records.push(item);
      entry.totalAmount += getAmount(item.amount);
      entry.totalConsProfit += getAmount(item.consolidatedProfit);
    });

    const allocated = [];
    for (const [id, data] of idMap.entries()) {
      const netInfo = idNetMap.get(id) || { netInv: 0, netRet: 0, status: "Active" };
      const { netInv, netRet } = netInfo;
      const { records, totalAmount, totalConsProfit } = data;

      records.forEach(rec => {
        let allocatedNetInv = 0;
        let allocatedNetRet = 0;

        if (totalAmount > 0) {
          allocatedNetInv = (getAmount(rec.amount) / totalAmount) * netInv;
        }
        if (totalConsProfit > 0) {
          allocatedNetRet = (getAmount(rec.consolidatedProfit) / totalConsProfit) * netRet;
        }

        const shouldDeduct = rec.deductFromTotal !== false;
        const paidRetRow = (checkBoolean(rec.status) && shouldDeduct) ? getAmount(rec.paidReturnsAmount) : 0;
        const netCurrRet = Math.max(0, getAmount(rec.currentYearReturns) - paidRetRow);

        const rowStatus = determineStatus(allocatedNetInv, allocatedNetRet, 0, rec.maturityDate, rec.status);

        allocated.push({
          ...rec,
          amount: allocatedNetInv,
          consolidatedProfit: allocatedNetRet,
          currentYearReturns: netCurrRet,
          calculatedStatus: rowStatus,
        });
      });
    }

    if (filterValues.status) {
      return allocated.filter(item => item.calculatedStatus === filterValues.status);
    }
    return allocated;
  }, [filteredData, computedStats.perInvestmentRows, filterValues.status]);

  // --- FILTER & HANDLER FUNCTIONS (unchanged) ---
  const handleToggle = (newView) => setView(newView);
  const applyFilters = (filters) => setFilterValues(filters);
  const handleYearRangeChange = (type, value) => {
    const newFilters = { ...filterValues, [type]: value };
    if (type === "startFy" && !newFilters.endFy) newFilters.endFy = value;
    if (type === "endFy" && !newFilters.startFy) newFilters.startFy = value;
    applyFilters(newFilters);
  };
  const onApplyFilterComp = (filtersFromComp) => {
    applyFilters({ ...filterValues, investor: filtersFromComp?.investor || [] });
  };

  useEffect(() => {
    const allData = individualSummaryContext || [];
    setAllFySummary(allData);
    const isRedirect = location.state?.openEditForId;
    if (isRedirect) {
      applyFilters({ startFy: "", endFy: "", investor: [], status: "" });
    }
    fetchOptions();
  }, [individualSummaryContext, location.state]);

  useEffect(() => {
    if (location.state?.openEditForId && allFySummary.length > 0) {
      const targetId = location.state.openEditForId;
      const recordToEdit = allFySummary.find(item => item._id === targetId);
      if (recordToEdit) {
        setFilterValues({ startFy: "", endFy: "", investor: [], status: "" });
        handleEdit(recordToEdit);
        setGlobalFilter(recordToEdit.investId);
        const timer = setTimeout(() => navigate(location.pathname, { replace: true, state: {} }), 500);
        return () => clearTimeout(timer);
      }
    }
  }, [location.state, allFySummary, navigate]);

  useEffect(() => {
    if (location.state?.reinvestData && allFySummary.length > 0) {
      const oldRecord = location.state.reinvestData;
      const investIdStr = String(oldRecord?.displayId || oldRecord?.investId || "");
      const baseId = investIdStr.split('.')[0];
      const relatedRecords = allFySummary.filter(item => String(item.investId || "").startsWith(baseId));
      let maxVersion = 0;
      relatedRecords.forEach(rec => {
        const parts = String(rec.investId || "").split('.');
        if (parts.length > 1) {
          const ver = parseInt(parts[1], 10);
          if (!isNaN(ver) && ver > maxVersion) maxVersion = ver;
        }
      });
      const newInvestId = `${baseId}.${maxVersion + 1}`;
      const fullOriginalDbRecord = allFySummary.find(item => item.investId === oldRecord.displayId || item._id === oldRecord.uniqueKey);
      if (fullOriginalDbRecord) {
        setPrefillIndSummary({
          ...fullOriginalDbRecord,
          investId: newInvestId,
          reinvested: true,
          status: false,
          paidInvestmentAmount: "",
          paidReturnsAmount: "",
          paidInvestmentDate: null,
          paidReturnsDate: null,
          transactionId: "",
          date: new Date()
        });
        setShowModal(true);
      }
      const timer = setTimeout(() => navigate(location.pathname, { replace: true, state: {} }), 500);
      return () => clearTimeout(timer);
    }
  }, [location.state, allFySummary, navigate]);

  const fetchOptions = () => {
    setInvestorOptions((investorContext || []).map((inv) => ({ value: inv?._id, label: inv?.name })));
    setFOptions((summaryContext || []).map((s) => ({ value: s?._id, label: s?.year })));
    const fyLabels = (summaryContext || [])
      .map((s) => s?.year).filter(Boolean)
      .sort((a, b) => (parseInt(String(b).split("-")[0]) || 0) - (parseInt(String(a).split("-")[0]) || 0));
    setFyOptions(fyLabels);
  };

  const handleAddFySummary = async (summaryData) => {
    try {
      const investor = investorOptions.find((m) => m.value === summaryData?.investorId);
      const fYear = fOptions.find((f) => f.value === summaryData?.yearSummaryId);
      const newSummary = {
        ...summaryData,
        investorId: { _id: summaryData?.investorId, name: investor?.label || "" },
        yearSummaryId: { _id: summaryData?.yearSummaryId, year: fYear?.label || "" },
      };
      const newAllData = [...allFySummary, newSummary];
      setAllFySummary(newAllData);
      setIndividualSummaryContext(newAllData);
      setShowModal(false);
      setInfoDialog({ open: true, type: "success", message: "New investment summary added successfully!" });
    } catch (error) {
      console.error("Error adding summary:", error);
    }
  };

  const handleEditFySummary = async (updated) => {
    const investor = investorOptions.find((m) => m.value === updated?.investorId);
    const fYear = fOptions.find((f) => f.value === updated?.yearSummaryId);
    const updatedSummary = {
      ...updated,
      investorId: { _id: updated?.investorId, name: investor?.label || "" },
      yearSummaryId: { _id: updated?.yearSummaryId, year: fYear?.label || "" },
    };
    const newAllData = allFySummary.map((s) => (s._id === updated._id ? updatedSummary : s));
    setAllFySummary(newAllData);
    setIndividualSummaryContext(newAllData);
    setEditFySummary(null);
    setShowModal(false);
    setInfoDialog({ open: true, type: "success", message: "Investment summary updated successfully!" });
  };

  const handleEdit = (summary) => {
    const originalRecord = allFySummary.find(item => item._id === summary._id);
    setEditFySummary(originalRecord || summary);
    setShowModal(true);
  };

  const handleDeleteClick = (id) => setConfirmDialog({ open: true, projectId: id });

  const handleDelete = async () => {
    const id = confirmDialog.projectId;
    setConfirmDialog({ open: false, projectId: null });
    try {
      await API.delete(`/individualSummary/${id}`);
      const newAllData = allFySummary.filter((s) => s._id !== id);
      setAllFySummary(newAllData);
      setIndividualSummaryContext(newAllData);
      setInfoDialog({ open: true, type: "success", message: "Summary deleted successfully." });
    } catch (err) {
      setInfoDialog({ open: true, type: "error", message: "Failed to delete summary." });
    }
  };

  const chartsByYear = useMemo(() => {
    let yearsToRender = Array.from(new Set(activeData.map((s) => s?.yearSummaryId?.year).filter(Boolean)));
    yearsToRender.sort((a, b) => (parseInt(String(a).split("-")[0]) || 0) - (parseInt(String(b).split("-")[0]) || 0));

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

  const displayedCards = useMemo(() => {
    const search = String(globalFilter || "").toLowerCase();
    if (!search) return activeData;
    return activeData.filter((summary) => {
      const year = String(summary.yearSummaryId?.year || "");
      const investId = String(summary.investId || "");
      const investorName = String(summary.investorId?.name || "");
      const customId = String(summary.customId || "");
      return (
        year.toLowerCase().includes(search) ||
        investId.toLowerCase().includes(search) ||
        investorName.toLowerCase().includes(search) ||
        customId.toLowerCase().includes(search)
      );
    });
  }, [activeData, globalFilter]);

  // --- RENDER ---
  return (
    <>
      <div className="sticky top-12 z-50 flex justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full pe-6 ps-4 py-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center ">
            <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
            <Input
              type="text"
              placeholder="Search Investments..."
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="pl-10 bg-accent w-full"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 ">
          <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
        </div>

        <div className="flex items-center gap-2">
          <Button mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)} >
            <Plus className="w-4 h-4 mr-2" />
            New Individual Summary
          </Button>

          <select
              className="bg-accent rounded-md px-2 py-1 border text-sm focus:outline-none cursor-pointer text-muted-foreground font-medium"
              value={filterValues.status}
              onChange={(e) => setFilterValues({...filterValues, status: e.target.value})}
            >
              <option value="">Status: All</option>
              <option value="Active">Active</option>
              <option value="Partially Paid Active">Partially Paid Active</option>
              <option value="Partially Paid Matured">Partially Paid Matured</option>
              <option value="Matured">Matured</option>
              <option value="Settled">Settled / Closed</option>
          </select>

          <div className="flex items-center gap-2 bg-accent rounded-md px-2 py-1 border">
            <span className="text-xs font-medium text-muted-foreground">FY Range:</span>
            <select
              className="bg-transparent text-sm focus:outline-none cursor-pointer"
              value={filterValues.startFy}
              onChange={(e) => handleYearRangeChange("startFy", e.target.value)}
            >
              <option value="">Start Year</option>
              {[...fyOptions].reverse().map((fy) => (
                <option key={`start-${fy}`} value={fy}>{fy}</option>
              ))}
            </select>
            <span className="text-muted-foreground">-</span>
            <select
              className="bg-transparent text-sm focus:outline-none cursor-pointer"
              value={filterValues.endFy}
              onChange={(e) => handleYearRangeChange("endFy", e.target.value)}
            >
              <option value="">End Year</option>
              {[...fyOptions].reverse().map((fy) => (
                <option key={`end-${fy}`} value={fy}>{fy}</option>
              ))}
            </select>
            {(filterValues.startFy || filterValues.endFy) && (
              <Button variant="ghost" size="icon" className="h-4 w-4 ml-1" onClick={() => applyFilters({ ...filterValues, startFy: "", endFy: "" })}>
                <Trash2 className="w-3 h-3" />
              </Button>
            )}
          </div>
          <FilterComp
            fields={[
              { name: "investor", label: "Investor", type: "multiselect", options: investorOptions.map((m) => m.label) },
            ]}
            onApplyFilters={onApplyFilterComp}
            initialValues={filterValues}
          />
        </div>
      </div>

      <div className="space-y-6 px-6 w-full ">
        <div className="mt-16 space-y-6">
          <AddIndSummary
            isOpen={showModal}
            onClose={() => {
              setShowModal(false);
              setEditFySummary(null);
              setPrefillIndSummary(null);
            }}
            onSubmit={handleAddFySummary}
            onEdit={handleEditFySummary}
            editIndSummary={editFySummary}
            prefillIndSummary={prefillIndSummary}
          />

          {investorStats && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatsCard
                  title="Gross Investment (Original)"
                  value={formatCurrency(perYearGrossInvestmentTotal)}   // ← changed to match Dashboard
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Sum of per‑year gross investment (matches Dashboard total). Total principal ever invested (including reinvested amounts added to principal)."
                />
                <StatsCard
                  title="Gross Returns (Original)"
                  value={formatCurrency(investorStats.grossReturns)}
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Sum of all consolidated profits (including reinvested years)"
                />
                <StatsCard
                  title="Gross Portfolio Value"
                  value={formatCurrency(investorStats.grossTotal)}
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Total principal + total returns"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatsCard
                  title="Paid Investment (Deducted)"
                  value={formatCurrency(investorStats.paidInvestment)}
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Principal amount deducted from totals"
                />
                <StatsCard
                  title="Paid Returns (Deducted)"
                  value={formatCurrency(investorStats.paidReturns)}
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Returns amount deducted from totals"
                />
                <StatsCard
                  title="Total Paid Amount"
                  value={formatCurrency(investorStats.totalPaid)}
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Total deducted (principal + returns)"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatsCard
                  title="Net Investment (Remaining)"
                  value={formatCurrency(perYearNetInvestmentTotal)}
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Sum of per‑year net investment (matches Dashboard)"
                />
                <StatsCard
                  title="Net Returns (Remaining)"
                  value={formatCurrency(investorStats.netReturns)}
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Returns still due after payments (investment‑level)"
                />
                <StatsCard
                  title="Net Balance Due"
                  value={formatCurrency(investorStats.netTotal)}
                  icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  description="Remaining investment + remaining returns (investment‑level)"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800 flex items-start gap-2">
                <Info className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <strong>Understanding the numbers:</strong> “Gross Investment” includes all principal contributions (original + reinvested amounts added to principal). “Gross Returns” includes all profits. “Paid” shows what has been deducted where the “Deduct from Total” flag is ON. The “Net Investment (Remaining)” card now shows the sum of per‑year net investment – identical to the Dashboard’s total. The other “Net” cards remain investment‑level.
                </div>
              </div>
            </>
          )}

          <div className="flex items-center gap-3">
            <ReportDownloader
              data={downloadData}
              title={`Investment Report (All Records)`}
              columns={downloadColumns} 
              buttonText="Download Full Report"
              icon={<FileSpreadsheet size={18} />} 
              className="bg-black text-white hover:bg-zinc-800 transition-colors"
            />
            <ReportDownloader
              data={enhancedTotalsData}
              title={`Investment Summary - Totals Per ID (All Years)`}
              columns={enhancedTotalsDownloadColumns}
              buttonText="Download Totals By Investment" 
              icon={<FileDown size={18} />} 
              className="bg-black text-white hover:bg-zinc-800 transition-colors"
            />
          </div>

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

          {view === "table" && (
            <div>
              <DataTable
                data={activeData}
                columns={fySummaryColumns}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                onRowClick={() => {}}
              />
            </div>
          )}

          {view === "card" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedCards.map((summary) => (
                <Card key={summary._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
                          {summary?.investorId?.name}
                        </CardTitle>
                        <span className={`px-2 py-0.5 mt-2 inline-block rounded-full text-xs font-semibold
                            ${summary.calculatedStatus === 'Active' ? 'bg-green-100 text-green-800' : ''}
                            ${summary.calculatedStatus === 'Matured' ? 'bg-yellow-100 text-yellow-800' : ''}
                            ${String(summary.calculatedStatus || '').includes('Partially') ? 'bg-blue-100 text-blue-800' : ''}
                            ${summary.calculatedStatus === 'Settled' ? 'bg-gray-100 text-gray-800' : ''}
                        `}>
                          {summary.calculatedStatus}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(summary)} title="Edit summary">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(summary._id)} className="text-destructive hover:text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {summary.description}
                    </p>

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Financial Year:</span>
                        <span className="font-medium text-foreground"> {summary?.yearSummaryId?.year}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Investment Id:</span>
                        <span className="font-medium text-foreground"> {summary?.investId}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Date of Investment:</span>
                        <span className="font-medium text-foreground"> {formatDate(summary?.date)}</span>
                      </div>

                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Investment Amount (Net):</span>
                        <span className="font-medium text-foreground"> {formatCurrency(summary?.amount)} </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Date of Agreement:</span>
                        <span className="font-medium text-foreground"> {formatDate(summary?.agreementDate)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Lockin Years:</span>
                        <span className="font-medium text-foreground"> {summary?.lockinYears}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Maturity Date:</span>
                        <span className="font-medium text-foreground"> {formatDate(summary?.maturityDate)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Share Ratio:</span>
                        <span className="font-medium text-foreground"> {summary.shareRatio} % </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Current Year Returns (Net):</span>
                        <span className="font-medium text-foreground"> {formatCurrency(summary.currentYearReturns)} </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Previous Year Due Profit:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(summary.previousYearDueProfit)} </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Consolidated Profit (Net):</span>
                        <span className="font-medium text-foreground"> {formatCurrency(summary.consolidatedProfit)} </span>
                      </div>
                      <div className="flex items-center gap-2 text-blue-600 font-semibold">
                        <Plus className="w-4 h-4" />
                        <span>Added to Principal:</span>
                        <span>{formatCurrency(summary.reinvestedAmount)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Returns on Investment:</span>
                        <span className="font-medium text-foreground"> {summary.returnsOnInvestment} % </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <AlertDialog open={confirmDialog.open} onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. Do you really want to delete this summary?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>Yes, Delete</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Dialog open={infoDialog.open} onOpenChange={(open) => setInfoDialog({ ...infoDialog, open: false })}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{infoDialog.type === "error" ? "Error" : "Success"}</DialogTitle>
              <DialogDescription>{infoDialog.message}</DialogDescription>
            </DialogHeader>
            <Button onClick={() => setInfoDialog({ ...infoDialog, open: false })}>OK</Button>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}

export default IndvidualSummary;