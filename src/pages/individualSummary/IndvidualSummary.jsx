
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
//   Tags
// } from "lucide-react";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import { useNavigate } from "react-router-dom";
// import DataTable from "@/components/Table/DataTable";
// import AddIndSummary from "@/components/models/AddIndSummary";
// import { useData } from "@/context/DataContext";
// import API from "@/axios";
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
//   // ---------------------
//   // Column definitions (unchanged)
//   // ---------------------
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
//       cell: (info) => {
//         const summary = info.getValue();
//         return summary?.year || "N/A";
//       },
//     },
//     {
//       accessorKey: "investorId",
//       header: "Investor",
//       cell: (info) => {
//         const investor = info.getValue();
//         return investor?.name || "N/A";
//       },
//     },
//     {
//       accessorKey: "date",
//       header: "Investment Date",
//       cell: (info) => {
//         const val = info.getValue();
//         if (!val) return "N/A";
//         const d = new Date(val);
//         if (isNaN(d.getTime())) return "N/A";
//         return d.toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "short",
//           day: "numeric",
//         });
//       },
//     },
//       {
//       accessorKey: "reinvested",
//       header: "Reinvested",
//       cell: (info) => {
//         const value = info.getValue();
//         if (value === true || value === "true") return "Yes";
//         if (value === false || value === "false") return "No";
//         return "N/A";
//       },
//     },
//     {
//       accessorKey: "agreementDate",
//       header: "Agreement Date",
//       cell: (info) => {
//         const val = info.getValue();
//         if (!val) return "N/A";
//         const d = new Date(val);
//         if (isNaN(d.getTime())) return "N/A";
//         return d.toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "short",
//           day: "numeric",
//         });
//       },
//     },
//     {
//       accessorKey: "amount",
//       header: "Investment Amount",
//       cell: (info) => {
//         const amount = info.getValue();
//         return formatCurrency(amount) || "N/A";
//       },
//     },
//     { accessorKey: "lockinYears", header: "Lockin Years" },
//     {
//       accessorKey: "maturityDate",
//       header: "Maturity Date",
//       cell: (info) => {
//         const val = info.getValue();
//         if (!val) return "N/A";
//         const d = new Date(val);
//         if (isNaN(d.getTime())) return "N/A";
//         return d.toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "short",
//           day: "numeric",
//         });
//       },
//     },
//     {
//       accessorKey: "shareRatio",
//       header: "Share Ratio",
//       cell: (info) => {
//         const ratio = info.getValue();
//         return `${ratio} %`;
//       },
//     },
//     {
//       accessorKey: "currentYearReturns",
//       header: "Current Year Returns",
//       cell: (info) => {
//         const amount = info.getValue();
//         return formatCurrency(amount) || "N/A";
//       },
//     },
//     {
//       accessorKey: "previousYearDueProfit",
//       header: "Previous Year Due Profit",
//       cell: (info) => {
//         const amount = info.getValue();
//         return formatCurrency(amount) || "N/A";
//       },
//     },
//     {
//       accessorKey: "consolidatedProfit",
//       header: "Consolidated Profit",
//       cell: (info) => {
//         const amount = info.getValue();
//         return formatCurrency(amount) || "N/A";
//       },
//     },
//     {
//       accessorKey: "returnsOnInvestment",
//       header: "Returns On Investment",
//       cell: (info) => {
//         const ratio = info.getValue();
//         return `${ratio} %`;
//       },
//     },
//     {
//       accessorKey: "description",
//       header: "Description",
//       cell: (info) => info.getValue()?.toString().slice(0, 50) || "-",
//     },
//   ];

//   // ---------------------
//   // State & Context
//   // ---------------------
//   const { individualSummaryContext, setIndividualSummaryContext, investorContext, summaryContext } = useData();
//   const [fySummary, setFySummary] = useState([]); // filtered results displayed
//   const [allFySummary, setAllFySummary] = useState([]); // raw original
//   const [investorOptions, setInvestorOptions] = useState([]); // for investor filter
//   const [fOptions,setFOptions] = useState([]);
//   const [fyOptions, setFyOptions] = useState([]); // for FY filter (labels)
//   const [investorStats, setInvestorStats] = useState(null);
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [showModal, setShowModal] = useState(false);
//   const [editFySummary, setEditFySummary] = useState(null);
//   const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
//   const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });
//   // filterValues: { fySummary: Array<string> OR "ALL" , investor: Array<string> }
//   const [filterValues, setFilterValues] = useState({ fySummary: [], investor: [] });
//   const navigate = useNavigate();

