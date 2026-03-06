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
//   FileDown 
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
// } from "@/components/ui/dialog"
// import FilterComp from "../../components/filter/FilterComp";
// import BarChartOverview from "../../components/dashboard/BarCharOverview";

// function IndvidualSummary() {
  
//   // --- HELPER: Check Boolean ---
//   const checkBoolean = (value) => {
//     if (value === true || value === "true" || value === "Yes" || value === 1) return true;
//     return false;
//   };

//   // --- COLUMNS ---
//   const fySummaryColumns = [
//     {
//       id: "actions",
//       header: "Actions",
//       cell: ({ row }) => (
//         <div className="flex gap-2">
//           <Button
//             size="icon"
//             variant="default"
//             onClick={(e) => {
//               e.stopPropagation();
//               handleEdit(row.original);
//             }}
//           >
//             <Edit className="w-4 h-4" />
//           </Button>
//           <Button
//             size="icon"
//             variant="destructive"
//             onClick={(e) => {
//               e.stopPropagation();
//               handleDeleteClick(row.original._id);
//             }}
//           >
//             <Trash2 className="w-4 h-4" />
//           </Button>
//         </div>
//       ),
//     },
//     { accessorKey: "investId", header: "Investment ID" },
//     {
//       accessorKey: "yearSummaryId",
//       header: "Summary title",
//       cell: (info) => info.getValue()?.year || "N/A",
//     },
//     {
//       accessorKey: "investorId",
//       header: "Investor",
//       cell: (info) => info.getValue()?.name || "N/A",
//     },
//     {
//       accessorKey: "date",
//       header: "Investment Date",
//       cell: (info) => {
//         const val = info.getValue();
//         if (!val) return "N/A";
//         const d = new Date(val);
//         return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//       },
//     },
//     {
//         accessorKey: "reinvested",
//         header: "Reinvested",
//         cell: (info) => checkBoolean(info.getValue()) ? "Yes" : "No",
//     },
//     {
//       accessorKey: "agreementDate",
//       header: "Agreement Date",
//       cell: (info) => {
//         const val = info.getValue();
//         if (!val) return "N/A";
//         const d = new Date(val);
//         return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//       },
//     },
//     {
//       accessorKey: "amount",
//       header: "Investment Amount",
//       cell: (info) => formatCurrency(info.getValue()) || "N/A",
//     },
//     { accessorKey: "lockinYears", header: "Lockin Years" },
//     {
//       accessorKey: "maturityDate",
//       header: "Maturity Date",
//       cell: (info) => {
//         const val = info.getValue();
//         if (!val) return "N/A";
//         const d = new Date(val);
//         return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//       },
//     },
//     {
//       accessorKey: "shareRatio",
//       header: "Share Ratio",
//       cell: (info) => `${info.getValue()} %`,
//     },
//     {
//       accessorKey: "currentYearReturns",
//       header: "Current Year Returns",
//       cell: (info) => formatCurrency(info.getValue()) || "N/A",
//     },
//     {
//       accessorKey: "previousYearDueProfit",
//       header: "Previous Year Due Profit",
//       cell: (info) => formatCurrency(info.getValue()) || "N/A",
//     },
//     {
//       accessorKey: "consolidatedProfit",
//       header: "Consolidated Profit",
//       cell: (info) => formatCurrency(info.getValue()) || "N/A",
//     },
//     {
//       accessorKey: "returnsOnInvestment",
//       header: "Returns On Investment",
//       cell: (info) => `${info.getValue()} %`,
//     },
//     {
//       accessorKey: "description",
//       header: "Description",
//       cell: (info) => info.getValue()?.toString().slice(0, 50) || "-",
//     },
//   ];

//   // ✅ SAFE COLUMNS for ReportDownloader (No Buttons)
//   const downloadColumns = fySummaryColumns
//     .filter((col) => col.accessorKey)
//     .map((col) => {
//       let key = col.accessorKey;
//       if (key === "yearSummaryId") key = "yearSummaryId.year";
//       if (key === "investorId") key = "investorId.name";
//       const dateKeys = ["date", "agreementDate", "maturityDate"];
//       return {
//         header: col.header || col.id || key,
//         key,
//         type: dateKeys.includes(col.accessorKey) ? "date" : undefined,
//       };
//     });

//   // Add explicit columns for addToPrincipal and reinvestedAmount to the full report
//   downloadColumns.push({ header: "Add To Principal", key: "addToPrincipal" });
//   downloadColumns.push({ header: "Add To Principal Amount", key: "reinvestedAmount" });

//   // --- STATE ---
//   const { individualSummaryContext, setIndividualSummaryContext, investorContext, summaryContext } = useData();
//   const [fySummary, setFySummary] = useState([]); 
//   const [allFySummary, setAllFySummary] = useState([]); 
//   const [investorOptions, setInvestorOptions] = useState([]);
//   const [fOptions, setFOptions] = useState([]);
//   const [fyOptions, setFyOptions] = useState([]);
//   const [investorStats, setInvestorStats] = useState(null);
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [showModal, setShowModal] = useState(false);
//   const [editFySummary, setEditFySummary] = useState(null);
//   const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
//   const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });
  
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Filter State
//   const [filterValues, setFilterValues] = useState({ 
//     startFy: "", 
//     endFy: "", 
//     investor: [] 
//   });

//   // --- 1. FULL REPORT DATA (All Rows) ---
//   const downloadData = useMemo(() => {
//     if (!fySummary || fySummary.length === 0) return [];

