// import { useEffect, useMemo, useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { StatsCard } from "@/components/dashboard/StatsCard";
// import { 
//   Plus, 
//   Search, 
//   Edit, 
//   Trash2, 
//   ReceiptIndianRupee, 
//   Tags,
//   FileSpreadsheet, 
//   FileDown,
//   Info,
//   Loader2,
//   ArrowRight // <-- Added Icon
// } from "lucide-react";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import DataTable from "@/components/Table/DataTable";
// import AddIndSummary from "@/components/models/AddIndSummary";
// import { useData } from "@/context/DataContext";
// import API from "@/axios";
// import { useNavigate } from "react-router-dom"; // <-- Added import
// import ReportDownloader from "@/components/Report/ReportDownloader";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from "@/components/ui/dialog";
// import FilterComp from "../../components/filter/FilterComp";
// import BarChartOverview from "../../components/dashboard/BarCharOverview";

// function FullYearSummary() {
//   const navigate = useNavigate(); // <-- Initialized hook

//   // ---------- HELPERS ----------
//   const checkBoolean = (value) => {
//     if (value === true || value === "true" || value === "Yes" || value === 1) return true;
//     return false;
//   };

//   const getAmount = (val) => {
//     if (typeof val === 'number') return val;
//     if (!val) return 0;
//     return Number(String(val).replace(/,/g, '')) || 0;
//   };

//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0,
//     }).format(amount);
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return "N/A";
//     return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//   };

//   const determineStatus = (netInvestment, netReturns, totalPaid, maturityDateStr, manualStatus) => {
//     const balanceRemaining = netInvestment + netReturns;
//     let isMatured = false;
//     if (maturityDateStr) {
//       const matDate = new Date(maturityDateStr);
//       if (!isNaN(matDate.getTime())) {
//         const today = new Date();
//         today.setHours(0,0,0,0);
//         matDate.setHours(0,0,0,0);
//         if (matDate <= today) isMatured = true;
//       }
//     }
//     if (balanceRemaining > 0 && totalPaid > 0) {
//       return isMatured ? "Partially Paid Matured" : "Partially Paid Active";
//     }
//     if (balanceRemaining <= 0 && totalPaid > 0) return "Settled";
//     if (checkBoolean(manualStatus) && balanceRemaining <= 0) return "Settled";
//     return isMatured ? "Matured" : "Active";
//   };

//   // ---------- TABLE COLUMNS ----------
//   const fySummaryColumns = [
//     {
//       id: "actions",
//       header: "Actions",
//       cell: ({ row }) => (
//         <div className="flex gap-2">
//           <Button size="icon" variant="default" onClick={() => handleEdit(row.original)}>
//             <Edit className="w-4 h-4" />
//           </Button>
//           <Button size="icon" variant="destructive" onClick={() => handleDeleteClick(row.original._id)}>
//             <Trash2 className="w-4 h-4" />
//           </Button>
//         </div>
//       ),
//     },
//     { accessorKey: "investId", header: "Investment ID" },
//     { accessorKey: "yearSummaryId", header: "Financial Year", cell: (info) => info.getValue()?.year || "N/A" },
//     { accessorKey: "investorId", header: "Investor", cell: (info) => info.getValue()?.name || "N/A" },
//     { accessorKey: "date", header: "Investment Date", cell: (info) => formatDate(info.getValue()) },
//     { accessorKey: "reinvested", header: "Reinvested", cell: (info) => checkBoolean(info.getValue()) ? "Yes" : "No" },
//     { accessorKey: "agreementDate", header: "Agreement Date", cell: (info) => formatDate(info.getValue()) },
//     { accessorKey: "amount", header: "Investment Amount (Net Allocated)", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "lockinYears", header: "Lockin Years" },
//     { accessorKey: "maturityDate", header: "Maturity Date", cell: (info) => formatDate(info.getValue()) },
//     { accessorKey: "shareRatio", header: "Share Ratio", cell: (info) => `${info.getValue()} %` },
//     { accessorKey: "currentYearReturns", header: "Current Year Returns (Net)", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "previousYearDueProfit", header: "Previous Year Due Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "consolidatedProfit", header: "Consolidated Profit (Net)", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "returnsOnInvestment", header: "Returns On Investment", cell: (info) => `${info.getValue()} %` },
//     {
//       accessorKey: "calculatedStatus",
//       header: "Status",
//       cell: (info) => (
//         <span className={`px-2 py-1 rounded-full text-xs font-semibold
//           ${info.getValue() === 'Active' ? 'bg-green-100 text-green-800' : ''}
//           ${info.getValue() === 'Matured' ? 'bg-yellow-100 text-yellow-800' : ''}
//           ${String(info.getValue() || '').includes('Partially') ? 'bg-blue-100 text-blue-800' : ''}
//           ${info.getValue() === 'Settled' ? 'bg-gray-100 text-gray-800' : ''}
//         `}>{info.getValue()}</span>
//       ),
//     },
//     { accessorKey: "description", header: "Description", cell: (info) => String(info.getValue() || '').slice(0, 50) || "-" },
//   ];

//   const downloadColumns = fySummaryColumns
//     .filter((col) => col.accessorKey)
//     .map((col) => {
//       let key = col.accessorKey;
//       if (key === "yearSummaryId") key = "yearSummaryId.year";
//       if (key === "investorId") key = "investorId.name";
//       const dateKeys = ["date", "agreementDate", "maturityDate"];
//       return { header: col.header || col.id || key, key, type: dateKeys.includes(col.accessorKey) ? "date" : undefined };
//     });
//   downloadColumns.push({ header: "Add To Principal", key: "addToPrincipal" });
//   downloadColumns.push({ header: "Add To Principal Amount", key: "reinvestedAmount" });

//   // ---------- STATE ----------
//   const { individualSummaryContext, setIndividualSummaryContext, investorContext, summaryContext } = useData();
//   const [allFySummary, setAllFySummary] = useState([]);
//   const [investorOptions, setInvestorOptions] = useState([]);
//   const [fOptions, setFOptions] = useState([]);
//   const [investorStats, setInvestorStats] = useState(null);
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");

//   const [showModal, setShowModal] = useState(false);
//   const [editFySummary, setEditFySummary] = useState(null);
//   const [prefillIndSummary, setPrefillIndSummary] = useState(null);

//   const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
//   const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });

//   const [filterValues, setFilterValues] = useState({ investor: [], status: "" });

//   // PURE BACKEND DATA SOURCE FOR CARDS & EXCEL EXPORT
//   const [allYearlySummaries, setAllYearlySummaries] = useState([]);
//   const [isLoadingSummaries, setIsLoadingSummaries] = useState(false);
//   const [isSyncing, setIsSyncing] = useState(false);

//   // ---------- FETCH DATA ----------
//   useEffect(() => {
//     const allData = individualSummaryContext || [];
//     setAllFySummary(allData);
//     fetchOptions();
//   }, [individualSummaryContext, investorContext, summaryContext]);

//   const fetchOptions = () => {
//     setInvestorOptions((investorContext || []).map((inv) => ({ value: inv?._id, label: inv?.name })));
//     setFOptions((summaryContext || []).map((s) => ({ value: s?._id, label: s?.year })));
//   };

//   // Fetch ALL Yearly Summaries from backend schema on load
//   useEffect(() => {
//     setIsLoadingSummaries(true);
//     API.get(`/api/yearly-summary?_t=${Date.now()}`)
//       .then(res => {
//         setAllYearlySummaries(res.data);
//         setIsLoadingSummaries(false);
//       })
//       .catch(err => {
//         console.error("Failed to fetch yearly summaries:", err);
//         setIsLoadingSummaries(false);
//       });
//   }, []);

//   // ---------- FILTER DATA ----------
//   const filteredData = useMemo(() => {
//     if (!allFySummary.length) return [];
//     let filtered = [...allFySummary];
    
//     if (filterValues.investor && filterValues.investor.length > 0) {
//       filtered = filtered.filter(p => filterValues.investor.includes(p?.investorId?.name));
//     }
    
//     if (filterValues.status && filterValues.status !== "") {
//       filtered = filtered.filter(item => {
//         const netInv = getAmount(item.amount);
//         const netRet = getAmount(item.consolidatedProfit);
//         const status = determineStatus(netInv, netRet, 0, item.maturityDate, item.status);
//         return status === filterValues.status;
//       });
//     }
//     return filtered;
//   }, [allFySummary, filterValues]);

//   // ---------- CARD CALCULATION (STRICTLY FROM BACKEND SCHEMA) ----------
//   const computedStats = useMemo(() => {
//     let targetSummaries = allYearlySummaries;

//     // If investors are filtered, only sum their backend yearly documents
//     if (filterValues.investor && filterValues.investor.length > 0) {
//       const selectedIds = filterValues.investor.map(name => {
//         const opt = investorOptions.find(o => o.label === name);
//         return opt ? String(opt.value) : null;
//       }).filter(Boolean);

//       targetSummaries = allYearlySummaries.filter(ys => {
//         const id = typeof ys.investorId === 'object' ? String(ys.investorId._id || ys.investorId) : String(ys.investorId);
//         return selectedIds.includes(id);
//       });
//     }