//   const handleToggle = (newView) => setView(newView);

//   const ALL_YEARS_VALUE = "ALL"; // special UI value for All Years

//   const getCurrentFinancialYear = () => {
//     const today = new Date();
//     const year = today.getFullYear();
//     return `${year - 1}-${year}`;
//   };

//   // ---------------------
//   // Init: load contexts and options
//   // ---------------------
//   useEffect(() => {
//     // Keep a copy of raw data
//     setAllFySummary(individualSummaryContext || []);

//     // If there's a current financial year in summaryContext, default to showing it
//     const currentFYLabel = getCurrentFinancialYear();
//     const currentFyObject = (summaryContext || []).find((s) => s.year === currentFYLabel);

//     if (currentFyObject) {
//       const filtered = (individualSummaryContext || []).filter(
//         (item) => item?.yearSummaryId?._id === currentFyObject._id
//       );
//       setFySummary(filtered);
//       setFilterValues({ fySummary: [currentFYLabel], investor: [] });
//     } else {
//       // fallback: show all
//       setFySummary(individualSummaryContext || []);
//       setFilterValues({ fySummary: [], investor: [] });
//     }

//     fetchOptions();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [individualSummaryContext, investorContext, summaryContext]);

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

//     // fyOptions will be array of year strings, sorted newest-first
//     const fyLabels = (summaryContext || [])
//       .map((s) => s?.year)
//       .filter(Boolean)
//       .sort((a, b) => {
//         // try to sort by first year numeric if format "2023-2024"
//         const aStart = parseInt(a.split("-")[0]) || 0;
//         const bStart = parseInt(b.split("-")[0]) || 0;
//         return bStart - aStart;
//       });

//     setFyOptions(fyLabels);
//   };

//   // ---------------------
//   // Add / Edit / Delete handlers (kept logic, small fixes)
//   // ---------------------
//   const handleAddFySummary = async (summaryData) => {
//     try {
//       const investor = investorOptions.find((m) => m.value === summaryData?.investorId);
//       const fYear= fOptions.find((f)=> f.value === summaryData?.yearSummaryId);
//       const newSummary = {
//         ...summaryData,
//         investorId: { _id: summaryData?.investorId, name:investor?.label || "" },
//         yearSummaryId:{_id: summaryData?.yearSummaryId, year:fYear?.label ||""},
//       };
//       setFySummary((prev) => [...prev, newSummary]);
//       setAllFySummary((prev) => [...prev, newSummary]);
//       setIndividualSummaryContext((prev) => [...prev, newSummary]);
//     } catch (error) {
//       console.error("Error adding summary:", error);
//     }
//   };

//   const handleEditFySummary = async (updated) => {
//     const investor = investorOptions.find((m) => m.value === updated?.investorId);
//     const fYear= fOptions.find((f)=> f.value ===updated?.yearSummaryId);
//     const updatedSummary = {
//       ...updated,
//       investorId: { _id: updated?.investorId, name: investor?.label || "" },
//       yearSummaryId:{_id:updated?.yearSummaryId,year:fYear?.label ||""},
//     };
//     setFySummary((prev) => prev.map((s) => (s._id === updated._id ? updatedSummary : s)));
//     setAllFySummary((prev) => prev.map((s) => (s._id === updated._id ? updatedSummary : s)));
//     setIndividualSummaryContext((prev) => prev.map((s) => (s._id === updated._id ? updatedSummary : s)));
//     setEditFySummary(null);
//     setShowModal(false);
//   };

//   const handleEdit = (summary) => {
//     setEditFySummary(summary);
//     setShowModal(true);
//   };