//     const isTrue = (val) => {
//        if (val === true || val === 1) return true;
//        if (typeof val === "string") {
//           const cleanVal = val.trim().toLowerCase(); 
//           return cleanVal === "true" || cleanVal === "yes";
//        }
//        return false;
//     };

//     const getAmount = (val) => {
//        if (typeof val === 'number') return val;
//        if (!val) return 0;
//        return Number(String(val).replace(/,/g, '')) || 0;
//     };

//     let totalAdditions = 0;
//     const totalInvestment = fySummary.reduce((sum, item) => {
//       const val = getAmount(item.amount);
//       const isReinvested = isTrue(item.reinvested);
//       const isAddToPrincipal = isTrue(item.addToPrincipal);
//       const reinvAmt = getAmount(item.reinvestedAmount);

//       if (!isReinvested) return sum + val;
//       if (isReinvested && isAddToPrincipal) {
//         totalAdditions += reinvAmt;
//         return sum + reinvAmt;
//       }
//       return sum;
//     }, 0);

//     const totalReturns = fySummary.reduce((sum, item) => sum + getAmount(item.consolidatedProfit), 0);
//     const totalCurrentReturns = fySummary.reduce((sum, item) => sum + getAmount(item.currentYearReturns), 0);

//     const totalRow = {
//       investId: "TOTALS",
//       yearSummaryId: { year: "" },
//       investorId: { name: "" },
//       date: "",
//       amount: totalInvestment,
//       reinvested: "",
//       addToPrincipal: "",
//       reinvestedAmount: totalAdditions,
//       agreementDate: "",
//       lockinYears: "",
//       maturityDate: "",
//       shareRatio: "",
//       currentYearReturns: totalCurrentReturns,
//       previousYearDueProfit: "",
//       consolidatedProfit: totalReturns,
//       returnsOnInvestment: ""
//     };

//     return [...fySummary, totalRow];
//   }, [fySummary]);

//   // --- ✅ 2. TOTALS PER INVESTMENT ID (Grouped & Fixed) ---
//   const totalsByInvestment = useMemo(() => {
//     if (!fySummary || fySummary.length === 0) return [];

//     const getNum = (v) => {
//       if (typeof v === "number") return v;
//       if (!v) return 0;
//       return Number(String(v).replace(/,/g, "")) || 0;
//     };

//     // A. Identify which IDs are visible (based on current filters)
//     const visibleIds = new Set(fySummary.map(item => item.investId));

//     // B. Fetch the FULL history for these IDs from 'allFySummary'
//     // This allows us to see the original investment even if we filter for a later year
//     const relevantRecords = allFySummary.filter(item => visibleIds.has(item.investId));

//     const groups = {};
//     relevantRecords.forEach((item) => {
//       const id = item.investId || "UNKNOWN";
//       if (!groups[id]) {
//         groups[id] = { 
//             records: [],
//             investorName: item?.investorId?.name || "N/A"
//         };
//       }
//       groups[id].records.push(item);
//     });

//     const resultRows = Object.keys(groups).map(id => {
//       const group = groups[id];
//       let initialPrincipal = 0;
//       let totalReturns = 0;
//       let additions = 0; // reinvested amounts that were added to principal

//       group.records.forEach(inv => {
//         const amt = getNum(inv.amount);
//         const isReinvested = checkBoolean(inv.reinvested);
//         const addToPrincipal = checkBoolean(inv.addToPrincipal);
//         const reinvAmt = getNum(inv.reinvestedAmount);

//         // Find the MAX amount among NON-REINVESTED rows (initial principal)
//         if (!isReinvested) {
//           if (amt > initialPrincipal) initialPrincipal = amt;
//         }

//         // If this reinvestment was added to principal, include its reinvestedAmount
//         if (isReinvested && addToPrincipal) {
//           additions += reinvAmt;
//         }

//         // Returns always accumulate
//         totalReturns += getNum(inv.consolidatedProfit);
//       });

//       // Total investment = initial principal + reinvested additions (matches calculateAndSetStats)
//       return {
//         investId: id,
//         investorName: group.investorName,
//         totalInvestment: initialPrincipal + additions,
//         totalReturns: totalReturns
//       };
//     });

//     return resultRows;
//   }, [fySummary, allFySummary]); 

//   const totalsDownloadColumns = [
//     { header: "Investment ID", key: "investId" },
//     { header: "Investor Name", key: "investorName" },
//     { header: "Total Investment", key: "totalInvestment" },
//     { header: "Total Returns", key: "totalReturns" },
//   ];

//   const handleToggle = (newView) => setView(newView);

//   const getCurrentFinancialYear = () => {
//     const today = new Date();
//     const year = today.getFullYear();
//     return `${year - 1}-${year}`;
//   };

//   // --- INITIALIZATION ---
//   useEffect(() => {
//     const allData = individualSummaryContext || [];
//     setAllFySummary(allData);

//     const isRedirect = location.state?.openEditForId;

//     if (isRedirect) {
//        setFySummary(allData);
//        calculateAndSetStats(allData, allData, { fySummary: [], investor: [] });
//     } else {
//        const currentFYLabel = getCurrentFinancialYear();
//        const currentFyObject = (summaryContext || []).find((s) => s.year === currentFYLabel);

//        if (currentFyObject) {
//          const filtered = allData.filter(
//            (item) => item?.yearSummaryId?._id === currentFyObject._id
//          );
//          setFySummary(filtered);
//          calculateAndSetStats(filtered, allData, { fySummary: [currentFYLabel], investor: [] });
//        } else {
//          setFySummary(allData);
//          calculateAndSetStats(allData, allData, { fySummary: [], investor: [] });
//        }
//     }