//     const total = {
//       grossInvestment: 0,
//       grossReturns: 0,
//       grossTotal: 0,
//       paidInvestment: 0,
//       paidReturns: 0,
//       totalPaid: 0,
//       netInvestment: 0,
//       netReturns: 0,
//       netTotal: 0,
//     };

//     targetSummaries.forEach(yearData => {
//       total.grossInvestment += yearData.totalPrincipalInvested || 0;
//       total.grossReturns += yearData.totalGrossReturns || 0;
//       total.grossTotal += yearData.portfolioValue || 0;
//       total.paidInvestment += yearData.principalWithdrawn || 0;
//       total.paidReturns += yearData.returnsWithdrawn || 0;
//       total.totalPaid += yearData.totalWithdrawn || 0;
//       total.netInvestment += yearData.remainingPrincipal || 0;
//       total.netReturns += yearData.remainingReturns || 0;
//       total.netTotal += yearData.netOutstandingBalance || 0;
//     });

//     return total;
//   }, [allYearlySummaries, filterValues.investor, investorOptions]);

//   useEffect(() => {
//     setInvestorStats(computedStats);
//   }, [computedStats]);

//   // Active data for table/card views (Raw mapping)
//   const activeData = useMemo(() => {
//     if (!filteredData.length) return [];
//     return filteredData.map(rec => {
//       const shouldDeduct = rec.deductFromTotal !== false;
//       const paidRetRow = (checkBoolean(rec.status) && shouldDeduct) ? getAmount(rec.paidReturnsAmount) : 0;
//       const netCurrRet = Math.max(0, getAmount(rec.currentYearReturns) - paidRetRow);
      
//       let allocatedNetInv = getAmount(rec.amount);
//       let allocatedNetRet = getAmount(rec.consolidatedProfit);
      
//       const rowStatus = determineStatus(allocatedNetInv, allocatedNetRet, 0, rec.maturityDate, rec.status);
//       return { ...rec, amount: allocatedNetInv, consolidatedProfit: allocatedNetRet, currentYearReturns: netCurrRet, calculatedStatus: rowStatus };
//     });
//   }, [filteredData]);

//   // Chart data – grouped by investId
//   const chartData = useMemo(() => {
//     if (!activeData.length) return [];
//     const investMap = new Map();
//     activeData.forEach(inv => {
//       const id = inv.investId;
//       if (!investMap.has(id)) investMap.set(id, { investId: id, investment: 0, consolidatedProfit: 0, investor: inv.investorId?.name });
//       const entry = investMap.get(id);
//       entry.investment += getAmount(inv.amount);
//       entry.consolidatedProfit += getAmount(inv.consolidatedProfit);
//     });
//     return Array.from(investMap.values());
//   }, [activeData]);

//   const displayedCards = useMemo(() => {
//     const search = String(globalFilter || "").toLowerCase();
//     if (!search) return activeData;
//     return activeData.filter((summary) => {
//       const year = String(summary.yearSummaryId?.year || "");
//       const investId = String(summary.investId || "");
//       const investorName = String(summary.investorId?.name || "");
//       const customId = String(summary.customId || "");
//       return year.toLowerCase().includes(search) || investId.toLowerCase().includes(search) || investorName.toLowerCase().includes(search) || customId.toLowerCase().includes(search);
//     });
//   }, [activeData, globalFilter]);

//   // ---------- DOWNLOAD EXCEL REPORT 1 (Detailed Raw Data) ----------
//   const downloadData = useMemo(() => {
//     return activeData.map((item) => ({
//       investId: item.investId || '',
//       yearSummaryId: item.yearSummaryId || { year: '' },
//       investorId: item.investorId || { name: '' },
//       date: item.date || '',
//       amount: getAmount(item.amount),
//       reinvested: item.reinvested ? 'Yes' : 'No',
//       addToPrincipal: item.addToPrincipal ? 'Yes' : 'No',
//       reinvestedAmount: getAmount(item.reinvestedAmount),
//       agreementDate: item.agreementDate || '',
//       lockinYears: item.lockinYears || '',
//       maturityDate: item.maturityDate || '',
//       shareRatio: item.shareRatio || '',
//       currentYearReturns: getAmount(item.currentYearReturns),
//       previousYearDueProfit: getAmount(item.previousYearDueProfit),
//       consolidatedProfit: getAmount(item.consolidatedProfit),
//       returnsOnInvestment: item.returnsOnInvestment || '',
//       calculatedStatus: item.calculatedStatus,
//       description: item.description || '',
//     }));
//   }, [activeData]);

//   // ---------- DOWNLOAD EXCEL REPORT 2 (Totals & Remaining Principal) ----------
//   const investorTotalsReportData = useMemo(() => {
//     if (!allYearlySummaries.length) return [];

//     let targetSummaries = allYearlySummaries;
//     if (filterValues.investor && filterValues.investor.length > 0) {
//       const selectedIds = filterValues.investor.map(name => {
//         const opt = investorOptions.find(o => o.label === name);
//         return opt ? String(opt.value) : null;
//       }).filter(Boolean);

//       targetSummaries = allYearlySummaries.filter(ys => {
//         const id = typeof ys.investorId === 'object' ? String(ys.investorId._id || ys.investorId) : String(ys.investorId);
//         return selectedIds.includes(id);
//       });
//     }

//     const investorMap = new Map();

//     targetSummaries.forEach(ys => {
//       const investorName = typeof ys.investorId === 'object' ? ys.investorId.name : "Unknown Investor";
      
//       if (!investorMap.has(investorName)) {
//         investorMap.set(investorName, {
//           investorName,
//           totalPrincipalInvested: 0,
//           principalWithdrawn: 0,
//           remainingPrincipal: 0,
//           totalGrossReturns: 0,
//           returnsWithdrawn: 0,
//           remainingReturns: 0,
//           netOutstandingBalance: 0
//         });
//       }
      
//       const entry = investorMap.get(investorName);
//       entry.totalPrincipalInvested += ys.totalPrincipalInvested || 0;
//       entry.principalWithdrawn += ys.principalWithdrawn || 0;
//       entry.remainingPrincipal += ys.remainingPrincipal || 0;
//       entry.totalGrossReturns += ys.totalGrossReturns || 0;
//       entry.returnsWithdrawn += ys.returnsWithdrawn || 0;
//       entry.remainingReturns += ys.remainingReturns || 0;
//       entry.netOutstandingBalance += ys.netOutstandingBalance || 0;
//     });

//     const rows = Array.from(investorMap.values());
    
//     // Add Grand Total Row at the bottom
//     if (rows.length > 0) {
//       const grandTotal = rows.reduce((acc, curr) => {
//           acc.totalPrincipalInvested += curr.totalPrincipalInvested;
//           acc.principalWithdrawn += curr.principalWithdrawn;
//           acc.remainingPrincipal += curr.remainingPrincipal;
//           acc.totalGrossReturns += curr.totalGrossReturns;
//           acc.returnsWithdrawn += curr.returnsWithdrawn;
//           acc.remainingReturns += curr.remainingReturns;
//           acc.netOutstandingBalance += curr.netOutstandingBalance;
//           return acc;
//       }, {
//           investorName: "GRAND TOTAL",
//           totalPrincipalInvested: 0, principalWithdrawn: 0, remainingPrincipal: 0,
//           totalGrossReturns: 0, returnsWithdrawn: 0, remainingReturns: 0, netOutstandingBalance: 0
//       });
//       rows.push(grandTotal);
//     }

//     return rows;
//   }, [allYearlySummaries, filterValues.investor, investorOptions]);

//   const investorTotalsColumns = [
//     { header: "Investor Name", key: "investorName" },
//     { header: "Total Principal Invested", key: "totalPrincipalInvested" },
//     { header: "Principal Withdrawn", key: "principalWithdrawn" },
//     { header: "Remaining Principal", key: "remainingPrincipal" },
//     { header: "Total Gross Returns", key: "totalGrossReturns" },
//     { header: "Returns Withdrawn", key: "returnsWithdrawn" },
//     { header: "Remaining Returns", key: "remainingReturns" },
//     { header: "Net Outstanding Balance", key: "netOutstandingBalance" }
//   ];

//   // ---------- EVENT HANDLERS ----------
//   const handleToggle = (newView) => setView(newView);
//   const applyFilters = (filters) => setFilterValues(filters);
//   const onApplyFilterComp = (filtersFromComp) => {
//     applyFilters({ ...filterValues, investor: filtersFromComp?.investor || [] });
//   };

//   // ⚡ THE MASTER DOUBLE-DELAY SYNC FUNCTION ⚡
//   const refreshAllData = async () => {
//     setIsSyncing(true);
//     try {
//       await new Promise(resolve => setTimeout(resolve, 800));
//       await API.post('/api/yearly-summary/recompute-all');
//       await new Promise(resolve => setTimeout(resolve, 800));

//       const t = Date.now();
      
//       const indRes = await API.get(`/individualSummary?_t=${t}`);
//       setAllFySummary(indRes.data);
//       setIndividualSummaryContext(indRes.data);