//   const handleRowClick = (row) => {
//     // navigate(`/summary/${row._id}`);
//   };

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
//       setFySummary((prev) => prev.filter((s) => s._id !== id));
//       setAllFySummary((prev) => prev.filter((s) => s._id !== id));
//       setInfoDialog({ open: true, type: "success", message: "Summary deleted successfully." });
//     } catch (err) {
//       console.error(err);
//       setInfoDialog({ open: true, type: "error", message: "Failed to delete summary." });
//     }
//   };

//   // ---------------------
//   // Filtering logic
//   // - filters param structure:
//   //   { fySummary: Array<string> OR ["ALL"] OR [], investor: Array<string> OR [] }
//   // ---------------------
//   const applyFilters = (filters) => {
//     // Normalize filters
//     const fyFilter = Array.isArray(filters?.fySummary) ? filters.fySummary : filters?.fySummary ? [filters.fySummary] : [];
//     const investorFilter = Array.isArray(filters?.investor) ? filters.investor : filters?.investor ? [filters.investor] : [];

//     // If fyFilter contains ALL, treat as ALL and ignore other fy selections
//     const fyIsAll = fyFilter.includes(ALL_YEARS_VALUE);
//     const selectedFy = fyIsAll ? [] : fyFilter; // empty => means "no fy filtering / use all years" OR we detect ALL differently below

//     let filtered = [...allFySummary];

//     // FINANCIAL YEAR FILTER:
//     if (fyFilter.length > 0) {
//       if (fyIsAll) {
//         // "All Years" selected: do not filter out any years
//         filtered = [...allFySummary];
//       } else {
//         // filter by exact year label(s) (year stored in .yearSummaryId.year)
//         filtered = filtered.filter((p) => selectedFy.includes(p?.yearSummaryId?.year));
//       }
//     }

//     // INVESTOR FILTER: investor names provided as array (FilterComp passes labels)
//     if (investorFilter.length > 0) {
//       filtered = filtered.filter((p) => investorFilter.includes(p?.investorId?.name));
//     }

//    const uniqueByInvestId = Array.from(
//   new Map(filtered.map(item => [item.investId, item])).values()
// );

// // Stats should use unique investment IDs only
// const totalInvestment = uniqueByInvestId.reduce(
//   (sum, item) => sum + (item.amount || 0),
//   0
// );

// const totalReturns = uniqueByInvestId.reduce(
//   (sum, item) => sum + (item.consolidatedProfit || 0),
//   0
// );

// const total = totalInvestment + totalReturns;

// // Update stats
// setInvestorStats({
//   investors: investorFilter,
//   totalInvestment,
//   totalReturns,
//   total,
// });

// // Send full rows to UI (NOT deduped)
// setFySummary(filtered);
//     setFilterValues({
//       fySummary: fyIsAll ? [ALL_YEARS_VALUE] : selectedFy,
//       investor: investorFilter,
//     });
//   };


//   const chartsByYear = useMemo(() => {
//   const fySelected = filterValues?.fySummary || [];
//   let yearsToRender = [];

//   if (fySelected.includes(ALL_YEARS_VALUE)) {
//     yearsToRender = fyOptions?.length
//       ? fyOptions.slice()
//       : Array.from(new Set(fySummary.map((s) => s?.yearSummaryId?.year).filter(Boolean)));
//   } else if (fySelected.length > 0) {
//     yearsToRender = fySelected.slice();
//   } else {
//     yearsToRender = Array.from(new Set(fySummary.map((s) => s?.yearSummaryId?.year).filter(Boolean)));
//   }

//   const result = yearsToRender.map((yearLabel) => {
//     const items = (fySummary || [])
//       .filter((r) => r?.yearSummaryId?.year === yearLabel)
//       .map((inv) => ({
//         year: yearLabel,
//         investId: inv?.investId,
//         consolidatedProfit: inv?.consolidatedProfit || 0,
//         investment: inv?.amount || 0,
//         investor:inv?.investorId?.name,
//       }));
//     return { year: yearLabel, items };
//   });

//   return result;
// }, [filterValues, fySummary, fyOptions]);

