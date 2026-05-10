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
//   Calendar,
//   Loader2
// } from "lucide-react";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import DataTable from "@/components/Table/DataTable";
// import AddIndSummary from "@/components/models/AddIndSummary";
// import { useData } from "@/context/DataContext";
// import API from "@/axios";
// import { useNavigate, useLocation } from "react-router-dom"; 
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

// function IndividualSummarySingleYear() {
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

//   const getFinancialYearFromDate = (dateString) => {
//     if (!dateString) return null;
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return null;
//     const year = date.getFullYear();
//     const month = date.getMonth();
//     const fyStart = month >= 3 ? year : year - 1;
//     return `${fyStart}-${fyStart + 1}`;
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
//     { accessorKey: "amount", header: "Investment Amount (Net)", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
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
//             ${info.getValue() === 'Active' ? 'bg-green-100 text-green-800' : ''}
//             ${info.getValue() === 'Matured' ? 'bg-yellow-100 text-yellow-800' : ''}
//             ${String(info.getValue() || '').includes('Partially') ? 'bg-blue-100 text-blue-800' : ''}
//             ${info.getValue() === 'Settled' ? 'bg-gray-100 text-gray-800' : ''}
//         `}>{info.getValue()}</span>
//       ),
//     },
//     { accessorKey: "description", header: "Description", cell: (info) => String(info.getValue() || '').slice(0, 50) || "-" },
//   ];

//   const downloadColumns = fySummaryColumns.filter((col) => col.accessorKey).map((col) => {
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
//   const [fyOptions, setFyOptions] = useState([]);
//   const [investorStats, setInvestorStats] = useState(null); 
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");

//   const [showModal, setShowModal] = useState(false);
//   const [editFySummary, setEditFySummary] = useState(null);
//   const [prefillIndSummary, setPrefillIndSummary] = useState(null);

//   const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
//   const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });

//   const [filterValues, setFilterValues] = useState({ selectedYear: "", investor: [], status: "" });

//   const [storedStats, setStoredStats] = useState(null);       
//   const [yearlySummaries, setYearlySummaries] = useState([]); 
//   const [selectedInvestorId, setSelectedInvestorId] = useState(null);
//   const [isLoadingStats, setIsLoadingStats] = useState(false);
  
//   const [isSyncing, setIsSyncing] = useState(false);
//   const [isProcessing, setIsProcessing] = useState(false); // Prevents Double Clicks

//   // ---------- INITIAL DATA FETCH ----------
//   useEffect(() => {
//     const allData = individualSummaryContext || [];
//     setAllFySummary(allData);
//     fetchOptions();
//   }, [individualSummaryContext, investorContext, summaryContext]);

//   const fetchOptions = () => {
//     setInvestorOptions((investorContext || []).map((inv) => ({ value: inv?._id, label: inv?.name })));
//     setFOptions((summaryContext || []).map((s) => ({ value: s?._id, label: s?.year })));
//     const fyLabels = (summaryContext || [])
//       .map((s) => s?.year).filter(Boolean)
//       .sort((a, b) => (parseInt(String(b).split("-")[0]) || 0) - (parseInt(String(a).split("-")[0]) || 0));
//     setFyOptions(fyLabels);
//     if (fyLabels.length && !filterValues.selectedYear) {
//       setFilterValues(prev => ({ ...prev, selectedYear: fyLabels[0] }));
//     }
//   };

//   // API FETCH FOR SELECTED INVESTOR'S YEARLY DATA
//   useEffect(() => {
//     if (filterValues.investor && filterValues.investor.length === 1) {
//       const selectedName = filterValues.investor[0];
//       const investor = investorOptions.find(opt => opt.label === selectedName);
//       setSelectedInvestorId(investor ? investor.value : null);
//     } else {
//       setSelectedInvestorId(null);
//     }
//   }, [filterValues.investor, investorOptions]);

//   useEffect(() => {
//     if (selectedInvestorId && filterValues.selectedYear) {
//       setIsLoadingStats(true);
//       API.get(`/api/yearly-summary/${selectedInvestorId}/${filterValues.selectedYear}?_t=${Date.now()}`)
//         .then(res => { setStoredStats(res.data); setIsLoadingStats(false); })
//         .catch(err => { setStoredStats(null); setIsLoadingStats(false); });
//     } else {
//       setStoredStats(null);
//     }
//   }, [selectedInvestorId, filterValues.selectedYear]);

//   useEffect(() => {
//     if (selectedInvestorId) {
//       API.get(`/api/yearly-summary/${selectedInvestorId}?_t=${Date.now()}`)
//         .then(res => setYearlySummaries(res.data))
//         .catch(err => console.error(err));
//     } else {
//       setYearlySummaries([]);
//     }
//   }, [selectedInvestorId]);

//   // ---------- DATA PROCESSING ----------
//   const calculateNetAmounts = (investments) => {
//     const investmentMap = {};

//     investments.forEach(inv => {
//       const investId = inv.investId;
//       if (!investmentMap[investId]) {
//         investmentMap[investId] = {
//           initialInvestment: 0,
//           reinvestedToPrincipal: 0,
//           reinvestedNotAdded: 0,
//           totalProfit: 0,
//           paidInv: 0,
//           paidRetActual: 0,
//           paidRetVisible: 0,
//           maturityDate: inv.maturityDate,
//           reinvested: false,
//           investmentDate: inv.date,
//           maturityDateForExport: inv.maturityDate,
//         };
//       }

//       const isReinvested = checkBoolean(inv.reinvested);
//       const currentAmount = getAmount(inv.amount);
      
//       if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
//         investmentMap[investId].initialInvestment = currentAmount;
//       }

//       if (isReinvested) {
//         investmentMap[investId].reinvested = true;
//         const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
//         const rAmount = getAmount(inv.reinvestedAmount);
//         if (shouldAddToPrincipal) {
//           investmentMap[investId].reinvestedToPrincipal += rAmount;
//         } else {
//           investmentMap[investId].reinvestedNotAdded += rAmount;
//         }
//       }

//       investmentMap[investId].totalProfit += getAmount(inv.consolidatedProfit);

//       const isPaid = checkBoolean(inv.status);
//       const shouldDeduct = inv.deductFromTotal !== false;
//       if (isPaid && shouldDeduct) {
//         investmentMap[investId].paidInv += getAmount(inv.paidInvestmentAmount);
//         const paidRet = getAmount(inv.paidReturnsAmount);
//         investmentMap[investId].paidRetActual += paidRet;
//         if (inv.showOnDashboard !== false) {
//           investmentMap[investId].paidRetVisible += paidRet;
//         }
//       }

//       if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
//         investmentMap[investId].maturityDate = inv.maturityDate;
//       }
//       if (inv.date && (!investmentMap[investId].investmentDate || new Date(inv.date) < new Date(investmentMap[investId].investmentDate))) {
//         investmentMap[investId].investmentDate = inv.date;
//       }
//       if (inv.maturityDate && (!investmentMap[investId].maturityDateForExport || new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDateForExport))) {
//         investmentMap[investId].maturityDateForExport = inv.maturityDate;
//       }
//     });