//     fetchOptions();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [individualSummaryContext, investorContext, summaryContext, location.state]);

//   // =========================================================
//   // Auto-Open Edit Modal Logic
//   // =========================================================
//   useEffect(() => {
//     if (location.state?.openEditForId && allFySummary.length > 0) {
      
//       const targetId = location.state.openEditForId;
//       const recordToEdit = allFySummary.find(item => item._id === targetId);
      
//       if (recordToEdit) {
//         setFySummary(allFySummary); 
//         setFilterValues({ startFy: "", endFy: "", investor: [] });

//         handleEdit(recordToEdit);
//         setGlobalFilter(recordToEdit.investId);

//         const timer = setTimeout(() => {
//             navigate(location.pathname, { replace: true, state: {} });
//         }, 500);

//         return () => clearTimeout(timer);
//       }
//     }
//   }, [location.state, allFySummary, navigate]);

//   const fetchOptions = () => {
//     setInvestorOptions(
//       (investorContext || []).map((inv) => ({
//         value: inv?._id,
//         label: inv?.name,
//       }))
//     );
//     setFOptions(
//       (summaryContext || []).map((s) => ({
//         value: s?._id,
//         label: s?.year,
//       }))
//     );
//     const fyLabels = (summaryContext || [])
//       .map((s) => s?.year)
//       .filter(Boolean)
//       .sort((a, b) => {
//         const aStart = parseInt(a.split("-")[0]) || 0;
//         const bStart = parseInt(b.split("-")[0]) || 0;
//         return bStart - aStart;
//       });
//     setFyOptions(fyLabels);
//   };

//   const handleAddFySummary = async (summaryData) => {
//     try {
//       const investor = investorOptions.find((m) => m.value === summaryData?.investorId);
//       const fYear = fOptions.find((f) => f.value === summaryData?.yearSummaryId);
//       const newSummary = {
//         ...summaryData,
//         investorId: { _id: summaryData?.investorId, name: investor?.label || "" },
//         yearSummaryId: { _id: summaryData?.yearSummaryId, year: fYear?.label || "" },
//       };
      
//       const newAllData = [...allFySummary, newSummary];
//       setAllFySummary(newAllData);
//       setIndividualSummaryContext(newAllData);
      
//       const merged = { ...filterValues };
//       applyFilters(merged, newAllData);
      
//     } catch (error) {
//       console.error("Error adding summary:", error);
//     }
//   };

//   const handleEditFySummary = async (updated) => {
//     const investor = investorOptions.find((m) => m.value === updated?.investorId);
//     const fYear = fOptions.find((f) => f.value === updated?.yearSummaryId);
//     const updatedSummary = {
//       ...updated,
//       investorId: { _id: updated?.investorId, name: investor?.label || "" },
//       yearSummaryId: { _id: updated?.yearSummaryId, year: fYear?.label || "" },
//     };
    
//     const newAllData = allFySummary.map((s) => (s._id === updated._id ? updatedSummary : s));
//     setAllFySummary(newAllData);
//     setIndividualSummaryContext(newAllData);
//     setEditFySummary(null);
//     setShowModal(false);

//     applyFilters({ ...filterValues }, newAllData);
//   };

//   const handleEdit = (summary) => {
//     setEditFySummary(summary);
//     setShowModal(true);
//   };

//   const handleRowClick = (row) => {};

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return "N/A";
//     return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//   };

//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0,
//     }).format(amount);
//   };

//   const handleDeleteClick = (id) => setConfirmDialog({ open: true, projectId: id });

//   const handleDelete = async () => {
//     const id = confirmDialog.projectId;
//     setConfirmDialog({ open: false, projectId: null });
//     try {
//       await API.delete(`/individualSummary/${id}`);
//       const newAllData = allFySummary.filter((s) => s._id !== id);
//       setAllFySummary(newAllData);
//       setIndividualSummaryContext(newAllData);
//       setInfoDialog({ open: true, type: "success", message: "Summary deleted successfully." });
      
//       applyFilters({ ...filterValues }, newAllData);
//     } catch (err) {
//       console.error(err);
//       setInfoDialog({ open: true, type: "error", message: "Failed to delete summary." });
//     }
//   };

//   const calculateAndSetStats = (filteredData, fullData, currentFilters) => {
//     const visibleInvestIds = new Set(filteredData.map(item => item.investId));
//     const relevantRecords = fullData.filter(item => visibleInvestIds.has(item.investId));

//     const investmentGroups = {};
//     relevantRecords.forEach(item => {
//         if (!investmentGroups[item.investId]) {
//             investmentGroups[item.investId] = [];
//         }
//         investmentGroups[item.investId].push(item);
//     });

//     let grandTotalInvestment = 0;
//     let grandTotalReturns = 0;

//     Object.values(investmentGroups).forEach(group => {
//         let groupInitial = 0;
//         let groupAdditions = 0; 

//         group.forEach(inv => {
//             const isReinvested = checkBoolean(inv.reinvested);
//             const amt = Number(inv.amount) || 0;
//             if (!isReinvested) {
//                 if (amt > groupInitial) groupInitial = amt;
//             }
//         });

//         group.forEach(inv => {
//             const isReinvested = checkBoolean(inv.reinvested);
//             const addToPrincipal = checkBoolean(inv.addToPrincipal);
//             const rAmount = Number(inv.reinvestedAmount) || 0; 

//             if (isReinvested && addToPrincipal) {
//                 groupAdditions += rAmount;
//             }
//         });

//         const investmentReturns = group.reduce((sum, inv) => sum + (Number(inv.consolidatedProfit) || 0), 0);