//       const ysRes = await API.get(`/api/yearly-summary?_t=${t}`);
//       setAllYearlySummaries(ysRes.data);
//     } catch (err) {
//       console.error("Sync Error:", err);
//     }
//     setIsSyncing(false);
//   };

//   const handleAddFySummary = async (summaryData) => {
//     try {
//       const payloadToSave = { ...summaryData };
      
//       delete payloadToSave._id;
//       delete payloadToSave.id;
//       delete payloadToSave.customId; 
//       delete payloadToSave.createdAt;
//       delete payloadToSave.updatedAt;
//       delete payloadToSave.__v;

//       Object.keys(payloadToSave).forEach(key => {
//         if (payloadToSave[key] === "") {
//           delete payloadToSave[key]; 
//         }
//       });

//       if (typeof payloadToSave.investorId === 'object' && payloadToSave.investorId !== null) {
//         payloadToSave.investorId = payloadToSave.investorId._id || payloadToSave.investorId.value;
//       } else {
//         const foundInv = investorOptions.find(i => i.label === payloadToSave.investorId || i.value === payloadToSave.investorId);
//         if (foundInv) payloadToSave.investorId = foundInv.value;
//       }

//       if (typeof payloadToSave.yearSummaryId === 'object' && payloadToSave.yearSummaryId !== null) {
//         payloadToSave.yearSummaryId = payloadToSave.yearSummaryId._id || payloadToSave.yearSummaryId.value;
//       } else {
//         const foundYear = fOptions.find(f => f.label === payloadToSave.yearSummaryId || f.value === payloadToSave.yearSummaryId);
//         if (foundYear) payloadToSave.yearSummaryId = foundYear.value;
//       }

//       const res = await API.post('/individualSummary', payloadToSave);
//       const savedDoc = res.data.individualSummary || res.data;

//       const investor = investorOptions.find(m => m.value === payloadToSave.investorId);
//       const fYear = fOptions.find(f => f.value === payloadToSave.yearSummaryId);
//       const optimisticNew = {
//         ...payloadToSave,
//         _id: savedDoc._id || Date.now().toString(),
//         investorId: { _id: payloadToSave.investorId, name: investor?.label || "" },
//         yearSummaryId: { _id: payloadToSave.yearSummaryId, year: fYear?.label || "" },
//       };
      
//       const newAllData = [...allFySummary, optimisticNew];
//       setAllFySummary(newAllData);
//       setIndividualSummaryContext(newAllData);
//       setShowModal(false);
//       setInfoDialog({ open: true, type: "success", message: "New investment added and totals synced!" });
      
//       await refreshAllData();
      
//     } catch (error) {
//       console.error("Add Error:", error);
//       const backendError = error.response?.data?.error || error.response?.data?.message || error.message;
//       setInfoDialog({ open: true, type: "error", message: `Backend Error: ${backendError}` });
//     }
//   };

//   const handleEditFySummary = async (updated) => {
//     try {
//       const payloadToUpdate = { ...updated };
      
//       if (typeof payloadToUpdate.investorId === 'object' && payloadToUpdate.investorId !== null) {
//         payloadToUpdate.investorId = payloadToUpdate.investorId._id || payloadToUpdate.investorId.value;
//       } else {
//         const foundInv = investorOptions.find(i => i.label === payloadToUpdate.investorId || i.value === payloadToUpdate.investorId);
//         if (foundInv) payloadToUpdate.investorId = foundInv.value;
//       }

//       if (typeof payloadToUpdate.yearSummaryId === 'object' && payloadToUpdate.yearSummaryId !== null) {
//         payloadToUpdate.yearSummaryId = payloadToUpdate.yearSummaryId._id || payloadToUpdate.yearSummaryId.value;
//       } else {
//         const foundYear = fOptions.find(f => f.label === payloadToUpdate.yearSummaryId || f.value === payloadToUpdate.yearSummaryId);
//         if (foundYear) payloadToUpdate.yearSummaryId = foundYear.value;
//       }

//       delete payloadToUpdate.customId; 
//       delete payloadToUpdate.createdAt;
//       delete payloadToUpdate.updatedAt;
//       delete payloadToUpdate.__v;

//       Object.keys(payloadToUpdate).forEach(key => {
//         if (payloadToUpdate[key] === "") {
//           delete payloadToUpdate[key]; 
//         }
//       });

//       await API.put(`/individualSummary/${updated._id}`, payloadToUpdate);
      
//       const investor = investorOptions.find(m => m.value === payloadToUpdate.investorId);
//       const fYear = fOptions.find(f => f.value === payloadToUpdate.yearSummaryId);
//       const optimisticUpdate = {
//         ...updated,
//         investorId: { _id: payloadToUpdate.investorId, name: investor?.label || "" },
//         yearSummaryId: { _id: payloadToUpdate.yearSummaryId, year: fYear?.label || "" },
//       };
      
//       const newAllData = allFySummary.map(s => s._id === updated._id ? optimisticUpdate : s);
//       setAllFySummary(newAllData);
//       setIndividualSummaryContext(newAllData);
      
//       setEditFySummary(null);
//       setShowModal(false);
//       setInfoDialog({ open: true, type: "success", message: "Investment updated and totals synced!" });

//       await refreshAllData();
      
//     } catch (error) {
//       console.error("Edit Error:", error);
//       const backendError = error.response?.data?.error || error.response?.data?.message || error.message;
//       setInfoDialog({ open: true, type: "error", message: `Backend Error: ${backendError}` });
//     }
//   };

//   const handleEdit = (summary) => {
//     const originalRecord = allFySummary.find(item => item._id === summary._id);
//     setEditFySummary(originalRecord || summary);
//     setShowModal(true);
//   };

//   const handleDeleteClick = (id) => setConfirmDialog({ open: true, projectId: id });

//   const handleDelete = async () => {
//     const id = confirmDialog.projectId;
//     setConfirmDialog({ open: false, projectId: null });
    
//     const newAllData = allFySummary.filter(s => s._id !== id);
//     setAllFySummary(newAllData);
//     setIndividualSummaryContext(newAllData);

//     try {
//       await API.delete(`/individualSummary/${id}`);
//       setInfoDialog({ open: true, type: "success", message: "Summary deleted and totals synced!" });
      
//       await refreshAllData();
//     } catch (err) {
//       console.warn("Delete threw an error, resyncing...", err);
//       await refreshAllData();
//       setInfoDialog({ open: true, type: "success", message: "Screen re-synced." });
//     }
//   };

//   // ---------- RENDER ----------
//   return (
//     <>
//       <div className="sticky top-12 z-50 flex justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full pe-6 ps-4 py-4">
//         <div className="flex flex-col sm:flex-row gap-4">
//           <div className="flex items-center">
//             <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
//             <Input type="text" placeholder="Search Investments..." value={globalFilter || ""} onChange={(e) => setGlobalFilter(e.target.value)} className="pl-10 bg-accent w-full" />
//           </div>
//         </div>
//         <div className="flex items-center gap-3">
//           {isSyncing && <span className="text-sm text-blue-600 font-semibold flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> Syncing Database...</span>}
//           <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
//         </div>
//         <div className="flex items-center gap-2">
          
//           {/* 🔥 NEW BUTTON: Navigate to Single Year Page */}
//           <Button 
//             variant="outline" 
//             className="flex-1 sm:flex-none border-primary text-primary hover:bg-primary/10 transition-smooth"
//             onClick={() => navigate("/individualSummaries/single-year")}
//           >
//             Single Year View <ArrowRight className="w-4 h-4 ml-2" />
//           </Button>

//           <Button disabled={isSyncing} mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)}>
//             <Plus className="w-4 h-4 mr-2" /> New Individual Summary
//           </Button>
//           <select className="bg-accent rounded-md px-2 py-1 border text-sm focus:outline-none cursor-pointer text-muted-foreground font-medium" value={filterValues.status} onChange={(e) => setFilterValues({...filterValues, status: e.target.value})}>
//             <option value="">Status: All</option>
//             <option value="Active">Active</option>
//             <option value="Partially Paid Active">Partially Paid Active</option>
//             <option value="Partially Paid Matured">Partially Paid Matured</option>
//             <option value="Matured">Matured</option>
//             <option value="Settled">Settled / Closed</option>
//           </select>
//           <FilterComp fields={[{ name: "investor", label: "Investor", type: "multiselect", options: investorOptions.map((m) => m.label) }]} onApplyFilters={onApplyFilterComp} initialValues={filterValues} />
//         </div>
//       </div>

//       <div className="space-y-6 px-6 w-full">
//         <div className="mt-16 space-y-6">
//           <AddIndSummary isOpen={showModal} onClose={() => { setShowModal(false); setEditFySummary(null); setPrefillIndSummary(null); }} onSubmit={handleAddFySummary} onEdit={handleEditFySummary} editIndSummary={editFySummary} prefillIndSummary={prefillIndSummary} />