//     const resultRows = [];
//     let serialNumber = 1;
//     let totalGrossInv = 0, totalGrossRet = 0, totalPaidInv = 0, totalPaidRet = 0, totalNetInv = 0, totalNetRet = 0;

//     Object.keys(investmentMap).forEach(id => {
//       const item = investmentMap[id];
//       const totalInvestment = item.initialInvestment + item.reinvestedToPrincipal;
//       const netInvestment = Math.max(0, totalInvestment - item.paidInv);
//       const netReturns = Math.max(0, item.totalProfit - item.paidRetActual);
//       const totalPaidOut = item.paidInv + item.paidRetVisible;
//       const calcStatus = determineStatus(netInvestment, netReturns, totalPaidOut, item.maturityDate, false);

//       resultRows.push({
//         sNo: serialNumber++,
//         investId: id,
//         investorName: investments.find(i => i.investId === id)?.investorId?.name || "N/A",
//         investmentDate: item.investmentDate ? formatDate(item.investmentDate) : "N/A",
//         maturityDate: item.maturityDateForExport ? formatDate(item.maturityDateForExport) : "N/A",
//         netInvestment: calcStatus === "Settled" ? 0 : netInvestment,
//         netReturns: calcStatus === "Settled" ? 0 : netReturns,
//         paidAmount: totalPaidOut,
//         realInvestmentBeforePaid: totalInvestment,
//         realReturnsBeforePaid: item.totalProfit,
//         status: calcStatus
//       });

//       totalGrossInv += totalInvestment;
//       totalGrossRet += item.totalProfit;
//       totalPaidInv += item.paidInv;
//       totalPaidRet += item.paidRetVisible;
//       totalNetInv += netInvestment;
//       totalNetRet += netReturns;
//     });

//     return {
//       grossInvestment: totalGrossInv, grossReturns: totalGrossRet, paidInvestment: totalPaidInv,
//       paidReturns: totalPaidRet, totalPaid: totalPaidInv + totalPaidRet, netInvestment: totalNetInv,
//       netReturns: totalNetRet, netTotal: totalNetInv + totalNetRet, perInvestmentRows: resultRows,
//     };
//   };

//   const filteredData = useMemo(() => {
//     if (!allFySummary.length || !filterValues.selectedYear) return [];
    
//     // GHOST DESTROYER: Removes exact duplicates by Database ID just in case
//     const uniqueMap = new Map();
//     allFySummary.forEach(item => {
//       if (item && item._id) uniqueMap.set(item._id, item);
//     });
    
//     let filtered = Array.from(uniqueMap.values());

//     filtered = filtered.filter((item) => {
//       const originalYear = item?.yearSummaryId?.year;
//       let itemFy = (originalYear === "2020-2021" || originalYear === "2021-2022") ? originalYear : getFinancialYearFromDate(item.date) || originalYear;
//       return itemFy === filterValues.selectedYear;
//     });

//     if (filterValues.investor && filterValues.investor.length > 0) {
//       filtered = filtered.filter(p => filterValues.investor.includes(p?.investorId?.name));
//     }
//     return filtered;
//   }, [allFySummary, filterValues]);

//   const computedStats = useMemo(() => {
//     if (!filteredData.length) {
//       return { grossInvestment: 0, grossReturns: 0, paidInvestment: 0, paidReturns: 0, totalPaid: 0, netInvestment: 0, netReturns: 0, netTotal: 0, perInvestmentRows: [] };
//     }
//     return calculateNetAmounts(filteredData);
//   }, [filteredData]);

//   useEffect(() => {
//     setInvestorStats({
//       grossInvestment: computedStats.grossInvestment,
//       grossReturns: computedStats.grossReturns,
//       grossTotal: computedStats.grossInvestment + computedStats.grossReturns,
//       paidInvestment: computedStats.paidInvestment,
//       paidReturns: computedStats.paidReturns,
//       totalPaid: computedStats.totalPaid,
//       netInvestment: computedStats.netInvestment,
//       netReturns: computedStats.netReturns,
//       netTotal: computedStats.netTotal,
//     });
//   }, [computedStats]);

//   // 🔥 CRITICAL FIX: STRICT 1-TO-1 MAPPING
//   // Removed the "idMap proportional split loop". Now it displays EXACTLY what the DB gives it.
//   const activeData = useMemo(() => {
//     if (!filteredData.length) return [];
    
//     const mapped = filteredData.map(rec => {
//       let allocatedNetInv = getAmount(rec.amount);
//       let allocatedNetRet = getAmount(rec.consolidatedProfit);
      
//       const shouldDeduct = rec.deductFromTotal !== false;
//       const paidRetRow = (checkBoolean(rec.status) && shouldDeduct) ? getAmount(rec.paidReturnsAmount) : 0;
//       const netCurrRet = Math.max(0, getAmount(rec.currentYearReturns) - paidRetRow);
      
//       const rowStatus = determineStatus(allocatedNetInv, allocatedNetRet, 0, rec.maturityDate, rec.status);
      
//       return { 
//         ...rec, 
//         amount: allocatedNetInv, 
//         consolidatedProfit: allocatedNetRet, 
//         currentYearReturns: netCurrRet, 
//         calculatedStatus: rowStatus 
//       };
//     });

//     if (filterValues.status && filterValues.status !== "") {
//       return mapped.filter(item => item.calculatedStatus === filterValues.status);
//     }
//     return mapped;
//   }, [filteredData, filterValues.status]);

//   const chartData = useMemo(() => {
//     if (!activeData.length || !filterValues.selectedYear) return [];
//     return activeData.map((inv) => ({
//       year: filterValues.selectedYear, investId: inv?.investId,
//       consolidatedProfit: getAmount(inv?.consolidatedProfit),
//       investment: getAmount(inv?.amount), investor: inv?.investorId?.name,
//     }));
//   }, [activeData, filterValues.selectedYear]);

//   const displayedCards = useMemo(() => {
//     const search = String(globalFilter || "").toLowerCase();
//     if (!search) return activeData;
//     return activeData.filter((summary) => {
//       return String(summary.yearSummaryId?.year || "").toLowerCase().includes(search) || String(summary.investId || "").toLowerCase().includes(search) || String(summary.investorId?.name || "").toLowerCase().includes(search);
//     });
//   }, [activeData, globalFilter]);

//   // ---------- DOWNLOAD EXPORTS ----------
//   const allRawData = useMemo(() => allFySummary, [allFySummary]);
//   const downloadData = useMemo(() => {
//     if (!filterValues.selectedYear) return [];
//     let data = [...allRawData];
//     data = data.filter((item) => {
//       const originalYear = item?.yearSummaryId?.year;
//       let itemFy = (originalYear === "2020-2021" || originalYear === "2021-2022") ? originalYear : getFinancialYearFromDate(item.date) || originalYear;
//       return itemFy === filterValues.selectedYear;
//     });
//     if (filterValues.investor && filterValues.investor.length > 0) {
//       data = data.filter(p => filterValues.investor.includes(p?.investorId?.name));
//     }
//     return data.map((item) => ({
//       investId: item.investId || '', yearSummaryId: item.yearSummaryId || { year: '' },
//       investorId: item.investorId || { name: '' }, date: item.date || '',
//       amount: getAmount(item.amount), reinvested: item.reinvested ? 'Yes' : 'No',
//       addToPrincipal: item.addToPrincipal ? 'Yes' : 'No', reinvestedAmount: getAmount(item.reinvestedAmount),
//       agreementDate: item.agreementDate || '', lockinYears: item.lockinYears || '',
//       maturityDate: item.maturityDate || '', shareRatio: item.shareRatio || '',
//       currentYearReturns: getAmount(item.currentYearReturns), previousYearDueProfit: getAmount(item.previousYearDueProfit),
//       consolidatedProfit: getAmount(item.consolidatedProfit), returnsOnInvestment: item.returnsOnInvestment || '',
//       calculatedStatus: determineStatus(getAmount(item.amount), getAmount(item.consolidatedProfit), 0, item.maturityDate, item.status),
//       description: item.description || '',
//     }));
//   }, [allRawData, filterValues]);