//         grandTotalInvestment += (groupInitial + groupAdditions);
//         grandTotalReturns += investmentReturns;
//     });

//     setInvestorStats({
//         investors: currentFilters.investor,
//         totalInvestment: grandTotalInvestment,
//         totalReturns: grandTotalReturns,
//         total: grandTotalInvestment + grandTotalReturns,
//     });
    
//     setFilterValues(currentFilters);
//   };

//   const applyFilters = (filters, dataset = allFySummary) => {
//     const startFy = filters.startFy;
//     const endFy = filters.endFy;
//     const investorFilter = Array.isArray(filters?.investor) ? filters.investor : [];

//     let filtered = [...dataset];

//     if (startFy && endFy) {
//       filtered = filtered.filter((item) => {
//         const itemYear = item?.yearSummaryId?.year;
//         if (!itemYear) return false;
        
//         const itemStartYear = parseInt(itemYear.split("-")[0]);
//         const filterStartYear = parseInt(startFy.split("-")[0]);
//         const filterEndYear = parseInt(endFy.split("-")[0]);

//         return itemStartYear >= filterStartYear && itemStartYear <= filterEndYear;
//       });
//     }

//     if (investorFilter.length > 0) {
//       filtered = filtered.filter((p) => investorFilter.includes(p?.investorId?.name));
//     }

//     setFySummary(filtered);
//     calculateAndSetStats(filtered, dataset, filters);
//     setFilterValues(filters);
//   };

//   const handleYearRangeChange = (type, value) => {
//     const newFilters = { ...filterValues, [type]: value };
//     if (type === "startFy" && !newFilters.endFy) newFilters.endFy = value;
//     if (type === "endFy" && !newFilters.startFy) newFilters.startFy = value;
//     applyFilters(newFilters);
//   };

//   const onApplyFilterComp = (filtersFromComp) => {
//     const merged = {
//       ...filterValues, 
//       investor: filtersFromComp?.investor || [], 
//     };
//     applyFilters(merged);
//   };

//   const chartsByYear = useMemo(() => {
//     let yearsToRender = Array.from(new Set(fySummary.map((s) => s?.yearSummaryId?.year).filter(Boolean)));

//     yearsToRender.sort((a, b) => {
//        const startA = parseInt(a.split("-")[0]) || 0;
//        const startB = parseInt(b.split("-")[0]) || 0;
//        return startA - startB;
//     });

//     const getVal = (val) => {
//        if (typeof val === 'number') return val;
//        if (!val) return 0;
//        return Number(String(val).replace(/,/g, '')) || 0;
//     };

//     const result = yearsToRender.map((yearLabel) => {
//       const items = (fySummary || [])
//         .filter((r) => r?.yearSummaryId?.year === yearLabel)
//         .map((inv) => ({
//           year: yearLabel,
//           investId: inv?.investId,
//           consolidatedProfit: getVal(inv?.consolidatedProfit), 
//           investment: getVal(inv?.amount),
//           investor: inv?.investorId?.name,
//         }));
//       return { year: yearLabel, items };
//     });

//     return result;
//   }, [fySummary]);

//   const displayedCards = useMemo(() => {
//     const search = (globalFilter || "").toLowerCase();
//     if (!search) return fySummary;
//     return fySummary.filter((summary) => {
//       const year = summary.yearSummaryId?.year || "";
//       const investId = summary.investId || "";
//       const investorName = summary.investorId?.name || "";
//       const customId = summary.customId || "";

//       return (
//         year.toLowerCase().includes(search) ||
//         investId.toLowerCase().includes(search) || 
//         investorName.toLowerCase().includes(search) || 
//         customId.toLowerCase().includes(search)
//       );
//     });
//   }, [fySummary, globalFilter]);

//   return (
//     <>
//       <div className="sticky top-12 z-50 flex justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full pe-6 ps-4 py-4">
//         <div className="flex flex-col sm:flex-row gap-4">
//           <div className="flex items-center ">
//             <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
//             <Input
//               type="text"
//               placeholder="Search Individual Summary..."
//               value={globalFilter || ""}
//               onChange={(e) => setGlobalFilter(e.target.value)}
//               className="pl-10 bg-accent w-full"
//             />
//           </div>
//         </div>

//         <div className="flex items-center gap-3 ">
//           <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
//         </div>

//         <div className="flex items-center gap-2">
//           <Button mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)} >
//             <Plus className="w-4 h-4 mr-2" />
//             New Individual Summary
//           </Button>

//           <div className="flex items-center gap-2 bg-accent rounded-md px-2 py-1 border">
//             <span className="text-xs font-medium text-muted-foreground">FY Range:</span>
            
//             <select
//               className="bg-transparent text-sm focus:outline-none cursor-pointer"
//               value={filterValues.startFy}
//               onChange={(e) => handleYearRangeChange("startFy", e.target.value)}
//             >
//               <option value="">Start Year</option>
//               {[...fyOptions].reverse().map((fy) => (
//                 <option key={`start-${fy}`} value={fy}>{fy}</option>
//               ))}
//             </select>

//             <span className="text-muted-foreground">-</span>

//             <select
//               className="bg-transparent text-sm focus:outline-none cursor-pointer"
//               value={filterValues.endFy}
//               onChange={(e) => handleYearRangeChange("endFy", e.target.value)}
//             >
//               <option value="">End Year</option>
//               {[...fyOptions].reverse().map((fy) => (
//                 <option key={`end-${fy}`} value={fy}>{fy}</option>
//               ))}
//             </select>
            