//   // ---------------------
//   // UI: FY multi-select control handlers
//   // We'll implement a simple <select multiple> with special ALL option
//   // ---------------------
//   const onFySelectChange = (e) => {
//     const selectedOptions = Array.from(e.target.selectedOptions).map((o) => o.value);
//     // If ALL selected, keep only ALL
//     if (selectedOptions.includes(ALL_YEARS_VALUE)) {
//       applyFilters({ ...filterValues, fySummary: [ALL_YEARS_VALUE] });
//     } else {
//       applyFilters({ ...filterValues, fySummary: selectedOptions });
//     }
//   };

//   // ---------------------
//   // UI: When FilterComp (investor multiselect) applies filters it will call onApplyFilters
//   // We'll expect it to pass object like { investor: ['Name A','Name B'] } and we keep previous fy selection
//   // ---------------------
//   const onApplyFilterComp = (filtersFromComp) => {
//     const merged = {
//       fySummary: filterValues?.fySummary || [],
//       investor: filtersFromComp?.investor || [],
//     };
//     applyFilters(merged);
//   };

//   // ---------------------
//   // Global filter search for table/card view
//   // ---------------------
//   const displayedCards = useMemo(() => {
//     const search = (globalFilter || "").toLowerCase();
//     if (!search) return fySummary;
//     return fySummary.filter((summary) => {
//       return (
//         (summary.year || "").toString().toLowerCase().includes(search) ||
//         (summary.customId || "").toString().toLowerCase().includes(search) ||
//         (summary.investorId?.name || "").toString().toLowerCase().includes(search)
//       );
//     });
//   }, [fySummary, globalFilter]);

//   // ---------------------
//   // Render
//   // ---------------------
//   return (
//     <>
//       <div className="sticky top-12 z-50 flex  justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full  pe-6 ps-4  py-4">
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

//                     <div>
//             <label className="sr-only">Financial Years</label>

//             <select
//               multiple
//               className="border rounded px-3 py-2 w-30 max-h-20 overflow-y-auto"
//               value={
//                 filterValues.fySummary && filterValues.fySummary.length > 0
//                   ? filterValues.fySummary
//                   : []
//               }
//               onChange={onFySelectChange}
//               title="Hold Ctrl/Cmd to multi-select. Select 'All Years' to show all."
//             >
//               {/* All Years option */}
//               <option value={ALL_YEARS_VALUE}>All Years</option>

//               {fyOptions.map((fy) => (
//                 <option key={fy} value={fy}>
//                   {fy}
//                 </option>
//               ))}
//             </select>
//           </div>


//           {/* Investor filter (FilterComp expected to be a multiselect) */}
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

//           {/* Stats Cards: show whenever we have some stats (investorStats will be set after applying filters) */}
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
//                 title="Total"
//                 value={formatCurrency(investorStats.total)}
//                 icon={<ReceiptIndianRupee className="w-5 h-5" />}
//               />
//             </div>
//           )}

//           <ReportDownloader
//             data={fySummary}
//             title={`Investment Report-${(filterValues.fySummary || []).includes(ALL_YEARS_VALUE) ? "All Years" : (filterValues.fySummary || []).join(", ")}`}
//             columns={[
//               { header: "Investment Id", key: "investId" },
//               { header: "Financial Year", key: "yearSummaryId.year" },
//               { header: "Investor Name", key: "investorId.name" },
//               { header: "Date of Investment", key: "date", type: "date" },
//               { header: "Investment Amount", key: "amount" },
//               { header: "Date of Agreement", key: "agreementDate", type: "date" },
//               { header: "Lockin Years", key: "lockinYears" },
//               { header: "Maturity Date", key: "maturityDate", type: "date" },
//               { header: "Share Ratio", key: "shareRatio" },
//               { header: "Current Year Returns", key: "currentYearReturns" },
//               { header: "Previous Year Due Returns", key: "previousYearDueProfit" },
//               { header: "Consolidated Investment Profit", key: "consolidatedProfit" },
//               { header: "Returns On Investment Ratio", key: "returnsOnInvestment" },
//             ]}
//           />