//   const enhancedTotalsData = useMemo(() => {
//     if (!filterValues.selectedYear) return [];
//     let filteredInvestments = [...allRawData];
//     filteredInvestments = filteredInvestments.filter((item) => {
//       const originalYear = item?.yearSummaryId?.year;
//       let itemFy = (originalYear === "2020-2021" || originalYear === "2021-2022") ? originalYear : getFinancialYearFromDate(item.date) || originalYear;
//       return itemFy === filterValues.selectedYear;
//     });
//     if (filterValues.investor && filterValues.investor.length > 0) {
//       filteredInvestments = filteredInvestments.filter(p => filterValues.investor.includes(p?.investorId?.name));
//     }
//     if (!filteredInvestments.length) return [];
//     const yearStats = calculateNetAmounts(filteredInvestments);
//     const result = yearStats.perInvestmentRows.map(row => ({ ...row, financialYear: filterValues.selectedYear }));
//     result.push({
//       sNo: '', investId: `SUBTOTAL - ${filterValues.selectedYear}`, investorName: '',
//       investmentDate: '', maturityDate: '', netInvestment: yearStats.netInvestment,
//       netReturns: yearStats.netReturns, paidAmount: 0, realInvestmentBeforePaid: 0,
//       realReturnsBeforePaid: 0, status: '', financialYear: filterValues.selectedYear,
//     });
//     return result;
//   }, [allRawData, filterValues]);

//   const enhancedTotalsDownloadColumns = [
//     { header: "S.No", key: "sNo" }, { header: "Investor ID", key: "investId" }, { header: "Investor Name", key: "investorName" },
//     { header: "Financial Year", key: "financialYear" }, { header: "Investment Date", key: "investmentDate" }, { header: "Maturity Date", key: "maturityDate" },
//     { header: "Net Investment (Remaining)", key: "netInvestment" }, { header: "Net Returns (Remaining)", key: "netReturns" },
//     { header: "Paid Amount (Total)", key: "paidAmount" }, { header: "Real Investment Before Paid", key: "realInvestmentBeforePaid" },
//     { header: "Real Returns Before Paid", key: "realReturnsBeforePaid" }, { header: "Status", key: "status" }
//   ];

//   // ---------- CRUD & SYNC LOGIC ----------
//   const handleToggle = (newView) => setView(newView);
//   const applyFilters = (filters) => setFilterValues(filters);
//   const onApplyFilterComp = (filtersFromComp) => applyFilters({ ...filterValues, investor: filtersFromComp?.investor || [] });

//   // ⚡ THE MASTER DATABASE SYNC FUNCTION ⚡
//   const refreshAllData = async () => {
//     setIsSyncing(true);
//     try {
//       await new Promise(resolve => setTimeout(resolve, 800)); // Delay for DB write
//       await API.post('/api/yearly-summary/recompute-all'); // Recalculate Totals
//       await new Promise(resolve => setTimeout(resolve, 800)); // Delay for Math write
      
//       const t = Date.now(); // Cache buster
      
//       const indRes = await API.get(`/individualSummary?_t=${t}`);
//       setAllFySummary(indRes.data);
//       setIndividualSummaryContext(indRes.data);

//       if (selectedInvestorId) {
//         const ysRes = await API.get(`/api/yearly-summary/${selectedInvestorId}?_t=${t}`);
//         setYearlySummaries(ysRes.data);
//         if (filterValues.selectedYear) {
//           const singleRes = await API.get(`/api/yearly-summary/${selectedInvestorId}/${filterValues.selectedYear}?_t=${t}`);
//           setStoredStats(singleRes.data);
//         }
//       }
//     } catch (err) {
//       console.error("Sync Error:", err);
//     }
//     setIsSyncing(false);
//   };

//   const handleAddFySummary = async (summaryData) => {
//     if (isProcessing) return; // Prevent double clicks entirely
//     setIsProcessing(true);
//     setIsSyncing(true);

//     try {
//       const payloadToSave = { ...summaryData };
      
//       // Prevent backend 500 error by deleting auto-fields
//       delete payloadToSave._id;
//       delete payloadToSave.id;
//       delete payloadToSave.customId; 
//       delete payloadToSave.createdAt;
//       delete payloadToSave.updatedAt;
//       delete payloadToSave.__v;

//       Object.keys(payloadToSave).forEach(key => {
//         if (payloadToSave[key] === "") delete payloadToSave[key]; 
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

//       await API.post('/individualSummary', payloadToSave);
//       setShowModal(false);
//       setInfoDialog({ open: true, type: "success", message: "New investment added and totals synced!" });
      
//       // Fetch pure truth from DB to eliminate any ghosts
//       await refreshAllData();
      
//     } catch (error) {
//       console.error("Add Error:", error);
//       const backendError = error.response?.data?.error || error.response?.data?.message || error.message;
//       setInfoDialog({ open: true, type: "error", message: `Backend Error: ${backendError}` });
//     } finally {
//       setIsProcessing(false);
//       setIsSyncing(false);
//     }
//   };

//   const handleEditFySummary = async (updated) => {
//     if (isProcessing) return;
//     setIsProcessing(true);
//     setIsSyncing(true);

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
//         if (payloadToUpdate[key] === "") delete payloadToUpdate[key]; 
//       });

//       await API.put(`/individualSummary/${updated._id}`, payloadToUpdate);
      
//       setEditFySummary(null);
//       setShowModal(false);
//       setInfoDialog({ open: true, type: "success", message: "Investment updated and totals synced!" });

//       // Fetch pure truth from DB
//       await refreshAllData();
      
//     } catch (error) {
//       console.error("Edit Error:", error);
//       const backendError = error.response?.data?.error || error.response?.data?.message || error.message;
//       setInfoDialog({ open: true, type: "error", message: `Backend Error: ${backendError}` });
//     } finally {
//       setIsProcessing(false);
//       setIsSyncing(false);
//     }
//   };

//   const handleEdit = (summary) => {
//     const originalRecord = allFySummary.find(item => item._id === summary._id);
//     setEditFySummary(originalRecord || summary);
//     setShowModal(true);
//   };

//   const handleDeleteClick = (id) => setConfirmDialog({ open: true, projectId: id });

//   const handleDelete = async () => {
//     if (isProcessing) return;
//     setIsProcessing(true);
//     setIsSyncing(true);
    