//             {(filterValues.startFy || filterValues.endFy) && (
//               <Button 
//                 variant="ghost" 
//                 size="icon" 
//                 className="h-4 w-4 ml-1" 
//                 onClick={() => applyFilters({ ...filterValues, startFy: "", endFy: "" })}
//               >
//                 <Trash2 className="w-3 h-3" />
//               </Button>
//             )}
//           </div>
//           <FilterComp
//             fields={[
//               { name: "investor", label: "Investor", type: "multiselect", options: investorOptions.map((m) => m.label) },
//             ]}
//             onApplyFilters={onApplyFilterComp}
//             initialValues={filterValues}
//           />
//         </div>
//       </div>

//       <div className="space-y-6 px-6 w-full ">
//         <div className="mt-16 space-y-6">
//           <AddIndSummary
//             isOpen={showModal}
//             onClose={() => {
//               setShowModal(false);
//               setEditFySummary(null);
//             }}
//             onSubmit={handleAddFySummary}
//             onEdit={handleEditFySummary}
//             editIndSummary={editFySummary}
//           />

//           {investorStats && (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//               <StatsCard
//                 title="Total Investment"
//                 value={formatCurrency(investorStats.totalInvestment)}
//                 icon={<ReceiptIndianRupee className="w-5 h-5" />}
//               />
//               <StatsCard
//                 title="Returns"
//                 value={formatCurrency(investorStats.totalReturns)}
//                 icon={<ReceiptIndianRupee className="w-5 h-5" />}
//               />
//               <StatsCard
//                 title="Total Portfolio"
//                 value={formatCurrency(investorStats.total)}
//                 icon={<ReceiptIndianRupee className="w-5 h-5" />}
//               />
//             </div>
//           )}

//         <div className="flex items-center gap-3">
//           {/* 1. Full Report */}
//           <ReportDownloader
//             data={downloadData}
//             title={`Investment Report (${filterValues.startFy || "Start"} to ${filterValues.endFy || "End"})`}
//             columns={downloadColumns} 
//             buttonText="Download Full Report"
//             icon={<FileSpreadsheet size={18} />} 
//           />

//           {/* 2. Totals By Investment */}
//           <ReportDownloader
//             data={totalsByInvestment}
//             title={`Investment Summary - Totals Per ID (${filterValues.startFy || "Start"} to ${filterValues.endFy || "End"})`}
//             columns={totalsDownloadColumns}
//             buttonText="Download Totals By Investment" 
//             icon={<FileDown size={18} />} 
//           />
//         </div>

//           <div className="space-y-6">
//             {chartsByYear.map((chartDataObj) => {
//               const title = `Investment Analysis — ${chartDataObj.year}`;
//               return (
//                 <div key={chartDataObj.year} >
//                   <BarChartOverview
//                     title={title}
//                     data={chartDataObj.items}
//                     xAxisKey="investId"
//                     barKeys={[
//                       { key: "investment", color: "#16a34a", name: "Investment" },
//                       { key: "consolidatedProfit", color: "#a39316ff", name: "Returns" },
//                     ]}
//                     extraTooltipFields={["investor"]}
//                   />
//                 </div>
//               );
//             })}
//           </div>

//           {view === "table" && (
//             <div>
//               <DataTable
//                 data={fySummary}
//                 columns={fySummaryColumns}
//                 globalFilter={globalFilter}
//                 onGlobalFilterChange={setGlobalFilter}
//                 onRowClick={handleRowClick}
//               />
//             </div>
//           )}

//           {view === "card" && (
//             <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
//               {displayedCards.map((summary) => (
//                 <Card key={summary._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group">
//                   <CardHeader className="pb-3">
//                     <div className="flex items-start justify-between">
//                       <div className="flex-1">
//                         <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
//                           {summary?.investorId?.name}
//                         </CardTitle>
//                       </div>
//                       <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
//                         <Button variant="ghost" size="sm" onClick={() => handleEdit(summary)} title="Edit summary">
//                           <Edit className="w-4 h-4" />
//                         </Button>
//                         <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(summary._id)} className="text-destructive hover:text-destructive">
//                           <Trash2 className="w-4 h-4" />
//                         </Button>
//                       </div>
//                     </div>
//                   </CardHeader>

//                   <CardContent className="space-y-4">
//                     <p className="text-sm text-muted-foreground line-clamp-2">
//                       {summary.description}
//                     </p>

//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Financial Year:</span>
//                         <span className="font-medium text-foreground"> {summary?.yearSummaryId?.year}</span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Investment Id:</span>
//                         <span className="font-medium text-foreground"> {summary?.investId}</span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Date of Investment:</span>
//                         <span className="font-medium text-foreground"> {formatDate(summary?.date)}</span>
//                       </div>

//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Investment Amount:</span>
//                         <span className="font-medium text-foreground"> {formatCurrency(summary?.amount)} </span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Date of Agreement:</span>
//                         <span className="font-medium text-foreground"> {formatDate(summary?.agreementDate)}</span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Lockin Years:</span>
//                         <span className="font-medium text-foreground"> {summary?.lockinYears}</span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Maturity Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(summary?.maturityDate)}</span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Share Ratio:</span>
//                         <span className="font-medium text-foreground"> {summary.shareRatio} % </span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Current Year Returns:</span>
//                         <span className="font-medium text-foreground"> {formatCurrency(summary.currentYearReturns)} </span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Previous Year Due Profit:</span>
//                         <span className="font-medium text-foreground"> {formatCurrency(summary.previousYearDueProfit)} </span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Consolidated Investment Profit:</span>
//                         <span className="font-medium text-foreground"> {formatCurrency(summary.consolidatedProfit)} </span>
//                       </div>
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Returns on Investment:</span>
//                         <span className="font-medium text-foreground"> {summary.returnsOnInvestment} % </span>
//                       </div>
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
//               <AlertDialogDescription>
//                 This action cannot be undone. Do you really want to delete this summary?
//               </AlertDialogDescription>
//             </AlertDialogHeader>
//             <AlertDialogFooter>
//               <AlertDialogCancel>Cancel</AlertDialogCancel>
//               <AlertDialogAction onClick={handleDelete}>Yes, Delete</AlertDialogAction>
//             </AlertDialogFooter>
//           </AlertDialogContent>
//         </AlertDialog>