//           {/* BAR CHARTS - multiple charts, one per FY as required */}
//           <div className="space-y-6">
//             {chartsByYear.map((chartDataObj) => {
//               // chartDataObj: { year: "2023-2024", items: [ ... ] }
//               const title = `Investment Analysis — ${chartDataObj.year}`;
//               // The BarChartOverview component in your project expects "data" as array of objects with `year/investId/...` keys
//               // We'll pass chartDataObj.items as data and keep xAxisKey as investId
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
//                     extraTooltipFields={[
//                         "investor"
//                       ]}
//                   />
//                 </div>
//               );
//             })}
//           </div>

//           {/* Table or Card View */}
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

//         {/* Confirm Delete AlertDialog */}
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

//         {/* Info Dialog (Success / Error) */}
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
  Tags
} from "lucide-react";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import { useNavigate } from "react-router-dom";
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
} from "@/components/ui/dialog"
import FilterComp from "../../components/filter/FilterComp";
import BarChartOverview from "../../components/dashboard/BarCharOverview";

function IndvidualSummary() {
  
  // --- HELPER: Check Boolean ---
  const checkBoolean = (value) => {
    if (value === true || value === "true" || value === "Yes" || value === 1) return true;
    return false;
  };

  // --- COLUMNS ---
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
      cell: (info) => {
        const val = info.getValue();
        if (!val) return "N/A";
        const d = new Date(val);
        return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
      },
    },
    {
        accessorKey: "reinvested",
        header: "Reinvested",
        cell: (info) => checkBoolean(info.getValue()) ? "Yes" : "No",
    },
    {
      accessorKey: "agreementDate",
      header: "Agreement Date",
      cell: (info) => {
        const val = info.getValue();
        if (!val) return "N/A";
        const d = new Date(val);
        return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
      },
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
      cell: (info) => {
        const val = info.getValue();
        if (!val) return "N/A";
        const d = new Date(val);
        return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
      },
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
      accessorKey: "description",
      header: "Description",
      cell: (info) => info.getValue()?.toString().slice(0, 50) || "-",
    },
  ];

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
  const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });
 // 1. Update Initial State to support Range (Start/End)
  const [filterValues, setFilterValues] = useState({ 
    startFy: "", 
    endFy: "", 
    investor: [] 
  });

  // ... keep existing code ...

  // 2. Add this NEW Memoized calculation for Excel Data just before the return()
 // 2. Add this NEW Memoized calculation for Excel Data
  const downloadData = useMemo(() => {
    if (!fySummary || fySummary.length === 0) return [];

    // Helper: Handles "Yes", "yes ", "true", true, 1, etc.
    const isTrue = (val) => {
       if (val === true || val === 1) return true;
       if (typeof val === "string") {
          const cleanVal = val.trim().toLowerCase(); // Remove spaces and lowercase
          return cleanVal === "true" || cleanVal === "yes";
       }
       return false;
    };

    // Helper: Handles numbers with commas (e.g., "50,000") or standard numbers
    const getAmount = (val) => {
       if (typeof val === 'number') return val;
       if (!val) return 0;
       // Remove commas if present and convert
       return Number(String(val).replace(/,/g, '')) || 0;
    };

    // --- UPDATED TOTAL LOGIC ---
    const totalInvestment = fySummary.reduce((sum, item) => {
      const val = getAmount(item.amount);
      
      const isReinvested = isTrue(item.reinvested);
      const isAddToPrincipal = isTrue(item.addToPrincipal);

      // RULE 1: Fresh Investment (Reinvested is False) -> ADD
      if (!isReinvested) {
        return sum + val;
      }

      // RULE 2: Reinvestment (Reinvested is True) -> ONLY Add if addToPrincipal is True
      if (isReinvested && isAddToPrincipal) {
        return sum + val;
      }

      // RULE 3: Reinvestment (Reinvested is True) AND addToPrincipal is False -> DO NOT ADD
      return sum;
    }, 0);

    const totalReturns = fySummary.reduce((sum, item) => sum + getAmount(item.consolidatedProfit), 0);
    const totalCurrentReturns = fySummary.reduce((sum, item) => sum + getAmount(item.currentYearReturns), 0);
    const totalReinvestedAmount = fySummary.reduce((sum, item) => sum + getAmount(item.reinvestedAmount), 0);

    // Create a Total Row Object
    const totalRow = {
      investId: "TOTALS",
      yearSummaryId: { year: "" },
      investorId: { name: "" },
      date: "",
      amount: totalInvestment, // <--- Correctly Calculated Total
      reinvested: "",
      // reinvestedAmount: totalReinvestedAmount,
      agreementDate: "",
      lockinYears: "",
      maturityDate: "",
      shareRatio: "",
      currentYearReturns: totalCurrentReturns,
      previousYearDueProfit: "",
      consolidatedProfit: totalReturns,
      returnsOnInvestment: ""
    };

    // Return Data + Total Row appended at the end
    return [...fySummary, totalRow];
  }, [fySummary]);
  const navigate = useNavigate();

  const handleToggle = (newView) => setView(newView);
  const ALL_YEARS_VALUE = "ALL";

  const getCurrentFinancialYear = () => {
    const today = new Date();
    const year = today.getFullYear();
    return `${year - 1}-${year}`;
  };

  // --- INITIALIZATION ---
  useEffect(() => {
    const allData = individualSummaryContext || [];
    setAllFySummary(allData);

    const currentFYLabel = getCurrentFinancialYear();
    const currentFyObject = (summaryContext || []).find((s) => s.year === currentFYLabel);

    if (currentFyObject) {
      const filtered = allData.filter(
        (item) => item?.yearSummaryId?._id === currentFyObject._id
      );
      setFySummary(filtered);
      calculateAndSetStats(filtered, allData, { fySummary: [currentFYLabel], investor: [] });
    } else {
      setFySummary(allData);
      calculateAndSetStats(allData, allData, { fySummary: [], investor: [] });
    }

    fetchOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [individualSummaryContext, investorContext, summaryContext]);

  const fetchOptions = () => {
    setInvestorOptions(
      (investorContext || []).map((inv) => ({
        value: inv?._id,
        label: inv?.name,
      }))
    );
    setFOptions(
      (summaryContext || []).map((s) => ({
        value: s?._id,
        label: s?.year,
      }))
    );
    const fyLabels = (summaryContext || [])
      .map((s) => s?.year)
      .filter(Boolean)
      .sort((a, b) => {
        const aStart = parseInt(a.split("-")[0]) || 0;
        const bStart = parseInt(b.split("-")[0]) || 0;
        return bStart - aStart;
      });
    setFyOptions(fyLabels);
  };

  // --- HANDLERS ---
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
      
      const merged = { ...filterValues };
      applyFilters(merged, newAllData);
      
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

    applyFilters({ ...filterValues }, newAllData);
  };

  const handleEdit = (summary) => {
    setEditFySummary(summary);
    setShowModal(true);
  };

  const handleRowClick = (row) => {};

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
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
      console.error(err);
      setInfoDialog({ open: true, type: "error", message: "Failed to delete summary." });
    }
  };

  // ---------------------
  // STATS CALCULATION LOGIC (STRICT RULES)
  // ---------------------
  const calculateAndSetStats = (filteredData, fullData, currentFilters) => {
    // 1. Identify which Investments are currently visible based on filters
    const visibleInvestIds = new Set(filteredData.map(item => item.investId));

    // 2. Get ALL records for these visible investments (full history required for correct math)
    const relevantRecords = fullData.filter(item => visibleInvestIds.has(item.investId));

    // 3. Group by Invest ID
    const investmentGroups = {};
    relevantRecords.forEach(item => {
        if (!investmentGroups[item.investId]) {
            investmentGroups[item.investId] = [];
        }
        investmentGroups[item.investId].push(item);
    });

    let grandTotalInvestment = 0;
    let grandTotalReturns = 0;

    // 4. Calculate Stats per Investment
    Object.values(investmentGroups).forEach(group => {
        let groupInitial = 0;
        let groupAdditions = 0; // Amount added to principal via reinvestment

        // A. Find Initial Investment 
        // Logic: Look ONLY at records where reinvested is FALSE.
        group.forEach(inv => {
            const isReinvested = checkBoolean(inv.reinvested);
            const amt = Number(inv.amount) || 0;
            
            // If it is NOT a reinvestment, it counts as Initial Principal
            if (!isReinvested) {
                // We take the max found to handle potential duplicate entries for the same base investment
                if (amt > groupInitial) groupInitial = amt;
            }
        });

        // B. Find Reinvestments added to Principal
        // Logic: Look ONLY at records where reinvested is TRUE AND addToPrincipal is TRUE.
        group.forEach(inv => {
            const isReinvested = checkBoolean(inv.reinvested);
            const addToPrincipal = checkBoolean(inv.addToPrincipal);
            const rAmount = Number(inv.reinvestedAmount) || 0; // Use reinvestedAmount for the increment

            if (isReinvested && addToPrincipal) {
                groupAdditions += rAmount;
            }
        });

        // C. Calculate Returns (Sum of consolidatedProfit from all records in group)
        const investmentReturns = group.reduce((sum, inv) => sum + (Number(inv.consolidatedProfit) || 0), 0);

        // D. Aggregate to Grand Totals
        grandTotalInvestment += (groupInitial + groupAdditions);
        grandTotalReturns += investmentReturns;
    });

    setInvestorStats({
        investors: currentFilters.investor,
        totalInvestment: grandTotalInvestment,
        totalReturns: grandTotalReturns,
        total: grandTotalInvestment + grandTotalReturns,
    });
    
    setFilterValues(currentFilters);
  };

  // ---------------------
  // FILTERING LOGIC
  // ---------------------