//     const id = confirmDialog.projectId;
//     setConfirmDialog({ open: false, projectId: null });

//     try {
//       await API.delete(`/individualSummary/${id}`);
//       setInfoDialog({ open: true, type: "success", message: "Summary deleted and totals synced!" });
      
//       await refreshAllData();
//     } catch (err) {
//       console.warn("Delete threw an error, resyncing...", err);
//       await refreshAllData();
//       setInfoDialog({ open: true, type: "success", message: "Screen re-synced." });
//     } finally {
//       setIsProcessing(false);
//       setIsSyncing(false);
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
//           <Button disabled={isSyncing || isProcessing} mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)}>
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

//           <div className="flex items-center gap-2 bg-accent rounded-md px-2 py-1 border">
//             <span className="text-xs font-medium text-muted-foreground">Financial Year:</span>
//             <select className="bg-transparent text-sm focus:outline-none cursor-pointer" value={filterValues.selectedYear} onChange={(e) => setFilterValues({...filterValues, selectedYear: e.target.value})}>
//               {fyOptions.map((fy) => (
//                 <option key={fy} value={fy}>{fy}</option>
//               ))}
//             </select>
//           </div>

//           <FilterComp fields={[{ name: "investor", label: "Investor", type: "multiselect", options: investorOptions.map((m) => m.label) }]} onApplyFilters={onApplyFilterComp} initialValues={filterValues} />
//         </div>
//       </div>

//       <div className="space-y-6 px-6 w-full">
//         <div className="mt-16 space-y-6">
//           <AddIndSummary isOpen={showModal} onClose={() => { setShowModal(false); setEditFySummary(null); setPrefillIndSummary(null); }} onSubmit={handleAddFySummary} onEdit={handleEditFySummary} editIndSummary={editFySummary} prefillIndSummary={prefillIndSummary} />