//         <Dialog open={infoDialog.open} onOpenChange={(open) => setInfoDialog({ ...infoDialog, open: false })}>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>{infoDialog.type === "error" ? "Error" : "Success"}</DialogTitle>
//               <DialogDescription>{infoDialog.message}</DialogDescription>
//             </DialogHeader>
//             <Button onClick={() => setInfoDialog({ ...infoDialog, open: false })}>OK</Button>
//           </DialogContent>
//         </Dialog>
//       </div>
//     </>
//   );
// }

// export default IndvidualSummary;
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
  FileDown 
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
} from "@/components/ui/dialog"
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

const determineStatus = (netInvestment, netReturns, totalPaid, maturityDateStr, manualStatus) => {
    const balanceRemaining = netInvestment + netReturns;
    
    // 1. Calculate if the maturity date has passed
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

    // 2. STRICT MATH CHECK: If there is still a balance > 0 and THEY PAID SOMETHING, 
    // it is ALWAYS Partially Paid. (This stops ₹3 from becoming "Settled")
    if (balanceRemaining > 0 && totalPaid > 0) {
      return isMatured ? "Partially Paid Matured" : "Partially Paid Active";
    }

    // 3. MATH CHECK: If the balance is exactly 0 and they paid it off
    if (balanceRemaining <= 0 && totalPaid > 0) {
      return "Settled";
    }

    // 4. FALLBACK: If it was manually closed (status = true) AND no balance is owed
    if (checkBoolean(manualStatus) && balanceRemaining <= 0) {
      return "Settled";
    }

    // 5. NO PAYMENTS MADE YET
    return isMatured ? "Matured" : "Active";
  };

  // --- COLUMNS (UI Table) ---
  const fySummaryColumns = [
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            size="icon"
            variant="default"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(row.original); 
            }}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClick(row.original._id);
            }}
          >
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
      header: "Investment Amount",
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
      header: "Current Year Returns",
      cell: (info) => formatCurrency(info.getValue()) || "N/A",
    },
    {
      accessorKey: "previousYearDueProfit",
      header: "Previous Year Due Profit",
      cell: (info) => formatCurrency(info.getValue()) || "N/A",
    },
    {
      accessorKey: "consolidatedProfit",
      header: "Consolidated Profit",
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
    // Inside fySummaryColumns array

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
  const [fySummary, setFySummary] = useState([]); 
  const [allFySummary, setAllFySummary] = useState([]); 
  const [investorOptions, setInvestorOptions] = useState([]);
  const [fOptions, setFOptions] = useState([]);
  const [fyOptions, setFyOptions] = useState([]);
  const [investorStats, setInvestorStats] = useState(null);
  const [view, setView] = useState("card");
  const [globalFilter, setGlobalFilter] = useState("");
  
  const [showModal, setShowModal] = useState(false);
  const [editFySummary, setEditFySummary] = useState(null);
  const [prefillIndSummary, setPrefillIndSummary] = useState(null); // 🚀 NEW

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
  // 🌟 TOTALS ENGINE (FOR EXCEL & DASHBOARD CARDS)
  // ============================================================================
  const totalsByInvestment = useMemo(() => {
    if (!fySummary || fySummary.length === 0) return [];

    const groups = {};
    fySummary.forEach((item) => {
      const id = String(item.investId || "UNKNOWN");
      if (!groups[id]) {
        groups[id] = { records: [], investorName: item?.investorId?.name || "N/A" };
      }
      groups[id].records.push(item);
    });

    const resultRows = [];
    let serialNumber = 1;

    Object.keys(groups).forEach(id => {
      const group = groups[id];
      let initialPrincipal = 0;
      let additions = 0; 
      let totalPaidInv = 0;
      let totalPaidRet = 0;
      let totalReturns = 0;
      let isManuallyClosed = false;
      let latestMaturityDate = null;

      group.records.forEach(inv => {
        if (checkBoolean(inv.status)) isManuallyClosed = true;

        if (inv.maturityDate) latestMaturityDate = inv.maturityDate;

        const amt = getAmount(inv.amount); 
        const isReinvested = checkBoolean(inv.reinvested);
        const isAddToPrincipal = checkBoolean(inv.addToPrincipal);

        if (!isReinvested && amt > initialPrincipal) {
           initialPrincipal = amt;
        }
        if (isReinvested && isAddToPrincipal) {
           additions += getAmount(inv.reinvestedAmount);
        }
        
        totalPaidInv += getAmount(inv.paidInvestmentAmount);
        totalPaidRet += getAmount(inv.paidReturnsAmount);
        totalReturns += getAmount(inv.consolidatedProfit); 
      });

      const totalInvestment = initialPrincipal + additions;
      const netInvestment = Math.max(0, totalInvestment - totalPaidInv);
      const netReturns = Math.max(0, totalReturns - totalPaidRet);
      const totalPaidOut = totalPaidInv + totalPaidRet;

      const calcStatus = determineStatus(netInvestment, netReturns, totalPaidOut, latestMaturityDate, isManuallyClosed);

      resultRows.push({
        sNo: serialNumber++,
        investId: id,
        investorName: group.investorName,
        investment: calcStatus === "Settled" ? 0 : netInvestment,
        returns: calcStatus === "Settled" ? 0 : netReturns,
        paidAmount: totalPaidOut,
        realInvestmentBeforePaid: totalInvestment,
        realReturnsBeforePaid: totalReturns,
        status: calcStatus 
      });
      
    });

    return resultRows;
  }, [fySummary]); 

  const totalsDownloadColumns = [
    { header: "S.No", key: "sNo" },
    { header: "Investor ID", key: "investId" },
    { header: "Investor Name", key: "investorName" },
    { header: "Investment", key: "investment" },
    { header: "Returns", key: "returns" },
    { header: "Paid Amount", key: "paidAmount" },
    { header: "Real Investment Before Paid", key: "realInvestmentBeforePaid" },
    { header: "Real Returns Before Paid", key: "realReturnsBeforePaid" },
    { header: "Status", key: "status" }
  ];

  useEffect(() => {
    let grandTotalInv = 0;
    let grandTotalRet = 0;

    totalsByInvestment.forEach(row => {
        if (row.status !== "Settled") {
            grandTotalInv += row.investment;
            grandTotalRet += row.returns;
        }
    });

    setInvestorStats({
        investors: filterValues.investor,
        totalInvestment: grandTotalInv,
        totalReturns: grandTotalRet,
        total: grandTotalInv + grandTotalRet
    });
  }, [totalsByInvestment, filterValues.investor]);


  // ============================================================================
  // 🌟 ACTIVE DATA ENGINE (FOR UI TABLE ONLY)
  // ============================================================================
  const activeData = useMemo(() => {
    return fySummary
      .map((item) => {
        const baseInv = getAmount(item.amount);
        const paidInv = getAmount(item.paidInvestmentAmount);
        const netAmt = Math.max(0, baseInv - paidInv); 

        const baseRet = getAmount(item.consolidatedProfit);
        const paidRet = getAmount(item.paidReturnsAmount);
        const netRet = Math.max(0, baseRet - paidRet);

        const baseCurrRet = getAmount(item.currentYearReturns);
        const netCurrRet = Math.max(0, baseCurrRet - paidRet);

        const totalPaidOut = paidInv + paidRet;
        const rowStatus = determineStatus(netAmt, netRet, totalPaidOut, item.maturityDate, item.status);

        return {
          ...item,
          amount: netAmt, 
          consolidatedProfit: netRet, 
          currentYearReturns: netCurrRet,
          calculatedStatus: rowStatus 
        };
      })
      .filter((item) => {
        if (filterValues.status) {
          return item.calculatedStatus === filterValues.status;
        }
        return true; 
      });
  }, [fySummary, filterValues.status]);

  const downloadData = useMemo(() => {
    if (!activeData || activeData.length === 0) return [];

    let totalAdditions = 0;
    let totalInvestment = 0; 
    let totalReturns = 0; 
    let totalCurrentReturns = 0;

    activeData.forEach((item) => {
      const isReinvested = checkBoolean(item.reinvested);
      const isAddToPrincipal = checkBoolean(item.addToPrincipal);
      
      const reinvAmt = getAmount(item.reinvestedAmount);
      const netInv = getAmount(item.amount); 

      if (!isReinvested) {
        totalInvestment += netInv;
      } else if (isReinvested && isAddToPrincipal) {
        totalAdditions += reinvAmt;
        totalInvestment += reinvAmt;
      }

      totalReturns += getAmount(item.consolidatedProfit); 
      totalCurrentReturns += getAmount(item.currentYearReturns); 
    });

    const totalRow = {
      investId: "ACTIVE TOTALS",
      yearSummaryId: { year: "" },
      investorId: { name: "" },
      date: "",
      amount: totalInvestment,
      reinvested: "",
      addToPrincipal: "",
      reinvestedAmount: totalAdditions,
      agreementDate: "",
      lockinYears: "",
      maturityDate: "",
      shareRatio: "",
      currentYearReturns: totalCurrentReturns,
      previousYearDueProfit: "",
      consolidatedProfit: totalReturns,
      returnsOnInvestment: "",
      calculatedStatus: ""
    };

    return [...activeData, totalRow];
  }, [activeData]);


  const handleToggle = (newView) => setView(newView);

  const getCurrentFinancialYear = () => {
    const today = new Date();
    const year = today.getFullYear();
    return `${year - 1}-${year}`;
  };

  const applyFilters = (filters, dataset = allFySummary) => {
    const startFy = filters.startFy;
    const endFy = filters.endFy;
    const investorFilter = Array.isArray(filters?.investor) ? filters.investor : [];

    let filtered = [...dataset];

    if (startFy && endFy) {
      filtered = filtered.filter((item) => {
        const itemYear = item?.yearSummaryId?.year;
        if (!itemYear) return false;
        // Added String() wrapper to prevent crashes
        const itemStartYear = parseInt(String(itemYear).split("-")[0]) || 0;
        const filterStartYear = parseInt(String(startFy).split("-")[0]) || 0;
        const filterEndYear = parseInt(String(endFy).split("-")[0]) || 0;
        return itemStartYear >= filterStartYear && itemStartYear <= filterEndYear;
      });
    }

    if (investorFilter.length > 0) {
      filtered = filtered.filter((p) => investorFilter.includes(p?.investorId?.name));
    }

    setFySummary(filtered);
    setFilterValues(filters);
  };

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
       // Only reset filters if we are coming from a specific link/redirect
       applyFilters({ startFy: "", endFy: "", investor: [], status: "" }, allData);
    } else {
       // 🚀 KEY CHANGE: Re-apply the EXISTING filters instead of defaults
       // This prevents the "jump" back to the current year after saving
       applyFilters(filterValues, allData);
    }
    fetchOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [individualSummaryContext, location.state]);

  useEffect(() => {
    if (location.state?.openEditForId && allFySummary.length > 0) {
      const targetId = location.state.openEditForId;
      const recordToEdit = allFySummary.find(item => item._id === targetId);
      if (recordToEdit) {
        setFySummary(allFySummary); 
        setFilterValues({ startFy: "", endFy: "", investor: [], status: "" });
        handleEdit(recordToEdit);
        setGlobalFilter(recordToEdit.investId);

        const timer = setTimeout(() => navigate(location.pathname, { replace: true, state: {} }), 500);
        return () => clearTimeout(timer);
      }
    }
  }, [location.state, allFySummary, navigate]);

  // 🚀 REINVESTMENT INTERCEPTION EFFECT (Fully Bulletproofed)
  useEffect(() => {
    if (location.state?.reinvestData && allFySummary.length > 0) {
      const oldRecord = location.state.reinvestData;
      
      // Safe string casting to prevent crashes
      const investIdStr = String(oldRecord?.displayId || oldRecord?.investId || "");
      const baseId = investIdStr.split('.')[0]; 

      const relatedRecords = allFySummary.filter(item => String(item.investId || "").startsWith(baseId));
      let maxVersion = 0;
      relatedRecords.forEach(rec => {
          const parts = String(rec.investId || "").split('.');
          if (parts.length > 1) {
              const ver = parseInt(parts[1], 10);
              if (!isNaN(ver) && ver > maxVersion) {
                  maxVersion = ver;
              }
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
      // Added String() wrappers here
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
      
      // ✅ Show Notification
      setInfoDialog({ 
        open: true, 
        type: "success", 
        message: "New investment summary added successfully!" 
      });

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

    // 1. Update the master data list
    const newAllData = allFySummary.map((s) => (s._id === updated._id ? updatedSummary : s));
    setAllFySummary(newAllData);
    setIndividualSummaryContext(newAllData);
    
    // 2. 🚀 CRITICAL: Re-apply current filters so the list doesn't "jump" or reset
    applyFilters(filterValues, newAllData); 

    // 3. Close modal and show notification only
    setEditFySummary(null);
    setShowModal(false);
    setInfoDialog({ 
      open: true, 
      type: "success", 
      message: "Investment summary updated successfully!" 
    });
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
      applyFilters({ ...filterValues }, newAllData);
    } catch (err) {
      setInfoDialog({ open: true, type: "error", message: "Failed to delete summary." });
    }
  };

  const chartsByYear = useMemo(() => {
    let yearsToRender = Array.from(new Set(activeData.map((s) => s?.yearSummaryId?.year).filter(Boolean)));
    // Added String() wrappers here
    yearsToRender.sort((a, b) => (parseInt(String(a).split("-")[0]) || 0) - (parseInt(String(b).split("-")[0]) || 0));

    return yearsToRender.map((yearLabel) => {
      const items = (activeData || [])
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
      // Safely wrapped everything in String()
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
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-4 w-4 ml-1" 
                onClick={() => applyFilters({ ...filterValues, startFy: "", endFy: "" })}
              >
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Investment"
                value={formatCurrency(investorStats.totalInvestment)}
                icon={<ReceiptIndianRupee className="w-5 h-5" />}
              />
              <StatsCard
                title="Total Returns"
                value={formatCurrency(investorStats.totalReturns)}
                icon={<ReceiptIndianRupee className="w-5 h-5" />}
              />
              <StatsCard
                title="Total Portfolio"
                value={formatCurrency(investorStats.total)}
                icon={<ReceiptIndianRupee className="w-5 h-5" />}
              />
            </div>
          )}

        <div className="flex items-center gap-3">
          <ReportDownloader
            data={downloadData}
            title={`Investment Report (${filterValues.startFy || "Start"} to ${filterValues.endFy || "End"})`}
            columns={downloadColumns} 
            buttonText="Download Full Report"
            icon={<FileSpreadsheet size={18} />} 
          />

          <ReportDownloader
            data={totalsByInvestment}
            title={`Investment Summary - Totals Per ID (${filterValues.startFy || "Start"} to ${filterValues.endFy || "End"})`}
            columns={totalsDownloadColumns}
            buttonText="Download Totals By Investment" 
            icon={<FileDown size={18} />} 
          />
        </div>

          <div className="space-y-6">
            {chartsByYear.map((chartDataObj) => {
              const title = `Investment Analysis — ${chartDataObj.year}`;
              return (
                <div key={chartDataObj.year} >
                  <BarChartOverview
                    title={title}
                    data={chartDataObj.items}
                    xAxisKey="investId"
                    barKeys={[
                      { key: "investment", color: "#16a34a", name: "Investment" },
                      { key: "consolidatedProfit", color: "#a39316ff", name: "Returns" },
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
                      <Button 
  variant="ghost" 
  size="sm" 
  onClick={() => handleEdit(summary)} // ❌ This is where it's failing
  title="Edit summary"
>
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
                        <span>Investment Amount:</span>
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
                        <span>Current Year Returns:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(summary.currentYearReturns)} </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Previous Year Due Profit:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(summary.previousYearDueProfit)} </span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Consolidated Profit:</span>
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