// --- UPDATED FILTERING LOGIC ---
  const applyFilters = (filters, dataset = allFySummary) => {
    const startFy = filters.startFy;
    const endFy = filters.endFy;
    const investorFilter = Array.isArray(filters?.investor) ? filters.investor : [];

    let filtered = [...dataset];

    // 1. Filter by Year Range
    if (startFy && endFy) {
      filtered = filtered.filter((item) => {
        const itemYear = item?.yearSummaryId?.year;
        if (!itemYear) return false;
        
        // Extract the first part of the year (e.g., "2024" from "2024-2025")
        const itemStartYear = parseInt(itemYear.split("-")[0]);
        const filterStartYear = parseInt(startFy.split("-")[0]);
        const filterEndYear = parseInt(endFy.split("-")[0]);

        return itemStartYear >= filterStartYear && itemStartYear <= filterEndYear;
      });
    }

    // 2. Filter by Investor
    if (investorFilter.length > 0) {
      filtered = filtered.filter((p) => investorFilter.includes(p?.investorId?.name));
    }

    setFySummary(filtered);

    // Calculate Stats
    calculateAndSetStats(filtered, dataset, filters);
    setFilterValues(filters);
  };

  // --- UPDATED HANDLERS ---
  
// ... existing handleYearRangeChange code ...
  const handleYearRangeChange = (type, value) => {
    const newFilters = { ...filterValues, [type]: value };
    
    // Auto-select corresponding end/start if empty to make range valid immediately
    if (type === "startFy" && !newFilters.endFy) newFilters.endFy = value;
    if (type === "endFy" && !newFilters.startFy) newFilters.startFy = value;

    applyFilters(newFilters);
  };

  // 👇👇 PASTE THE MISSING FUNCTION HERE 👇👇
  const onApplyFilterComp = (filtersFromComp) => {
    const merged = {
      ...filterValues, 
      investor: filtersFromComp?.investor || [], 
    };
    applyFilters(merged);
  };
  // 👆👆 -------------------------------- 👆👆

 
 const chartsByYear = useMemo(() => {
    // 1. Get unique years from the currently filtered data
    let yearsToRender = Array.from(new Set(fySummary.map((s) => s?.yearSummaryId?.year).filter(Boolean)));

    // 2. Sort years ascending (e.g. 2023-2024, 2024-2025)
    yearsToRender.sort((a, b) => {
       const startA = parseInt(a.split("-")[0]) || 0;
       const startB = parseInt(b.split("-")[0]) || 0;
       return startA - startB;
    });

    // Helper to clean numbers (remove commas, handle strings) for the Chart
    const getVal = (val) => {
       if (typeof val === 'number') return val;
       if (!val) return 0;
       // Remove commas and convert to number
       return Number(String(val).replace(/,/g, '')) || 0;
    };

    const result = yearsToRender.map((yearLabel) => {
      const items = (fySummary || [])
        .filter((r) => r?.yearSummaryId?.year === yearLabel)
        .map((inv) => ({
          year: yearLabel,
          investId: inv?.investId,
          // --- FIX: Parse numbers so bars render correctly ---
          consolidatedProfit: getVal(inv?.consolidatedProfit), 
          investment: getVal(inv?.amount),
          investor: inv?.investorId?.name,
        }));
      return { year: yearLabel, items };
    });

    return result;
  }, [fySummary]);

  const displayedCards = useMemo(() => {
    const search = (globalFilter || "").toLowerCase();
    if (!search) return fySummary;
    return fySummary.filter((summary) => {
      return (
        (summary.year || "").toString().toLowerCase().includes(search) ||
        (summary.customId || "").toString().toLowerCase().includes(search) ||
        (summary.investorId?.name || "").toString().toLowerCase().includes(search)
      );
    });
  }, [fySummary, globalFilter]);

  // --- RENDER ---
  return (
    <>
      <div className="sticky top-12 z-50 flex justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full pe-6 ps-4 py-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center ">
            <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
            <Input
              type="text"
              placeholder="Search Individual Summary..."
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

         {/* New Range Selectors */}
          <div className="flex items-center gap-2 bg-accent rounded-md px-2 py-1 border">
            <span className="text-xs font-medium text-muted-foreground">FY Range:</span>
            
            {/* Start Year */}
            <select
              className="bg-transparent text-sm focus:outline-none cursor-pointer"
              value={filterValues.startFy}
              onChange={(e) => handleYearRangeChange("startFy", e.target.value)}
            >
              <option value="">Start Year</option>
              {/* Sort options usually descending, reverse for Start year convenience if needed */}
              {[...fyOptions].reverse().map((fy) => (
                <option key={`start-${fy}`} value={fy}>{fy}</option>
              ))}
            </select>

            <span className="text-muted-foreground">-</span>

            {/* End Year */}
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
            
            {/* Clear Button */}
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
            }}
            onSubmit={handleAddFySummary}
            onEdit={handleEditFySummary}
            editIndSummary={editFySummary}
          />

          {investorStats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Investment"
                value={formatCurrency(investorStats.totalInvestment)}
                icon={<ReceiptIndianRupee className="w-5 h-5" />}
              />
              <StatsCard
                title="Returns"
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

        <ReportDownloader
  data={downloadData} // Use the new variable with totals included
  title={`Investment Report (${filterValues.startFy || "Start"} to ${filterValues.endFy || "End"})`}
  columns={[
    { header: "Investment Id", key: "investId" },
    { header: "Financial Year", key: "yearSummaryId.year" },
    { header: "Investor Name", key: "investorId.name" },
    { header: "Date of Investment", key: "date", type: "date" },
    { header: "Investment Amount", key: "amount" }, // Total will appear here
    { header: "Reinvested", key: "reinvested", cell: (val) => val === "" ? "" : (checkBoolean(val) ? "Yes" : "No") },
    { header: "Reinvested Amount", key: "reinvestedAmount" },
    { header: "Lockin Years", key: "lockinYears" },
    { header: "Maturity Date", key: "maturityDate", type: "date" },
    { header: "Share Ratio", key: "shareRatio" },
    { header: "Current Year Returns", key: "currentYearReturns" },
    { header: "Previous Year Due Returns", key: "previousYearDueProfit" },
    { header: "Consolidated Investment Profit", key: "consolidatedProfit" }, // Total will appear here
    { header: "Returns On Investment Ratio", key: "returnsOnInvestment" },
  ]}
/>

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
                data={fySummary}
                columns={fySummaryColumns}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                onRowClick={handleRowClick}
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
                        <span>Consolidated Investment Profit:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(summary.consolidatedProfit)} </span>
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