//           {(isLoadingStats && !storedStats) ? (
//             <div className="text-center py-10 text-muted-foreground">Loading yearly summary...</div>
//           ) : (
//             (() => {
//               const displayStats = storedStats || investorStats;
//               if (!displayStats) return null;
//               return (
//                 <>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     <StatsCard title="Total Principal Invested" value={formatCurrency(displayStats.totalPrincipalInvested ?? displayStats.grossInvestment ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total principal ever invested for the selected year." />
//                     <StatsCard title="Total Gross Returns" value={formatCurrency(displayStats.totalGrossReturns ?? displayStats.grossReturns ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Sum of all consolidated profits for the selected year." />
//                     <StatsCard title="Portfolio Value" value={formatCurrency(displayStats.portfolioValue ?? (displayStats.grossInvestment + displayStats.grossReturns) ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total principal + total returns for the selected year." />
//                   </div>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     <StatsCard title="Principal Withdrawn" value={formatCurrency(displayStats.principalWithdrawn ?? displayStats.paidInvestment ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Principal amount deducted from totals for the selected year." />
//                     <StatsCard title="Returns Withdrawn" value={formatCurrency(displayStats.returnsWithdrawn ?? displayStats.paidReturns ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Returns amount deducted from totals for the selected year." />
//                     <StatsCard title="Total Withdrawn" value={formatCurrency(displayStats.totalWithdrawn ?? displayStats.totalPaid ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total deducted (principal + returns) for the selected year." />
//                   </div>
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                     <StatsCard title="Remaining Principal" value={formatCurrency(displayStats.remainingPrincipal ?? displayStats.netInvestment ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Remaining principal after deductions for the selected year." />
//                     <StatsCard title="Remaining Returns" value={formatCurrency(displayStats.remainingReturns ?? displayStats.netReturns ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Returns still due after payments for the selected year." />
//                     <StatsCard title="Net Outstanding Balance" value={formatCurrency(displayStats.netOutstandingBalance ?? displayStats.netTotal ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Remaining investment + remaining returns for the selected year." />
//                   </div>
//                   <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800 flex items-start gap-2">
//                     <Info className="w-5 h-5 mt-0.5 flex-shrink-0" />
//                     <div><strong>Understanding the numbers:</strong> All figures shown are for the selected financial year only. “Gross Investment” includes all principal contributions. “Paid” shows what has been deducted.</div>
//                   </div>
//                 </>
//               );
//             })()
//           )}

//           {yearlySummaries.length > 0 && (
//             <Card>
//               <CardHeader className="pb-3">
//                 <CardTitle className="text-xl flex items-center gap-2"><Calendar className="w-5 h-5" /> Year‑by‑Year Summary (All Financial Years)</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="overflow-x-auto">
//                   <table className="min-w-full border-collapse border border-gray-200 text-sm">
//                     <thead className="bg-gray-100">
//                       <tr>
//                         <th className="border p-2 text-left">Financial Year</th>
//                         <th className="border p-2 text-left">Total Principal Invested</th>
//                         <th className="border p-2 text-left">Total Gross Returns</th>
//                         <th className="border p-2 text-left">Portfolio Value</th>
//                         <th className="border p-2 text-left">Principal Withdrawn</th>
//                         <th className="border p-2 text-left">Returns Withdrawn</th>
//                         <th className="border p-2 text-left">Total Withdrawn</th>
//                         <th className="border p-2 text-left">Remaining Principal</th>
//                         <th className="border p-2 text-left">Remaining Returns</th>
//                         <th className="border p-2 text-left">Net Outstanding Balance</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {yearlySummaries.map((row, idx) => (
//                         <tr key={idx} className="hover:bg-gray-50">
//                           <td className="border p-2 font-medium">{row.year}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.totalPrincipalInvested)}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.totalGrossReturns)}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.portfolioValue)}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.principalWithdrawn)}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.returnsWithdrawn)}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.totalWithdrawn)}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.remainingPrincipal)}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.remainingReturns)}</td>
//                           <td className="border p-2 text-right">{formatCurrency(row.netOutstandingBalance)}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </CardContent>
//             </Card>
//           )}

//           <div className="flex items-center gap-3">
//             <ReportDownloader data={downloadData} title={`Investment Report (${filterValues.selectedYear})`} columns={downloadColumns} buttonText="Download Full Report" icon={<FileSpreadsheet size={18} />} className="bg-black text-white hover:bg-zinc-800 transition-colors" />
//             <ReportDownloader data={enhancedTotalsData} title={`Investment Summary - Totals Per ID (${filterValues.selectedYear})`} columns={enhancedTotalsDownloadColumns} buttonText="Download Totals By Investment" icon={<FileDown size={18} />} className="bg-black text-white hover:bg-zinc-800 transition-colors" />
//           </div>

//           {filterValues.selectedYear && chartData.length > 0 && (
//             <div>
//               <BarChartOverview title={`Investment Analysis — ${filterValues.selectedYear}`} data={chartData} xAxisKey="investId" barKeys={[{ key: "investment", color: "#000000", name: "Investment (Net)" }, { key: "consolidatedProfit", color: "#E53935", name: "Returns (Net)" }]} extraTooltipFields={["investor"]} />
//             </div>
//           )}

//           {view === "table" && (<div><DataTable data={activeData} columns={fySummaryColumns} globalFilter={globalFilter} onGlobalFilterChange={setGlobalFilter} onRowClick={() => {}} /></div>)}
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
//                         <Button variant="ghost" size="sm" onClick={() => handleEdit(summary)} title="Edit summary"><Edit className="w-4 h-4" /></Button>
//                         <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(summary._id)} className="text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
//                       </div>
//                     </div>
//                   </CardHeader>
//                   <CardContent className="space-y-4">
//                     <p className="text-sm text-muted-foreground line-clamp-2">{summary.description}</p>
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Financial Year:</span><span className="font-medium text-foreground"> {summary?.yearSummaryId?.year}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Investment Id:</span><span className="font-medium text-foreground"> {summary?.investId}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Date of Investment:</span><span className="font-medium text-foreground"> {formatDate(summary?.date)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Investment Amount (Net):</span><span className="font-medium text-foreground"> {formatCurrency(summary?.amount)} </span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Date of Agreement:</span><span className="font-medium text-foreground"> {formatDate(summary?.agreementDate)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Lockin Years:</span><span className="font-medium text-foreground"> {summary?.lockinYears}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Maturity Date:</span><span className="font-medium text-foreground"> {formatDate(summary?.maturityDate)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Share Ratio:</span><span className="font-medium text-foreground"> {summary.shareRatio} % </span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Current Year Returns (Net):</span><span className="font-medium text-foreground"> {formatCurrency(summary.currentYearReturns)} </span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Previous Year Due Profit:</span><span className="font-medium text-foreground"> {formatCurrency(summary.previousYearDueProfit)} </span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Consolidated Profit (Net):</span><span className="font-medium text-foreground"> {formatCurrency(summary.consolidatedProfit)} </span></div>
//                       <div className="flex items-center gap-2 text-blue-600 font-semibold"><Plus className="w-4 h-4" /><span>Added to Principal:</span><span>{formatCurrency(summary.reinvestedAmount)}</span></div>
//                       <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Returns on Investment:</span><span className="font-medium text-foreground"> {summary.returnsOnInvestment} % </span></div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           )}
//         </div>

//         <AlertDialog open={confirmDialog.open} onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}>
//           <AlertDialogContent>
//             <AlertDialogHeader>
//               <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//               <AlertDialogDescription>This action cannot be undone. Do you really want to delete this summary?</AlertDialogDescription>
//             </AlertDialogHeader>
//             <AlertDialogFooter>
//               <AlertDialogCancel>Cancel</AlertDialogCancel>
//               <AlertDialogAction onClick={handleDelete}>Yes, Delete</AlertDialogAction>
//             </AlertDialogFooter>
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

// export default IndividualSummarySingleYear;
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
  Info,
  Calendar,
  Loader2,
  ArrowRight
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

function IndividualSummarySingleYear() {
  const navigate = useNavigate();
  const location = useLocation();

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
    { accessorKey: "amount", header: "Investment Amount (Net)", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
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

  const downloadColumns = fySummaryColumns.filter((col) => col.accessorKey).map((col) => {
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
  const [fyOptions, setFyOptions] = useState([]);
  const [investorStats, setInvestorStats] = useState(null); 
  const [view, setView] = useState("card");
  const [globalFilter, setGlobalFilter] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editFySummary, setEditFySummary] = useState(null);
  const [prefillIndSummary, setPrefillIndSummary] = useState(null);

  const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });

  const [filterValues, setFilterValues] = useState({ selectedYear: "", investor: [], status: "" });

  const [storedStats, setStoredStats] = useState(null);       
  const [yearlySummaries, setYearlySummaries] = useState([]); 
  const [selectedInvestorId, setSelectedInvestorId] = useState(null);
  const [isLoadingStats, setIsLoadingStats] = useState(false);
  
  const [isSyncing, setIsSyncing] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false); // Prevents Double Clicks

  // ---------- INITIAL DATA FETCH ----------
  useEffect(() => {
    const allData = individualSummaryContext || [];
    setAllFySummary(allData);
    fetchOptions();
  }, [individualSummaryContext, investorContext, summaryContext]);

  const fetchOptions = () => {
    setInvestorOptions((investorContext || []).map((inv) => ({ value: inv?._id, label: inv?.name })));
    setFOptions((summaryContext || []).map((s) => ({ value: s?._id, label: s?.year })));
    const fyLabels = (summaryContext || [])
      .map((s) => s?.year).filter(Boolean)
      .sort((a, b) => (parseInt(String(b).split("-")[0]) || 0) - (parseInt(String(a).split("-")[0]) || 0));
    setFyOptions(fyLabels);

    // 🔥 MODIFIED: Read year passed from Full Year Summary
    const passedYear = location.state?.selectedYear;
    
    if (passedYear && !filterValues.selectedYear) {
      setFilterValues(prev => ({ ...prev, selectedYear: passedYear }));
    } else if (fyLabels.length && !filterValues.selectedYear) {
      setFilterValues(prev => ({ ...prev, selectedYear: fyLabels[0] }));
    }
  };

  // API FETCH FOR SELECTED INVESTOR'S YEARLY DATA
  useEffect(() => {
    if (filterValues.investor && filterValues.investor.length === 1) {
      const selectedName = filterValues.investor[0];
      const investor = investorOptions.find(opt => opt.label === selectedName);
      setSelectedInvestorId(investor ? investor.value : null);
    } else {
      setSelectedInvestorId(null);
    }
  }, [filterValues.investor, investorOptions]);

  useEffect(() => {
    if (selectedInvestorId && filterValues.selectedYear) {
      setIsLoadingStats(true);
      API.get(`/api/yearly-summary/${selectedInvestorId}/${filterValues.selectedYear}?_t=${Date.now()}`)
        .then(res => { setStoredStats(res.data); setIsLoadingStats(false); })
        .catch(err => { setStoredStats(null); setIsLoadingStats(false); });
    } else {
      setStoredStats(null);
    }
  }, [selectedInvestorId, filterValues.selectedYear]);

  useEffect(() => {
    if (selectedInvestorId) {
      API.get(`/api/yearly-summary/${selectedInvestorId}?_t=${Date.now()}`)
        .then(res => setYearlySummaries(res.data))
        .catch(err => console.error(err));
    } else {
      setYearlySummaries([]);
    }
  }, [selectedInvestorId]);

  // ---------- DATA PROCESSING ----------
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

    const resultRows = [];
    let serialNumber = 1;
    let totalGrossInv = 0, totalGrossRet = 0, totalPaidInv = 0, totalPaidRet = 0, totalNetInv = 0, totalNetRet = 0;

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
      grossInvestment: totalGrossInv, grossReturns: totalGrossRet, paidInvestment: totalPaidInv,
      paidReturns: totalPaidRet, totalPaid: totalPaidInv + totalPaidRet, netInvestment: totalNetInv,
      netReturns: totalNetRet, netTotal: totalNetInv + totalNetRet, perInvestmentRows: resultRows,
    };
  };

  const filteredData = useMemo(() => {
    if (!allFySummary.length || !filterValues.selectedYear) return [];
    
    // GHOST DESTROYER: Removes exact duplicates by Database ID just in case
    const uniqueMap = new Map();
    allFySummary.forEach(item => {
      if (item && item._id) uniqueMap.set(item._id, item);
    });
    
    let filtered = Array.from(uniqueMap.values());

    filtered = filtered.filter((item) => {
      const originalYear = item?.yearSummaryId?.year;
      let itemFy = (originalYear === "2020-2021" || originalYear === "2021-2022") ? originalYear : getFinancialYearFromDate(item.date) || originalYear;
      return itemFy === filterValues.selectedYear;
    });

    if (filterValues.investor && filterValues.investor.length > 0) {
      filtered = filtered.filter(p => filterValues.investor.includes(p?.investorId?.name));
    }
    return filtered;
  }, [allFySummary, filterValues]);

  const computedStats = useMemo(() => {
    if (!filteredData.length) {
      return { grossInvestment: 0, grossReturns: 0, paidInvestment: 0, paidReturns: 0, totalPaid: 0, netInvestment: 0, netReturns: 0, netTotal: 0, perInvestmentRows: [] };
    }
    return calculateNetAmounts(filteredData);
  }, [filteredData]);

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

  // 🔥 CRITICAL FIX: STRICT 1-TO-1 MAPPING
  // Removed the "idMap proportional split loop". Now it displays EXACTLY what the DB gives it.
  const activeData = useMemo(() => {
    if (!filteredData.length) return [];
    
    const mapped = filteredData.map(rec => {
      let allocatedNetInv = getAmount(rec.amount);
      let allocatedNetRet = getAmount(rec.consolidatedProfit);
      
      const shouldDeduct = rec.deductFromTotal !== false;
      const paidRetRow = (checkBoolean(rec.status) && shouldDeduct) ? getAmount(rec.paidReturnsAmount) : 0;
      const netCurrRet = Math.max(0, getAmount(rec.currentYearReturns) - paidRetRow);
      
      const rowStatus = determineStatus(allocatedNetInv, allocatedNetRet, 0, rec.maturityDate, rec.status);
      
      return { 
        ...rec, 
        amount: allocatedNetInv, 
        consolidatedProfit: allocatedNetRet, 
        currentYearReturns: netCurrRet, 
        calculatedStatus: rowStatus 
      };
    });

    if (filterValues.status && filterValues.status !== "") {
      return mapped.filter(item => item.calculatedStatus === filterValues.status);
    }
    return mapped;
  }, [filteredData, filterValues.status]);

  const chartData = useMemo(() => {
    if (!activeData.length || !filterValues.selectedYear) return [];
    return activeData.map((inv) => ({
      year: filterValues.selectedYear, investId: inv?.investId,
      consolidatedProfit: getAmount(inv?.consolidatedProfit),
      investment: getAmount(inv?.amount), investor: inv?.investorId?.name,
    }));
  }, [activeData, filterValues.selectedYear]);

  const displayedCards = useMemo(() => {
    const search = String(globalFilter || "").toLowerCase();
    if (!search) return activeData;
    return activeData.filter((summary) => {
      return String(summary.yearSummaryId?.year || "").toLowerCase().includes(search) || String(summary.investId || "").toLowerCase().includes(search) || String(summary.investorId?.name || "").toLowerCase().includes(search);
    });
  }, [activeData, globalFilter]);

  // ---------- DOWNLOAD EXPORTS ----------
  const allRawData = useMemo(() => allFySummary, [allFySummary]);
  const downloadData = useMemo(() => {
    if (!filterValues.selectedYear) return [];
    let data = [...allRawData];
    data = data.filter((item) => {
      const originalYear = item?.yearSummaryId?.year;
      let itemFy = (originalYear === "2020-2021" || originalYear === "2021-2022") ? originalYear : getFinancialYearFromDate(item.date) || originalYear;
      return itemFy === filterValues.selectedYear;
    });
    if (filterValues.investor && filterValues.investor.length > 0) {
      data = data.filter(p => filterValues.investor.includes(p?.investorId?.name));
    }
    return data.map((item) => ({
      investId: item.investId || '', yearSummaryId: item.yearSummaryId || { year: '' },
      investorId: item.investorId || { name: '' }, date: item.date || '',
      amount: getAmount(item.amount), reinvested: item.reinvested ? 'Yes' : 'No',
      addToPrincipal: item.addToPrincipal ? 'Yes' : 'No', reinvestedAmount: getAmount(item.reinvestedAmount),
      agreementDate: item.agreementDate || '', lockinYears: item.lockinYears || '',
      maturityDate: item.maturityDate || '', shareRatio: item.shareRatio || '',
      currentYearReturns: getAmount(item.currentYearReturns), previousYearDueProfit: getAmount(item.previousYearDueProfit),
      consolidatedProfit: getAmount(item.consolidatedProfit), returnsOnInvestment: item.returnsOnInvestment || '',
      calculatedStatus: determineStatus(getAmount(item.amount), getAmount(item.consolidatedProfit), 0, item.maturityDate, item.status),
      description: item.description || '',
    }));
  }, [allRawData, filterValues]);

  const enhancedTotalsData = useMemo(() => {
    if (!filterValues.selectedYear) return [];
    let filteredInvestments = [...allRawData];
    filteredInvestments = filteredInvestments.filter((item) => {
      const originalYear = item?.yearSummaryId?.year;
      let itemFy = (originalYear === "2020-2021" || originalYear === "2021-2022") ? originalYear : getFinancialYearFromDate(item.date) || originalYear;
      return itemFy === filterValues.selectedYear;
    });
    if (filterValues.investor && filterValues.investor.length > 0) {
      filteredInvestments = filteredInvestments.filter(p => filterValues.investor.includes(p?.investorId?.name));
    }
    if (!filteredInvestments.length) return [];
    const yearStats = calculateNetAmounts(filteredInvestments);
    const result = yearStats.perInvestmentRows.map(row => ({ ...row, financialYear: filterValues.selectedYear }));
    result.push({
      sNo: '', investId: `SUBTOTAL - ${filterValues.selectedYear}`, investorName: '',
      investmentDate: '', maturityDate: '', netInvestment: yearStats.netInvestment,
      netReturns: yearStats.netReturns, paidAmount: 0, realInvestmentBeforePaid: 0,
      realReturnsBeforePaid: 0, status: '', financialYear: filterValues.selectedYear,
    });
    return result;
  }, [allRawData, filterValues]);

  const enhancedTotalsDownloadColumns = [
    { header: "S.No", key: "sNo" }, { header: "Investor ID", key: "investId" }, { header: "Investor Name", key: "investorName" },
    { header: "Financial Year", key: "financialYear" }, { header: "Investment Date", key: "investmentDate" }, { header: "Maturity Date", key: "maturityDate" },
    { header: "Net Investment (Remaining)", key: "netInvestment" }, { header: "Net Returns (Remaining)", key: "netReturns" },
    { header: "Paid Amount (Total)", key: "paidAmount" }, { header: "Real Investment Before Paid", key: "realInvestmentBeforePaid" },
    { header: "Real Returns Before Paid", key: "realReturnsBeforePaid" }, { header: "Status", key: "status" }
  ];

  // ---------- DYNAMIC YEAR OPTIONS BASED ON SELECTED INVESTORS ----------
  const filteredYearOptions = useMemo(() => {
    // If no investor is selected, show all available years
    if (!filterValues.investor || filterValues.investor.length === 0) {
      return fyOptions;
    }

    // Get all records that match at least one selected investor
    const matchingRecords = allFySummary.filter(record => {
      const investorName = record?.investorId?.name;
      return investorName && filterValues.investor.includes(investorName);
    });

    // Extract unique financial years from those records
    const yearsSet = new Set();
    matchingRecords.forEach(record => {
      const originalYear = record?.yearSummaryId?.year;
      let itemFy = (originalYear === "2020-2021" || originalYear === "2021-2022")
        ? originalYear
        : getFinancialYearFromDate(record.date) || originalYear;
      if (itemFy) yearsSet.add(itemFy);
    });

    // Convert to sorted array (descending)
    return Array.from(yearsSet).sort((a, b) => {
      const aStart = parseInt(a.split('-')[0]) || 0;
      const bStart = parseInt(b.split('-')[0]) || 0;
      return bStart - aStart;
    });
  }, [filterValues.investor, allFySummary, fyOptions]);

  // Reset selected year when filteredYearOptions changes and current year is no longer valid
  useEffect(() => {
    if (filteredYearOptions.length > 0 && filterValues.selectedYear) {
      if (!filteredYearOptions.includes(filterValues.selectedYear)) {
        // Current year no longer valid – set to first available year
        setFilterValues(prev => ({ ...prev, selectedYear: filteredYearOptions[0] }));
      }
    } else if (filteredYearOptions.length > 0 && !filterValues.selectedYear) {
      // No year selected yet – set default
      setFilterValues(prev => ({ ...prev, selectedYear: filteredYearOptions[0] }));
    }
  }, [filteredYearOptions, filterValues.selectedYear]);

  // ---------- CRUD & SYNC LOGIC ----------
  const handleToggle = (newView) => setView(newView);
  const applyFilters = (filters) => setFilterValues(filters);
  const onApplyFilterComp = (filtersFromComp) => applyFilters({ ...filterValues, investor: filtersFromComp?.investor || [] });

  // ⚡ THE MASTER DATABASE SYNC FUNCTION ⚡
  const refreshAllData = async () => {
    setIsSyncing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800)); // Delay for DB write
      await API.post('/api/yearly-summary/recompute-all'); // Recalculate Totals
      await new Promise(resolve => setTimeout(resolve, 800)); // Delay for Math write
      
      const t = Date.now(); // Cache buster
      
      const indRes = await API.get(`/individualSummary?_t=${t}`);
      setAllFySummary(indRes.data);
      setIndividualSummaryContext(indRes.data);

      if (selectedInvestorId) {
        const ysRes = await API.get(`/api/yearly-summary/${selectedInvestorId}?_t=${t}`);
        setYearlySummaries(ysRes.data);
        if (filterValues.selectedYear) {
          const singleRes = await API.get(`/api/yearly-summary/${selectedInvestorId}/${filterValues.selectedYear}?_t=${t}`);
          setStoredStats(singleRes.data);
        }
      }
    } catch (err) {
      console.error("Sync Error:", err);
    }
    setIsSyncing(false);
  };

  const handleAddFySummary = async (summaryData) => {
    if (isProcessing) return; // Prevent double clicks entirely
    setIsProcessing(true);
    setIsSyncing(true);

    try {
      const payloadToSave = { ...summaryData };
      
      // Prevent backend 500 error by deleting auto-fields
      delete payloadToSave._id;
      delete payloadToSave.id;
      delete payloadToSave.customId; 
      delete payloadToSave.createdAt;
      delete payloadToSave.updatedAt;
      delete payloadToSave.__v;

      Object.keys(payloadToSave).forEach(key => {
        if (payloadToSave[key] === "") delete payloadToSave[key]; 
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

      await API.post('/individualSummary', payloadToSave);
      setShowModal(false);
      setInfoDialog({ open: true, type: "success", message: "New investment added and totals synced!" });
      
      // Fetch pure truth from DB to eliminate any ghosts
      await refreshAllData();
      
    } catch (error) {
      console.error("Add Error:", error);
      const backendError = error.response?.data?.error || error.response?.data?.message || error.message;
      setInfoDialog({ open: true, type: "error", message: `Backend Error: ${backendError}` });
    } finally {
      setIsProcessing(false);
      setIsSyncing(false);
    }
  };

  const handleEditFySummary = async (updated) => {
    if (isProcessing) return;
    setIsProcessing(true);
    setIsSyncing(true);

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
        if (payloadToUpdate[key] === "") delete payloadToUpdate[key]; 
      });

      await API.put(`/individualSummary/${updated._id}`, payloadToUpdate);
      
      setEditFySummary(null);
      setShowModal(false);
      setInfoDialog({ open: true, type: "success", message: "Investment updated and totals synced!" });

      // Fetch pure truth from DB
      await refreshAllData();
      
    } catch (error) {
      console.error("Edit Error:", error);
      const backendError = error.response?.data?.error || error.response?.data?.message || error.message;
      setInfoDialog({ open: true, type: "error", message: `Backend Error: ${backendError}` });
    } finally {
      setIsProcessing(false);
      setIsSyncing(false);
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
    setIsSyncing(true);
    
    const id = confirmDialog.projectId;
    setConfirmDialog({ open: false, projectId: null });

    try {
      await API.delete(`/individualSummary/${id}`);
      setInfoDialog({ open: true, type: "success", message: "Summary deleted and totals synced!" });
      
      await refreshAllData();
    } catch (err) {
      console.warn("Delete threw an error, resyncing...", err);
      await refreshAllData();
      setInfoDialog({ open: true, type: "success", message: "Screen re-synced." });
    } finally {
      setIsProcessing(false);
      setIsSyncing(false);
    }
  };

  // ---------- RENDER ----------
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
          <Button disabled={isSyncing || isProcessing} mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)}>
            <Plus className="w-4 h-4 mr-2" /> New Individual Summary
          </Button>

          <select className="bg-accent rounded-md px-2 py-1 border text-sm focus:outline-none cursor-pointer text-muted-foreground font-medium" value={filterValues.status} onChange={(e) => setFilterValues({...filterValues, status: e.target.value})}>
            <option value="">Status: All</option>
            <option value="Active">Active</option>
            <option value="Partially Paid Active">Partially Paid Active</option>
            <option value="Partially Paid Matured">Partially Paid Matured</option>
            <option value="Matured">Matured</option>
            <option value="Settled">Settled / Closed</option>
          </select>

          {/* 🔥 MODIFIED ROUTING DROPDOWN FOR SINGLE YEAR PAGE — NOW USES filteredYearOptions */}
          <div className="flex items-center gap-2 bg-accent rounded-md px-2 py-1 border">
            <span className="text-xs font-medium text-muted-foreground">Financial Year:</span>
            <select 
              className="bg-transparent text-sm focus:outline-none cursor-pointer" 
              value={filterValues.selectedYear} 
              onChange={(e) => {
                if (e.target.value === "ALL_YEARS") {
                  // Navigate back to the Full Year page
                  navigate("/full-portfolio"); 
                } else {
                  setFilterValues({...filterValues, selectedYear: e.target.value})
                }
              }}
            >
              <option value="ALL_YEARS" className="font-bold text-blue-600 bg-blue-50">All Years (Full Summary)</option>
              {filteredYearOptions.map((fy) => (
                <option key={fy} value={fy}>{fy}</option>
              ))}
            </select>
          </div>

          <FilterComp fields={[{ name: "investor", label: "Investor", type: "multiselect", options: investorOptions.map((m) => m.label) }]} onApplyFilters={onApplyFilterComp} initialValues={filterValues} />
        </div>
      </div>

      <div className="space-y-6 px-6 w-full">
        <div className="mt-16 space-y-6">
          <AddIndSummary isOpen={showModal} onClose={() => { setShowModal(false); setEditFySummary(null); setPrefillIndSummary(null); }} onSubmit={handleAddFySummary} onEdit={handleEditFySummary} editIndSummary={editFySummary} prefillIndSummary={prefillIndSummary} />

          {(isLoadingStats && !storedStats) ? (
            <div className="text-center py-10 text-muted-foreground">Loading yearly summary...</div>
          ) : (
            (() => {
              const displayStats = storedStats || investorStats;
              if (!displayStats) return null;
              return (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatsCard title="Total Principal Invested" value={formatCurrency(displayStats.totalPrincipalInvested ?? displayStats.grossInvestment ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total principal ever invested for the selected year." />
                    <StatsCard title="Total Gross Returns" value={formatCurrency(displayStats.totalGrossReturns ?? displayStats.grossReturns ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Sum of all consolidated profits for the selected year." />
                    <StatsCard title="Portfolio Value" value={formatCurrency(displayStats.portfolioValue ?? (displayStats.grossInvestment + displayStats.grossReturns) ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total principal + total returns for the selected year." />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatsCard title="Principal Withdrawn" value={formatCurrency(displayStats.principalWithdrawn ?? displayStats.paidInvestment ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Principal amount deducted from totals for the selected year." />
                    <StatsCard title="Returns Withdrawn" value={formatCurrency(displayStats.returnsWithdrawn ?? displayStats.paidReturns ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Returns amount deducted from totals for the selected year." />
                    <StatsCard title="Total Withdrawn" value={formatCurrency(displayStats.totalWithdrawn ?? displayStats.totalPaid ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Total deducted (principal + returns) for the selected year." />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatsCard title="Remaining Principal" value={formatCurrency(displayStats.remainingPrincipal ?? displayStats.netInvestment ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Remaining principal after deductions for the selected year." />
                    <StatsCard title="Remaining Returns" value={formatCurrency(displayStats.remainingReturns ?? displayStats.netReturns ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Returns still due after payments for the selected year." />
                    <StatsCard title="Net Outstanding Balance" value={formatCurrency(displayStats.netOutstandingBalance ?? displayStats.netTotal ?? 0)} icon={<ReceiptIndianRupee className="w-5 h-5" />} description="Remaining investment + remaining returns for the selected year." />
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800 flex items-start gap-2">
                    <Info className="w-5 h-5 mt-0.5 flex-shrink-0" />
                    <div><strong>Understanding the numbers:</strong> All figures shown are for the selected financial year only. “Gross Investment” includes all principal contributions. “Paid” shows what has been deducted.</div>
                  </div>
                </>
              );
            })()
          )}

          {yearlySummaries.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-xl flex items-center gap-2"><Calendar className="w-5 h-5" /> Year‑by‑Year Summary (All Financial Years)</CardTitle>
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
                      {yearlySummaries.map((row, idx) => (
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

          <div className="flex items-center gap-3">
            <ReportDownloader data={downloadData} title={`Investment Report (${filterValues.selectedYear})`} columns={downloadColumns} buttonText="Download Full Report" icon={<FileSpreadsheet size={18} />} className="bg-black text-white hover:bg-zinc-800 transition-colors" />
            <ReportDownloader data={enhancedTotalsData} title={`Investment Summary - Totals Per ID (${filterValues.selectedYear})`} columns={enhancedTotalsDownloadColumns} buttonText="Download Totals By Investment" icon={<FileDown size={18} />} className="bg-black text-white hover:bg-zinc-800 transition-colors" />
          </div>

          {filterValues.selectedYear && chartData.length > 0 && (
            <div>
              <BarChartOverview title={`Investment Analysis — ${filterValues.selectedYear}`} data={chartData} xAxisKey="investId" barKeys={[{ key: "investment", color: "#000000", name: "Investment (Net)" }, { key: "consolidatedProfit", color: "#E53935", name: "Returns (Net)" }]} extraTooltipFields={["investor"]} />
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
                        <span className={`px-2 py-0.5 mt-2 inline-block rounded-full text-xs font-semibold ${summary.calculatedStatus === 'Active' ? 'bg-green-100 text-green-800' : ''} ${summary.calculatedStatus === 'Matured' ? 'bg-yellow-100 text-yellow-800' : ''} ${String(summary.calculatedStatus || '').includes('Partially') ? 'bg-blue-100 text-blue-800' : ''} ${summary.calculatedStatus === 'Settled' ? 'bg-gray-100 text-gray-800' : ''}`}>{summary.calculatedStatus}</span>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(summary)} title="Edit summary"><Edit className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(summary._id)} className="text-destructive hover:text-destructive"><Trash2 className="w-4 h-4" /></Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">{summary.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Financial Year:</span><span className="font-medium text-foreground"> {summary?.yearSummaryId?.year}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Investment Id:</span><span className="font-medium text-foreground"> {summary?.investId}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Date of Investment:</span><span className="font-medium text-foreground"> {formatDate(summary?.date)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Investment Amount (Net):</span><span className="font-medium text-foreground"> {formatCurrency(summary?.amount)} </span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Date of Agreement:</span><span className="font-medium text-foreground"> {formatDate(summary?.agreementDate)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Lockin Years:</span><span className="font-medium text-foreground"> {summary?.lockinYears}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><Tags className="w-4 h-4" /><span>Maturity Date:</span><span className="font-medium text-foreground"> {formatDate(summary?.maturityDate)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Share Ratio:</span><span className="font-medium text-foreground"> {summary.shareRatio} % </span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Current Year Returns (Net):</span><span className="font-medium text-foreground"> {formatCurrency(summary.currentYearReturns)} </span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Previous Year Due Profit:</span><span className="font-medium text-foreground"> {formatCurrency(summary.previousYearDueProfit)} </span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Consolidated Profit (Net):</span><span className="font-medium text-foreground"> {formatCurrency(summary.consolidatedProfit)} </span></div>
                      <div className="flex items-center gap-2 text-blue-600 font-semibold"><Plus className="w-4 h-4" /><span>Added to Principal:</span><span>{formatCurrency(summary.reinvestedAmount)}</span></div>
                      <div className="flex items-center gap-2 text-muted-foreground"><ReceiptIndianRupee className="w-4 h-4" /><span>Returns on Investment:</span><span className="font-medium text-foreground"> {summary.returnsOnInvestment} % </span></div>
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
              <AlertDialogDescription>This action cannot be undone. Do you really want to delete this summary?</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>Yes, Delete</AlertDialogAction>
            </AlertDialogFooter>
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

export default IndividualSummarySingleYear;