//           {isLoadingSummaries ? (
//             <div className="text-center py-10 text-muted-foreground">Loading exact backend portfolio data...</div>
//           ) : investorStats && (
//             <>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 <StatsCard title="Total Principal Invested" value={formatCurrency(investorStats.grossInvestment)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total principal ever invested (original + added to principal from reinvestments)." />
//                 <StatsCard title="Total Gross Returns" value={formatCurrency(investorStats.grossReturns)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Sum of all consolidated profits (across all years)." />
//                 <StatsCard title="Gross Portfolio Value" value={formatCurrency(investorStats.grossTotal)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total principal + total returns (before any payments)." />
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 <StatsCard title="Principal Withdrawn" value={formatCurrency(investorStats.paidInvestment)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Principal amount already paid back (deducted from totals)." />
//                 <StatsCard title="Returns Withdrawn" value={formatCurrency(investorStats.paidReturns)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Returns amount already paid back (deducted from totals)." />
//                 <StatsCard title="Total Withdrawn" value={formatCurrency(investorStats.totalPaid)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total deducted (principal + returns) across all records." />
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                 <StatsCard title="Remaining Principal" value={formatCurrency(investorStats.netInvestment)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Remaining principal after all deductions." />
//                 <StatsCard title="Remaining Returns" value={formatCurrency(investorStats.netReturns)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Returns still due after all payments." />
//                 <StatsCard title="Net Outstanding Balance" value={formatCurrency(investorStats.netTotal)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total remaining (principal + returns) still owed." />
//               </div>
//               <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800 flex items-start gap-2">
//                 <Info className="w-5 h-5 mt-0.5 flex-shrink-0" />
//                 <div><strong>Full Portfolio Summary Powered By Backend:</strong><br />These metrics are retrieved securely from the pre-aggregated database schema to ensure exact precision and avoid double-counting across financial years.</div>
//               </div>
//             </>
//           )}

//           <div className="flex items-center gap-3 flex-wrap">
//             <ReportDownloader 
//               data={downloadData} 
//               title="Investment Report (Full Portfolio Detailed)" 
//               columns={downloadColumns} 
//               buttonText="Download Full Detailed Report" 
//               icon={<FileSpreadsheet size={18} />} 
//               className="bg-black text-white hover:bg-zinc-800 transition-colors" 
//             />
//             <ReportDownloader 
//               data={investorTotalsReportData} 
//               title="Investor Totals (Remaining Principal)" 
//               columns={investorTotalsColumns} 
//               buttonText="Download Investor Totals (Remaining Principal)" 
//               icon={<FileDown size={18} />} 
//               className="bg-emerald-700 text-white hover:bg-emerald-800 transition-colors" 
//             />
//           </div>

//           {chartData.length > 0 && (
//             <BarChartOverview title="Total Portfolio – Investment vs Returns (All Years)" data={chartData} xAxisKey="investId" barKeys={[{ key: "investment", color: "#000000", name: "Net Investment (Remaining)" }, { key: "consolidatedProfit", color: "#E53935", name: "Net Returns (Remaining)" }]} extraTooltipFields={["investor"]} />
//           )}

//           {view === "table" && <DataTable data={activeData} columns={fySummaryColumns} globalFilter={globalFilter} onGlobalFilterChange={setGlobalFilter} onRowClick={() => {}} />}
//           {view === "card" && (
//             <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
//               {displayedCards.map((summary) => (
//                 <Card key={summary._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group">
//                   <CardHeader className="pb-3">
//                     <div className="flex items-start justify-between">
//                       <div className="flex-1">
//                         <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">{summary?.investorId?.name}</CardTitle>
//                         <span className={`px-2 py-0.5 mt-2 inline-block rounded-full text-xs font-semibold ${summary.calculatedStatus === 'Active' ? 'bg-green-100 text-green-800' : ''} ${summary.calculatedStatus === 'Matured' ? 'bg-yellow-100 text-yellow-800' : ''} ${String(summary.calculatedStatus || '').includes('Partially') ? 'bg-blue-100 text-blue-800' : ''} ${summary.calculatedStatus === 'Settled' ? 'bg-gray-100 text-gray-800' : ''}`}>{summary.calculatedStatus}</span>
//                       </div>
//                       <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
//                         <Button variant="ghost" size="sm" onClick={() => handleEdit(summary)}><Edit className="w-4 h-4" /></Button>
//                         <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(summary._id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
//                       </div>
//                     </div>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     <p className="text-sm text-muted-foreground line-clamp-2">{summary.description}</p>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Financial Year:</span><span className="font-medium">{summary?.yearSummaryId?.year}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Investment Id:</span><span className="font-medium">{summary?.investId}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Date of Investment:</span><span className="font-medium">{formatDate(summary?.date)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Investment Amount (Net):</span><span className="font-medium">{formatCurrency(summary?.amount)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Date of Agreement:</span><span className="font-medium">{formatDate(summary?.agreementDate)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Lockin Years:</span><span className="font-medium">{summary?.lockinYears}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Maturity Date:</span><span className="font-medium">{formatDate(summary?.maturityDate)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Share Ratio:</span><span className="font-medium">{summary.shareRatio} %</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Current Year Returns (Net):</span><span className="font-medium">{formatCurrency(summary.currentYearReturns)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Previous Year Due Profit:</span><span className="font-medium">{formatCurrency(summary.previousYearDueProfit)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Consolidated Profit (Net):</span><span className="font-medium">{formatCurrency(summary.consolidatedProfit)}</span></div>
//                       <div className="flex items-center gap-2 text-blue-600 font-semibold"><Plus className="w-4 h-4" /><span>Added to Principal:</span><span>{formatCurrency(summary.reinvestedAmount)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Returns on Investment:</span><span className="font-medium">{summary.returnsOnInvestment} %</span></div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           )}
//         </div>

//         <AlertDialog open={confirmDialog.open} onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}>
//           <AlertDialogContent>
//             <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone. Do you really want to delete this summary?</AlertDialogDescription></AlertDialogHeader>
//             <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleDelete}>Yes, Delete</AlertDialogAction></AlertDialogFooter>
//           </AlertDialogContent>
//         </AlertDialog>

//         <Dialog open={infoDialog.open} onOpenChange={(open) => setInfoDialog({ ...infoDialog, open: false })}>
//           <DialogContent>
//             <DialogHeader><DialogTitle>{infoDialog.type === "error" ? "Error" : "Success"}</DialogTitle><DialogDescription>{infoDialog.message}</DialogDescription></DialogHeader>
//             <Button onClick={() => setInfoDialog({ ...infoDialog, open: false })}>OK</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//     </>
//   );
// }

// export default FullYearSummary;
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom"; 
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
  Info,
  Loader2,
  ArrowRight,  
  Calendar,
  Maximize2, // <-- Added Icon for maximizing table
  Minimize2  // <-- Added Icon for minimizing table
} from "lucide-react";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import DataTable from "@/components/Table/DataTable";
import AddIndSummary from "@/components/models/AddIndSummary";
import { useData } from "@/context/DataContext";
import API from "@/axios";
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

function FullYearSummary() {
  const navigate = useNavigate(); 
  
  // ---------- HELPERS ----------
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

  // ---------- TABLE COLUMNS ----------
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
    { accessorKey: "yearSummaryId", header: "Financial Year", cell: (info) => info.getValue()?.year || "N/A" },
    { accessorKey: "investorId", header: "Investor", cell: (info) => info.getValue()?.name || "N/A" },
    { accessorKey: "date", header: "Investment Date", cell: (info) => formatDate(info.getValue()) },
    { accessorKey: "reinvested", header: "Reinvested", cell: (info) => checkBoolean(info.getValue()) ? "Yes" : "No" },
    { accessorKey: "agreementDate", header: "Agreement Date", cell: (info) => formatDate(info.getValue()) },
    { accessorKey: "amount", header: "Investment Amount (Net Allocated)", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "lockinYears", header: "Lockin Years" },
    { accessorKey: "maturityDate", header: "Maturity Date", cell: (info) => formatDate(info.getValue()) },
    { accessorKey: "shareRatio", header: "Share Ratio", cell: (info) => `${info.getValue()} %` },
    { accessorKey: "currentYearReturns", header: "Current Year Returns (Net)", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "previousYearDueProfit", header: "Previous Year Due Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "consolidatedProfit", header: "Consolidated Profit (Net)", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "returnsOnInvestment", header: "Returns On Investment", cell: (info) => `${info.getValue()} %` },
    {
      accessorKey: "calculatedStatus",
      header: "Status",
      cell: (info) => (
        <span className={`px-2 py-1 rounded-full text-xs font-semibold
          ${info.getValue() === 'Active' ? 'bg-green-100 text-green-800' : ''}
          ${info.getValue() === 'Matured' ? 'bg-yellow-100 text-yellow-800' : ''}
          ${String(info.getValue() || '').includes('Partially') ? 'bg-blue-100 text-blue-800' : ''}
          ${info.getValue() === 'Settled' ? 'bg-gray-100 text-gray-800' : ''}
        `}>{info.getValue()}</span>
      ),
    },
    { accessorKey: "description", header: "Description", cell: (info) => String(info.getValue() || '').slice(0, 50) || "-" },
  ];

  const downloadColumns = fySummaryColumns
    .filter((col) => col.accessorKey)
    .map((col) => {
      let key = col.accessorKey;
      if (key === "yearSummaryId") key = "yearSummaryId.year";
      if (key === "investorId") key = "investorId.name";
      const dateKeys = ["date", "agreementDate", "maturityDate"];
      return { header: col.header || col.id || key, key, type: dateKeys.includes(col.accessorKey) ? "date" : undefined };
    });
  downloadColumns.push({ header: "Add To Principal", key: "addToPrincipal" });
  downloadColumns.push({ header: "Add To Principal Amount", key: "reinvestedAmount" });

  // ---------- STATE ----------
  const { individualSummaryContext, setIndividualSummaryContext, investorContext, summaryContext } = useData();
  const [allFySummary, setAllFySummary] = useState([]);
  const [investorOptions, setInvestorOptions] = useState([]);
  const [fOptions, setFOptions] = useState([]);
  const [investorStats, setInvestorStats] = useState(null);
  const [view, setView] = useState("card");
  const [globalFilter, setGlobalFilter] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editFySummary, setEditFySummary] = useState(null);
  const [prefillIndSummary, setPrefillIndSummary] = useState(null);

  const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });

  const [filterValues, setFilterValues] = useState({ investor: [], status: "" });

  const [allYearlySummaries, setAllYearlySummaries] = useState([]);
  const [isLoadingSummaries, setIsLoadingSummaries] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // NEW STATE: For toggling Investor Totals Report size
  const [isTableMaximized, setIsTableMaximized] = useState(false); 

  // ---------- FETCH DATA ----------
  useEffect(() => {
    const allData = individualSummaryContext || [];
    setAllFySummary(allData);
    fetchOptions();
  }, [individualSummaryContext, investorContext, summaryContext]);

  const fetchOptions = () => {
    setInvestorOptions((investorContext || []).map((inv) => ({ value: inv?._id, label: inv?.name })));
    setFOptions((summaryContext || []).map((s) => ({ value: s?._id, label: s?.year })));
  };

  useEffect(() => {
    setIsLoadingSummaries(true);
    API.get(`/api/yearly-summary?_t=${Date.now()}`)
      .then(res => {
        setAllYearlySummaries(res.data);
        setIsLoadingSummaries(false);
      })
      .catch(err => {
        console.error("Failed to fetch yearly summaries:", err);
        setIsLoadingSummaries(false);
      });
  }, []);

  // ---------- FILTER DATA ----------
  const filteredData = useMemo(() => {
    if (!allFySummary.length) return [];
    let filtered = [...allFySummary];
    
    if (filterValues.investor && filterValues.investor.length > 0) {
      filtered = filtered.filter(p => filterValues.investor.includes(p?.investorId?.name));
    }
    
    if (filterValues.status && filterValues.status !== "") {
      filtered = filtered.filter(item => {
        const netInv = getAmount(item.amount);
        const netRet = getAmount(item.consolidatedProfit);
        const status = determineStatus(netInv, netRet, 0, item.maturityDate, item.status);
        return status === filterValues.status;
      });
    }
    return filtered;
  }, [allFySummary, filterValues]);

  // ---------- CARD CALCULATION ----------
  const computedStats = useMemo(() => {
    let targetSummaries = allYearlySummaries;

    if (filterValues.investor && filterValues.investor.length > 0) {
      const selectedIds = filterValues.investor.map(name => {
        const opt = investorOptions.find(o => o.label === name);
        return opt ? String(opt.value) : null;
      }).filter(Boolean);

      targetSummaries = allYearlySummaries.filter(ys => {
        const id = typeof ys.investorId === 'object' ? String(ys.investorId._id || ys.investorId) : String(ys.investorId);
        return selectedIds.includes(id);
      });
    }

    const total = {
      grossInvestment: 0,
      grossReturns: 0,
      grossTotal: 0,
      paidInvestment: 0,
      paidReturns: 0,
      totalPaid: 0,
      netInvestment: 0,
      netReturns: 0,
      netTotal: 0,
    };

    targetSummaries.forEach(yearData => {
      total.grossInvestment += yearData.totalPrincipalInvested || 0;
      total.grossReturns += yearData.totalGrossReturns || 0;
      total.grossTotal += yearData.portfolioValue || 0;
      total.paidInvestment += yearData.principalWithdrawn || 0;
      total.paidReturns += yearData.returnsWithdrawn || 0;
      total.totalPaid += yearData.totalWithdrawn || 0;
      total.netInvestment += yearData.remainingPrincipal || 0;
      total.netReturns += yearData.remainingReturns || 0;
      total.netTotal += yearData.netOutstandingBalance || 0;
    });

    return total;
  }, [allYearlySummaries, filterValues.investor, investorOptions]);

  useEffect(() => {
    setInvestorStats(computedStats);
  }, [computedStats]);

  const combinedYearlyTable = useMemo(() => {
    if (!allYearlySummaries.length) return [];
    
    if (!filterValues.investor || filterValues.investor.length === 0) {
      return []; 
    }

    let targetSummaries = allYearlySummaries;
    
    const selectedIds = filterValues.investor.map(name => {
      const opt = investorOptions.find(o => o.label === name);
      return opt ? String(opt.value) : null;
    }).filter(Boolean);

    targetSummaries = targetSummaries.filter(ys => {
      const id = typeof ys.investorId === 'object' ? String(ys.investorId._id || ys.investorId) : String(ys.investorId);
      return selectedIds.includes(id);
    });

    const yearMap = new Map();
    targetSummaries.forEach(ys => {
      let yr = ys.year;
      if (yr === "2020-2021") yr = "2021-2022"; 

      if (!yearMap.has(yr)) {
        yearMap.set(yr, {
          year: yr,
          totalPrincipalInvested: 0, totalGrossReturns: 0, portfolioValue: 0,
          principalWithdrawn: 0, returnsWithdrawn: 0, totalWithdrawn: 0,
          remainingPrincipal: 0, remainingReturns: 0, netOutstandingBalance: 0
        });
      }
      const entry = yearMap.get(yr);
      entry.totalPrincipalInvested += ys.totalPrincipalInvested || 0;
      entry.totalGrossReturns += ys.totalGrossReturns || 0;
      entry.portfolioValue += ys.portfolioValue || 0;
      entry.principalWithdrawn += ys.principalWithdrawn || 0;
      entry.returnsWithdrawn += ys.returnsWithdrawn || 0;
      entry.totalWithdrawn += ys.totalWithdrawn || 0;
      entry.remainingPrincipal += ys.remainingPrincipal || 0;
      entry.remainingReturns += ys.remainingReturns || 0;
      entry.netOutstandingBalance += ys.netOutstandingBalance || 0;
    });

    return Array.from(yearMap.values()).sort((a, b) => b.year.localeCompare(a.year));
  }, [allYearlySummaries, filterValues.investor, investorOptions]);

  const activeData = useMemo(() => {
    if (!filteredData.length) return [];
    return filteredData.map(rec => {
      const shouldDeduct = rec.deductFromTotal !== false;
      const paidRetRow = (checkBoolean(rec.status) && shouldDeduct) ? getAmount(rec.paidReturnsAmount) : 0;
      const netCurrRet = Math.max(0, getAmount(rec.currentYearReturns) - paidRetRow);
      
      let allocatedNetInv = getAmount(rec.amount);
      let allocatedNetRet = getAmount(rec.consolidatedProfit);
      
      const rowStatus = determineStatus(allocatedNetInv, allocatedNetRet, 0, rec.maturityDate, rec.status);
      return { ...rec, amount: allocatedNetInv, consolidatedProfit: allocatedNetRet, currentYearReturns: netCurrRet, calculatedStatus: rowStatus };
    });
  }, [filteredData]);

  const chartData = useMemo(() => {
    if (!activeData.length) return [];
    const investMap = new Map();
    activeData.forEach(inv => {
      const id = inv.investId;
      if (!investMap.has(id)) investMap.set(id, { investId: id, investment: 0, consolidatedProfit: 0, investor: inv.investorId?.name });
      const entry = investMap.get(id);
      entry.investment += getAmount(inv.amount);
      entry.consolidatedProfit += getAmount(inv.consolidatedProfit);
    });
    return Array.from(investMap.values());
  }, [activeData]);

  const displayedCards = useMemo(() => {
    const search = String(globalFilter || "").toLowerCase();
    if (!search) return activeData;
    return activeData.filter((summary) => {
      const year = String(summary.yearSummaryId?.year || "");
      const investId = String(summary.investId || "");
      const investorName = String(summary.investorId?.name || "");
      const customId = String(summary.customId || "");
      return year.toLowerCase().includes(search) || investId.toLowerCase().includes(search) || investorName.toLowerCase().includes(search) || customId.toLowerCase().includes(search);
    });
  }, [activeData, globalFilter]);

  // ---------- DOWNLOAD EXCEL REPORT 1 (Detailed Raw Data) ----------
  const downloadData = useMemo(() => {
    return activeData.map((item) => ({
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
      calculatedStatus: item.calculatedStatus,
      description: item.description || '',
    }));
  }, [activeData]);

  const calculateNetAmounts = (investments) => {
    const investmentMap = {};

    investments.forEach(inv => {
      const investId = inv.investId || inv._id;
      if (!investmentMap[investId]) {
        investmentMap[investId] = {
          initialInvestment: 0,
          reinvestedToPrincipal: 0,
          totalProfit: 0,
          paidInv: 0,
          paidRetActual: 0,
          paidRetVisible: 0,
          maturityDate: inv.maturityDate,
          investmentDate: inv.date,
          maturityDateForExport: inv.maturityDate,
        };
      }

      const currentAmount = getAmount(inv.amount);
      const isReinvested = checkBoolean(inv.reinvested);
      
      if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
        investmentMap[investId].initialInvestment = currentAmount;
      }

      if (isReinvested) {
        const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
        const rAmount = getAmount(inv.reinvestedAmount);
        if (shouldAddToPrincipal) {
          investmentMap[investId].reinvestedToPrincipal += rAmount;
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

      if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate || 0)) {
        investmentMap[investId].maturityDate = inv.maturityDate;
      }
      if (inv.date && (!investmentMap[investId].investmentDate || new Date(inv.date) < new Date(investmentMap[investId].investmentDate || 9999999999999))) {
        investmentMap[investId].investmentDate = inv.date;
      }
      if (inv.maturityDate && (!investmentMap[investId].maturityDateForExport || new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDateForExport || 0))) {
        investmentMap[investId].maturityDateForExport = inv.maturityDate;
      }
    });

    let totalGrossInv = 0, totalGrossRet = 0, totalPaidInv = 0, totalPaidRet = 0, totalNetInv = 0, totalNetRet = 0;
    const resultRows = [];
    let serialNumber = 1;

    Object.keys(investmentMap).forEach(id => {
      const item = investmentMap[id];
      const totalInvestment = item.initialInvestment + item.reinvestedToPrincipal;
      const netInvestment = Math.max(0, totalInvestment - item.paidInv);
      const netReturns = Math.max(0, item.totalProfit - item.paidRetActual);
      const totalPaidOut = item.paidInv + item.paidRetVisible;
      const calcStatus = determineStatus(netInvestment, netReturns, totalPaidOut, item.maturityDate, false);

      const invRecord = investments.find(i => (i.investId === id || i._id === id));
      const investorName = invRecord?.investorId?.name || "N/A";

      resultRows.push({
        sNo: serialNumber++,
        investId: id,
        investorName: investorName,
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
      totalNetInv += (calcStatus === "Settled" ? 0 : netInvestment);
      totalNetRet += (calcStatus === "Settled" ? 0 : netReturns);
    });

    return {
      grossInvestment: totalGrossInv, grossReturns: totalGrossRet, paidInvestment: totalPaidInv,
      paidReturns: totalPaidRet, totalPaid: totalPaidInv + totalPaidRet, netInvestment: totalNetInv,
      netReturns: totalNetRet, netTotal: totalNetInv + totalNetRet, perInvestmentRows: resultRows,
    };
  };

  const enhancedTotalsData = useMemo(() => {
    if (!filteredData.length) return [];
    
    const stats = calculateNetAmounts(filteredData);
    const result = stats.perInvestmentRows.map(row => ({ ...row, financialYear: "All Years" }));
    
    result.push({
      sNo: '', investId: `GRAND TOTAL`, investorName: '',
      investmentDate: '', maturityDate: '', netInvestment: stats.netInvestment,
      netReturns: stats.netReturns, paidAmount: stats.totalPaid, realInvestmentBeforePaid: stats.grossInvestment,
      realReturnsBeforePaid: stats.grossReturns, status: '', financialYear: "All Years",
    });
    
    return result;
  }, [filteredData]);

  const enhancedTotalsDownloadColumns = [
    { header: "S.No", key: "sNo" }, 
    { header: "Investor Name", key: "investorName" },
    { header: "Investment ID", key: "investId" }, 
    { header: "Financial Year", key: "financialYear" }, 
    { header: "Investment Date", key: "investmentDate" }, 
    { header: "Maturity Date", key: "maturityDate" },
    { header: "Principal Amount (Real)", key: "realInvestmentBeforePaid" },
    { header: "Return Amount (Real)", key: "realReturnsBeforePaid" },
    { header: "Paid Amount (Total)", key: "paidAmount" }, 
    { header: "Remaining Principal", key: "netInvestment" }, 
    { header: "Remaining Returns", key: "netReturns" },
    { header: "Status", key: "status" }
  ];

  const investorTotalsReportData = useMemo(() => {
    if (!allYearlySummaries.length) return [];

    let targetSummaries = allYearlySummaries;
    if (filterValues.investor && filterValues.investor.length > 0) {
      const selectedIds = filterValues.investor.map(name => {
        const opt = investorOptions.find(o => o.label === name);
        return opt ? String(opt.value) : null;
      }).filter(Boolean);

      targetSummaries = allYearlySummaries.filter(ys => {
        const id = typeof ys.investorId === 'object' ? String(ys.investorId._id || ys.investorId) : String(ys.investorId);
        return selectedIds.includes(id);
      });
    }

    const investorMap = new Map();

    targetSummaries.forEach(ys => {
      const investorName = typeof ys.investorId === 'object' ? ys.investorId.name : "Unknown Investor";
      
      if (!investorMap.has(investorName)) {
        investorMap.set(investorName, {
          investorName,
          totalPrincipalInvested: 0,
          principalWithdrawn: 0,
          remainingPrincipal: 0,
          totalGrossReturns: 0,
          returnsWithdrawn: 0,
          remainingReturns: 0,
          netOutstandingBalance: 0
        });
      }
      
      const entry = investorMap.get(investorName);
      entry.totalPrincipalInvested += ys.totalPrincipalInvested || 0;
      entry.principalWithdrawn += ys.principalWithdrawn || 0;
      entry.remainingPrincipal += ys.remainingPrincipal || 0;
      entry.totalGrossReturns += ys.totalGrossReturns || 0;
      entry.returnsWithdrawn += ys.returnsWithdrawn || 0;
      entry.remainingReturns += ys.remainingReturns || 0;
      entry.netOutstandingBalance += ys.netOutstandingBalance || 0;
    });

    const rows = Array.from(investorMap.values());
    
    if (rows.length > 0) {
      const grandTotal = rows.reduce((acc, curr) => {
          acc.totalPrincipalInvested += curr.totalPrincipalInvested;
          acc.principalWithdrawn += curr.principalWithdrawn;
          acc.remainingPrincipal += curr.remainingPrincipal;
          acc.totalGrossReturns += curr.totalGrossReturns;
          acc.returnsWithdrawn += curr.returnsWithdrawn;
          acc.remainingReturns += curr.remainingReturns;
          acc.netOutstandingBalance += curr.netOutstandingBalance;
          return acc;
      }, {
          investorName: "GRAND TOTAL",
          totalPrincipalInvested: 0, principalWithdrawn: 0, remainingPrincipal: 0,
          totalGrossReturns: 0, returnsWithdrawn: 0, remainingReturns: 0, netOutstandingBalance: 0
      });
      rows.push(grandTotal);
    }

    return rows;
  }, [allYearlySummaries, filterValues.investor, investorOptions]);

  const investorTotalsColumns = [
    { header: "Investor Name", key: "investorName" },
    { header: "Total Principal Invested", key: "totalPrincipalInvested" },
    { header: "Principal Withdrawn", key: "principalWithdrawn" },
    { header: "Remaining Principal", key: "remainingPrincipal" },
    { header: "Total Gross Returns", key: "totalGrossReturns" },
    { header: "Returns Withdrawn", key: "returnsWithdrawn" },
    { header: "Remaining Returns", key: "remainingReturns" },
    { header: "Net Outstanding Balance", key: "netOutstandingBalance" }
  ];

  // ---------- EVENT HANDLERS ----------
  const handleToggle = (newView) => setView(newView);
  const applyFilters = (filters) => setFilterValues(filters);
  const onApplyFilterComp = (filtersFromComp) => {
    applyFilters({ ...filterValues, investor: filtersFromComp?.investor || [] });
  };

  const refreshAllData = async () => {
    setIsSyncing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      await API.post('/api/yearly-summary/recompute-all');
      await new Promise(resolve => setTimeout(resolve, 800));

      const t = Date.now(); 
      
      const indRes = await API.get(`/individualSummary?_t=${t}`);
      setAllFySummary(indRes.data);
      setIndividualSummaryContext(indRes.data);

      const ysRes = await API.get(`/api/yearly-summary?_t=${t}`);
      setAllYearlySummaries(ysRes.data);
    } catch (err) {
      console.error("Sync Error:", err);
    }
    setIsSyncing(false);
  };

  const handleAddFySummary = async (summaryData) => {
    if (isProcessing) return;
    setIsProcessing(true);
    try {
      const payloadToSave = { ...summaryData };
      
      delete payloadToSave._id;
      delete payloadToSave.id;
      delete payloadToSave.customId; 
      delete payloadToSave.createdAt;
      delete payloadToSave.updatedAt;
      delete payloadToSave.__v;

      Object.keys(payloadToSave).forEach(key => {
        if (payloadToSave[key] === "") {
          delete payloadToSave[key]; 
        }
      });

      if (typeof payloadToSave.investorId === 'object' && payloadToSave.investorId !== null) {
        payloadToSave.investorId = payloadToSave.investorId._id || payloadToSave.investorId.value;
      } else {
        const foundInv = investorOptions.find(i => i.label === payloadToSave.investorId || i.value === payloadToSave.investorId);
        if (foundInv) payloadToSave.investorId = foundInv.value;
      }

      if (typeof payloadToSave.yearSummaryId === 'object' && payloadToSave.yearSummaryId !== null) {
        payloadToSave.yearSummaryId = payloadToSave.yearSummaryId._id || payloadToSave.yearSummaryId.value;
      } else {
        const foundYear = fOptions.find(f => f.label === payloadToSave.yearSummaryId || f.value === payloadToSave.yearSummaryId);
        if (foundYear) payloadToSave.yearSummaryId = foundYear.value;
      }

      const res = await API.post('/individualSummary', payloadToSave);
      const savedDoc = res.data.individualSummary || res.data;

      const investor = investorOptions.find(m => m.value === payloadToSave.investorId);
      const fYear = fOptions.find(f => f.value === payloadToSave.yearSummaryId);
      const optimisticNew = {
        ...payloadToSave,
        _id: savedDoc._id || Date.now().toString(),
        investorId: { _id: payloadToSave.investorId, name: investor?.label || "" },
        yearSummaryId: { _id: payloadToSave.yearSummaryId, year: fYear?.label || "" },
      };
      
      const newAllData = [...allFySummary, optimisticNew];
      setAllFySummary(newAllData);
      setIndividualSummaryContext(newAllData);
      setShowModal(false);
      setInfoDialog({ open: true, type: "success", message: "New investment added and totals synced!" });
      
      await refreshAllData();
      
    } catch (error) {
      console.error("Add Error:", error);
      const backendError = error.response?.data?.error || error.response?.data?.message || error.message;
      setInfoDialog({ open: true, type: "error", message: `Backend Error: ${backendError}` });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEditFySummary = async (updated) => {
    if (isProcessing) return;
    setIsProcessing(true);
    try {
      const payloadToUpdate = { ...updated };
      
      if (typeof payloadToUpdate.investorId === 'object' && payloadToUpdate.investorId !== null) {
        payloadToUpdate.investorId = payloadToUpdate.investorId._id || payloadToUpdate.investorId.value;
      } else {
        const foundInv = investorOptions.find(i => i.label === payloadToUpdate.investorId || i.value === payloadToUpdate.investorId);
        if (foundInv) payloadToUpdate.investorId = foundInv.value;
      }

      if (typeof payloadToUpdate.yearSummaryId === 'object' && payloadToUpdate.yearSummaryId !== null) {
        payloadToUpdate.yearSummaryId = payloadToUpdate.yearSummaryId._id || payloadToUpdate.yearSummaryId.value;
      } else {
        const foundYear = fOptions.find(f => f.label === payloadToUpdate.yearSummaryId || f.value === payloadToUpdate.yearSummaryId);
        if (foundYear) payloadToUpdate.yearSummaryId = foundYear.value;
      }

      delete payloadToUpdate.customId; 
      delete payloadToUpdate.createdAt;
      delete payloadToUpdate.updatedAt;
      delete payloadToUpdate.__v;

      Object.keys(payloadToUpdate).forEach(key => {
        if (payloadToUpdate[key] === "") {
          delete payloadToUpdate[key]; 
        }
      });

      await API.put(`/individualSummary/${updated._id}`, payloadToUpdate);
      
      const investor = investorOptions.find(m => m.value === payloadToUpdate.investorId);
      const fYear = fOptions.find(f => f.value === payloadToUpdate.yearSummaryId);
      const optimisticUpdate = {
        ...updated,
        investorId: { _id: payloadToUpdate.investorId, name: investor?.label || "" },
        yearSummaryId: { _id: payloadToUpdate.yearSummaryId, year: fYear?.label || "" },
      };
      
      const newAllData = allFySummary.map(s => s._id === updated._id ? optimisticUpdate : s);
      setAllFySummary(newAllData);
      setIndividualSummaryContext(newAllData);
      
      setEditFySummary(null);
      setShowModal(false);
      setInfoDialog({ open: true, type: "success", message: "Investment updated and totals synced!" });

      await refreshAllData();
      
    } catch (error) {
      console.error("Edit Error:", error);
      const backendError = error.response?.data?.error || error.response?.data?.message || error.message;
      setInfoDialog({ open: true, type: "error", message: `Backend Error: ${backendError}` });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleEdit = (summary) => {
    const originalRecord = allFySummary.find(item => item._id === summary._id);
    setEditFySummary(originalRecord || summary);
    setShowModal(true);
  };

  const handleDeleteClick = (id) => setConfirmDialog({ open: true, projectId: id });

  const handleDelete = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    const id = confirmDialog.projectId;
    setConfirmDialog({ open: false, projectId: null });

    try {
      await API.delete(`/individualSummary/${id}`);
      setAllFySummary(prev => prev.filter(s => s._id !== id));
      setInfoDialog({ open: true, type: "success", message: "Summary deleted successfully!" });
      await refreshAllData();
    } catch (err) {
      console.error("Delete error:", err);
      setInfoDialog({ open: true, type: "error", message: "Failed to delete summary." });
    } finally {
      setIsProcessing(false);
    }
  };

  // ----- DYNAMIC RENDER LOGIC FOR INVESTOR TOTALS TABLE -----
  const MAX_VISIBLE_ROWS = 5;
  const hasGrandTotal = investorTotalsReportData.length > 0 && investorTotalsReportData[investorTotalsReportData.length - 1].investorName === "GRAND TOTAL";
  const normalInvestorRows = hasGrandTotal ? investorTotalsReportData.slice(0, -1) : investorTotalsReportData;
  const grandTotalRow = hasGrandTotal ? investorTotalsReportData[investorTotalsReportData.length - 1] : null;
  const displayedInvestorRows = isTableMaximized ? normalInvestorRows : normalInvestorRows.slice(0, MAX_VISIBLE_ROWS);
  const showExpandToggle = normalInvestorRows.length > MAX_VISIBLE_ROWS;

  // ----- DYNAMIC DOWNLOAD BUTTON TEXT & TITLE BASED ON STATUS -----
  const activeStatusName = filterValues.status || "All";
  const dynamicExcelButtonText = activeStatusName === "All" ? "Download All Raw Data" : `Download ${activeStatusName} Excel`;
  const dynamicExcelTitle = activeStatusName === "All" ? "Investment Report (All)" : `Investment Report (${activeStatusName})`;

  return (
    <>
      <div className="sticky top-12 z-50 flex justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full pe-6 ps-4 py-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center">
            <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
            <Input type="text" placeholder="Search Investments..." value={globalFilter || ""} onChange={(e) => setGlobalFilter(e.target.value)} className="pl-10 bg-accent w-full" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isSyncing && <span className="text-sm text-blue-600 font-semibold flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin"/> Syncing Database...</span>}
          <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
        </div>
        
        <div className="flex items-center gap-2">
          <Button disabled={isSyncing} mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4 mr-2" /> New Individual Summary
          </Button> 
          <Button 
            variant="outline" 
            className="flex-1 sm:flex-none border-primary text-primary hover:bg-primary/10 transition-smooth"
            onClick={() => navigate("/individualSummaries/single-year")}
          >
            Single Year View <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
 
          <select className="bg-accent rounded-md px-2 py-1 border text-sm focus:outline-none cursor-pointer text-muted-foreground font-medium" value={filterValues.status} onChange={(e) => setFilterValues({...filterValues, status: e.target.value})}>
            <option value="">Status: All</option>
            <option value="Active">Active</option>
            <option value="Partially Paid Active">Partially Paid Active</option>
            <option value="Partially Paid Matured">Partially Paid Matured</option>
            <option value="Matured">Matured</option>
            <option value="Settled">Settled / Closed</option>
          </select>

          <FilterComp fields={[{ name: "investor", label: "Investor", type: "multiselect", options: investorOptions.map((m) => m.label) }]} onApplyFilters={onApplyFilterComp} initialValues={filterValues} />
        </div>
      </div>

      <div className="space-y-6 px-6 w-full">
        <div className="mt-16 space-y-6">
          <AddIndSummary isOpen={showModal} onClose={() => { setShowModal(false); setEditFySummary(null); setPrefillIndSummary(null); }} onSubmit={handleAddFySummary} onEdit={handleEditFySummary} editIndSummary={editFySummary} prefillIndSummary={prefillIndSummary} />

          {investorStats && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatsCard title="Total Principal Invested" value={formatCurrency(investorStats.grossInvestment)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total principal ever invested across ALL years." />
                <StatsCard title="Total Gross Returns" value={formatCurrency(investorStats.grossReturns)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Sum of all consolidated profits across ALL years." />
                <StatsCard title="Gross Portfolio Value" value={formatCurrency(investorStats.grossTotal)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total principal + total returns across ALL years." />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatsCard title="Principal Withdrawn" value={formatCurrency(investorStats.paidInvestment)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Principal amount already deducted." />
                <StatsCard title="Returns Withdrawn" value={formatCurrency(investorStats.paidReturns)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Returns amount already deducted." />
                <StatsCard title="Total Withdrawn" value={formatCurrency(investorStats.totalPaid)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total deducted (principal + returns)." />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatsCard title="Remaining Principal" value={formatCurrency(investorStats.netInvestment)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Remaining principal after deductions." />
                <StatsCard title="Remaining Returns" value={formatCurrency(investorStats.netReturns)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Returns still due after payments." />
                <StatsCard title="Net Outstanding Balance" value={formatCurrency(investorStats.netTotal)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Remaining investment + remaining returns." />
              </div>
            </>
          )}

          {combinedYearlyTable.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl flex items-center gap-2"><Calendar className="w-5 h-5" /> Year‑by‑Year Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="min-w-full border-collapse border border-gray-200 text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th className="border p-2 text-left">Financial Year</th>
                        <th className="border p-2 text-left">Total Principal Invested</th>
                        <th className="border p-2 text-left">Total Gross Returns</th>
                        <th className="border p-2 text-left">Portfolio Value</th>
                        <th className="border p-2 text-left">Principal Withdrawn</th>
                        <th className="border p-2 text-left">Returns Withdrawn</th>
                        <th className="border p-2 text-left">Total Withdrawn</th>
                        <th className="border p-2 text-left">Remaining Principal</th>
                        <th className="border p-2 text-left">Remaining Returns</th>
                        <th className="border p-2 text-left">Net Outstanding Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {combinedYearlyTable.map((row, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="border p-2 font-medium">{row.year}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.totalPrincipalInvested)}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.totalGrossReturns)}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.portfolioValue)}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.principalWithdrawn)}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.returnsWithdrawn)}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.totalWithdrawn)}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.remainingPrincipal)}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.remainingReturns)}</td>
                          <td className="border p-2 text-right">{formatCurrency(row.netOutstandingBalance)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* ----- IMPROVED INVESTOR TOTALS REPORT TABLE WITH MINIMIZE/MAXIMIZE ----- */}
          {investorTotalsReportData.length > 0 && (
            <Card className="shadow-md border border-gray-200">
              <CardHeader className="pb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <CardTitle className="text-xl flex items-center gap-2 text-primary">
                  <ReceiptIndianRupee className="w-5 h-5" /> Investor Totals Report
                </CardTitle>
                <div className="flex gap-2">
                  <ReportDownloader 
                    data={investorTotalsReportData} 
                    title="Investor Totals Report" 
                    columns={investorTotalsColumns} 
                    buttonText="Download Investor Totals" 
                    icon={<FileDown size={18} />} 
                    className="bg-black text-white hover:bg-zinc-800 transition-colors" 
                  />
                  {showExpandToggle && (
                    <Button 
                      variant="outline" 
                      className="border-gray-300 text-gray-700 hover:bg-gray-100 transition-all duration-300"
                      onClick={() => setIsTableMaximized(!isTableMaximized)}
                    >
                      {isTableMaximized ? (
                        <><Minimize2 className="w-4 h-4 mr-2"/> Minimize Table</>
                      ) : (
                        <><Maximize2 className="w-4 h-4 mr-2"/> Show Full Table ({normalInvestorRows.length})</>
                      )}
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto rounded-md border border-gray-100">
                  <table className="min-w-full border-collapse text-sm">
                    <thead className="bg-gray-100/80 text-gray-700">
                      <tr>
                        {investorTotalsColumns.map(col => (
                          <th key={col.key} className="border-b border-gray-200 p-3 text-left font-semibold">{col.header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {displayedInvestorRows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-blue-50/50 transition-colors border-b border-gray-100">
                          <td className="p-3 font-medium text-gray-800">{row.investorName}</td>
                          <td className="p-3 text-right">{formatCurrency(row.totalPrincipalInvested)}</td>
                          <td className="p-3 text-right">{formatCurrency(row.principalWithdrawn)}</td>
                          <td className="p-3 text-right">{formatCurrency(row.remainingPrincipal)}</td>
                          <td className="p-3 text-right">{formatCurrency(row.totalGrossReturns)}</td>
                          <td className="p-3 text-right">{formatCurrency(row.returnsWithdrawn)}</td>
                          <td className="p-3 text-right">{formatCurrency(row.remainingReturns)}</td>
                          <td className="p-3 text-right font-medium text-gray-800">{formatCurrency(row.netOutstandingBalance)}</td>
                        </tr>
                      ))}
                      {grandTotalRow && (
                        <tr className="bg-gray-100 text-gray-900 font-bold border-t-2 border-gray-300">
                          <td className="p-3 uppercase">{grandTotalRow.investorName}</td>
                          <td className="p-3 text-right">{formatCurrency(grandTotalRow.totalPrincipalInvested)}</td>
                          <td className="p-3 text-right">{formatCurrency(grandTotalRow.principalWithdrawn)}</td>
                          <td className="p-3 text-right">{formatCurrency(grandTotalRow.remainingPrincipal)}</td>
                          <td className="p-3 text-right">{formatCurrency(grandTotalRow.totalGrossReturns)}</td>
                          <td className="p-3 text-right">{formatCurrency(grandTotalRow.returnsWithdrawn)}</td>
                          <td className="p-3 text-right">{formatCurrency(grandTotalRow.remainingReturns)}</td>
                          <td className="p-3 text-right text-base text-primary">{formatCurrency(grandTotalRow.netOutstandingBalance)}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {/* ----- ENHANCED DYNAMIC EXPORT BUTTON ----- */}
          <div className="flex items-center gap-3 flex-wrap bg-primary/5 p-4 rounded-lg border border-primary/10">
            <Info className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-gray-700 mr-2">
              Export filtered results:
            </span>
            <ReportDownloader 
              data={downloadData} 
              title={dynamicExcelTitle} 
              columns={downloadColumns} 
              buttonText={dynamicExcelButtonText} 
              icon={<FileSpreadsheet size={18} />} 
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5" 
            />
          </div>

          {chartData.length > 0 && (
            <div>
              <BarChartOverview title="Investment Analysis — Full Portfolio" data={chartData} xAxisKey="investId" barKeys={[{ key: "investment", color: "#000000", name: "Investment (Net)" }, { key: "consolidatedProfit", color: "#E53935", name: "Returns (Net)" }]} extraTooltipFields={["investor"]} />
            </div>
          )}

          {view === "table" && (<div><DataTable data={activeData} columns={fySummaryColumns} globalFilter={globalFilter} onGlobalFilterChange={setGlobalFilter} onRowClick={() => {}} /></div>)}
          {view === "card" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayedCards.map((summary) => (
                <Card key={summary._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">{summary?.investorId?.name}</CardTitle>
                        <span className={`px-2 py-0.5 mt-2 inline-block rounded-full text-xs font-semibold
                          ${summary.calculatedStatus === 'Active' ? 'bg-green-100 text-green-800' : ''}
                          ${summary.calculatedStatus === 'Matured' ? 'bg-yellow-100 text-yellow-800' : ''}
                          ${String(summary.calculatedStatus || '').includes('Partially') ? 'bg-blue-100 text-blue-800' : ''}
                          ${summary.calculatedStatus === 'Settled' ? 'bg-gray-100 text-gray-800' : ''}
                        `}>{summary.calculatedStatus}</span>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(summary)}><Edit className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(summary._id)} className="text-destructive"><Trash2 className="w-4 h-4" /></Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">{summary.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Financial Year:</span><span className="font-medium">{summary?.yearSummaryId?.year}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Investment Id:</span><span className="font-medium">{summary?.investId}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Date of Investment:</span><span className="font-medium">{formatDate(summary?.date)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Investment Amount (Net):</span><span className="font-medium">{formatCurrency(summary?.amount)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Date of Agreement:</span><span className="font-medium">{formatDate(summary?.agreementDate)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Lockin Years:</span><span className="font-medium">{summary?.lockinYears}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Maturity Date:</span><span className="font-medium">{formatDate(summary?.maturityDate)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Share Ratio:</span><span className="font-medium">{summary.shareRatio} %</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Current Year Returns (Net):</span><span className="font-medium">{formatCurrency(summary.currentYearReturns)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Previous Year Due Profit:</span><span className="font-medium">{formatCurrency(summary.previousYearDueProfit)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Consolidated Profit (Net):</span><span className="font-medium">{formatCurrency(summary.consolidatedProfit)}</span></div>
                      <div className="flex items-center gap-2 text-blue-600 font-semibold"><Plus className="w-4 h-4" /><span>Added to Principal:</span><span>{formatCurrency(summary.reinvestedAmount)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Returns on Investment:</span><span className="font-medium">{summary.returnsOnInvestment} %</span></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <AlertDialog open={confirmDialog.open} onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}>
          <AlertDialogContent>
            <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone. Do you really want to delete this summary?</AlertDialogDescription></AlertDialogHeader>
            <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleDelete}>Yes, Delete</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Dialog open={infoDialog.open} onOpenChange={(open) => setInfoDialog({ ...infoDialog, open: false })}>
          <DialogContent>
            <DialogHeader><DialogTitle>{infoDialog.type === "error" ? "Error" : "Success"}</DialogTitle><DialogDescription>{infoDialog.message}</DialogDescription></DialogHeader>
            <Button onClick={() => setInfoDialog({ ...infoDialog, open: false })}>OK</Button>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}

export default FullYearSummary;