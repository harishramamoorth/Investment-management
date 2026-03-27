// import React, { useEffect, useState } from "react";
// import { StatsCard } from "@/components/dashboard/StatsCard";
// import ReportDownloader from "@/components/Report/ReportDownloader";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { ReceiptIndianRupee, Tags, User, Calendar, TrendingUp, Clock, CheckCircle, XCircle, RefreshCw, RotateCcw, CreditCard, DollarSign, FileText, Repeat, IndianRupee, CalendarClock, Minus } from "lucide-react";
// import { useData } from "@/context/DataContext";
// import BarChartOverview from "@/components/dashboard/BarCharOverview";
// import { useParams } from "react-router-dom";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import DataTable from "@/components/Table/DataTable";

// function InvestorDetail() {
  
//   // --- HELPERS FOR COLUMNS ---
//   const formatDateCell = (info) => {
//     const val = info.getValue();
//     if (!val) return "-";
//     const d = new Date(val);
//     if (isNaN(d.getTime())) return "-";
//     return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//   };

//   const formatCurrency = (amount) =>
//     new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount || 0);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return "N/A";
//     return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//   };

//   // --- HELPER: ROBUST BOOLEAN CHECK ---
//   const checkBoolean = (value) => {
//     if (value === true || value === "true" || value === "Yes") return true;
//     return false;
//   };

//   // --- COLUMNS CONFIG ---
//   const investmentColumns = [
//     { accessorKey: "investId", header: "Investment ID" },
//     {
//       accessorKey: "yearSummaryId",
//       header: "Financial Year",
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
//     { accessorKey: "date", header: "Investment Date", cell: formatDateCell },
//     { accessorKey: "agreementDate", header: "Agreement Date", cell: formatDateCell },
//     { accessorKey: "amount", header: "Investment Amount", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { 
//       accessorKey: "lockinYears", 
//       header: "Lockin Years",
//       cell: (info) => {
//         const lockinYears = info.getValue();
//         if (lockinYears === null || lockinYears === undefined) return "N/A";
//         return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//       }
//     },
//     { accessorKey: "maturityDate", header: "Maturity Date", cell: formatDateCell },
//     { accessorKey: "shareRatio", header: "Share Ratio", cell: (info) => `${info.getValue()} %` },
//     { accessorKey: "currentYearReturns", header: "Current Year Returns", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "previousYearDueProfit", header: "Previous Year Due Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "consolidatedProfit", header: "Consolidated Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "returnsOnInvestment", header: "Returns On Investment", cell: (info) => `${info.getValue()} %` },
//     { accessorKey: "description", header: "Description", cell: (info) => info.getValue()?.toString().slice(0, 50) || "-" },
//     { 
//       accessorKey: "reinvested", 
//       header: "Reinvested", 
//       cell: (info) => {
//         const value = info.getValue();
//         return checkBoolean(value) ? "Yes" : "No";
//       },
//     },
//     { 
//       accessorKey: "addToPrincipal", 
//       header: "Add to Principal", 
//       cell: (info) => {
//         const value = info.getValue();
//         return checkBoolean(value) ? "Yes" : "No";
//       },
//     },
//     { accessorKey: "reinvestedAmount", header: "Reinvested Amount", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "reinvestedDescription", header: "Reinvestment Description", cell: (info) => info.getValue()?.toString().slice(0, 50) || "-" },
//     {
//       accessorKey: "status",
//       header: "Payment Status",
//       cell: (info) => {
//         const status = info.getValue();
//         return checkBoolean(status) ? (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
//             <CheckCircle className="w-3 h-3" /> PAID
//           </span>
//         ) : (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
//             <XCircle className="w-3 h-3" /> UNPAID
//           </span>
//         );
//       },
//     },
//     { accessorKey: "paidInvestmentAmount", header: "Paid Investment", cell: (info) => formatCurrency(info.getValue()) || "-" },
//     { accessorKey: "paidInvestmentDate", header: "Principal Paid Date", cell: formatDateCell },
//     { accessorKey: "paidReturnsAmount", header: "Paid Returns", cell: (info) => formatCurrency(info.getValue()) || "-" },
//     { accessorKey: "paidReturnsDate", header: "Returns Paid Date", cell: formatDateCell },
//     {
//       accessorKey: "paymentStatus",
//       header: "Payment Status Details",
//       cell: (info) => {
//         const status = info.getValue();
//         if (!status) return "N/A";
//         const statusParts = status.split("|");
//         const returnStatus = statusParts[0]?.trim();
//         const principalStatus = statusParts[1]?.trim();
        
//         const isAccumulating = returnStatus?.includes("ACCUMULATING");
//         const isLocked = principalStatus?.includes("LOCKED-IN");
        
//         return (
//           <div className="flex flex-col gap-1">
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${isAccumulating ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
//               {returnStatus || "N/A"}
//             </div>
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${isLocked ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
//               {principalStatus || "N/A"}
//             </div>
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "action",
//       header: "Action Required",
//       cell: (info) => {
//         const action = info.getValue();
//         if (!action) return "-";
//         return <div className="text-sm text-muted-foreground max-w-xs">{action}</div>;
//       },
//     },
//     {
//       id: "investmentStatus",
//       header: "Investment Status",
//       cell: (info) => {
//         const investment = info.row.original;
//         const isMatured = checkIfMatured(investment.maturityDate);
//         const isReinvested = getIsReinvested(investment);
        
//         return (
//           <div className="flex flex-col gap-1">
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${isMatured ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'}`}>
//               {isMatured ? <><XCircle className="w-3 h-3" /> <span>MATURED</span></> : <><CheckCircle className="w-3 h-3" /> <span>ACTIVE</span></>}
//             </div>
//             {isReinvested && (
//               <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                 <RotateCcw className="w-3 h-3" /> <span>REINVESTED</span>
//               </div>
//             )}
//           </div>
//         );
//       },
//     },
//   ];
  
//   const { individualSummaryContext } = useData();
//   const { id } = useParams();

//   const [filteredList, setFilteredList] = useState([]);
//   const [financialYears, setFinancialYears] = useState([]);
//   const [selectedFY, setSelectedFY] = useState("ALL");
//   const [fullList, setFullList] = useState([]);
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [stats, setStats] = useState({
//     totalOriginalInvestment: 0,
//     totalOriginalReturns: 0,
//     totalInvestmentPaid: 0,
//     totalReturnsPaid: 0,
//     netInvestmentDue: 0,
//     netReturnsDue: 0,
//     netTotalDue: 0,
//     totalPortfolioValue: 0,
//     totalPaidAmount: 0,
//     activeInvestments: 0,
//     maturedInvestments: 0,
//     reinvestedInvestments: 0,
//     paidInvestments: 0,
//     unpaidInvestments: 0,
//     totalReinvestedAmount: 0,
//     totalReinvestedToPrincipal: 0,
//     reinvestedInvestmentIds: []
//   });
//   const [investorInfo, setInvestorInfo] = useState(null);
  
//   const handleToggle = (newView) => setView(newView);
  
//   // --- HELPER FUNCTIONS ---
//   const getYear = (yearSummaryId) => {
//     if (!yearSummaryId) return null;
//     return yearSummaryId.year || null;
//   };

//   const sortInvestmentsByYear = (investments) => {
//     return [...investments].sort((a, b) => {
//       const yearA = getYear(a.yearSummaryId) || "";
//       const yearB = getYear(b.yearSummaryId) || "";
//       return yearA.localeCompare(yearB);
//     });
//   };

//   const checkIfMatured = (maturityDate) => {
//     if (!maturityDate) return false;
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     return maturity < today;
//   };

//   const getIsReinvested = (investment) => {
//     if (!investment) return false;
//     return checkBoolean(investment.reinvested);
//   };

//   const getAddToPrincipal = (investment) => {
//     return checkBoolean(investment.addToPrincipal);
//   };

//   const getIsPaid = (investment) => {
//     if (!investment) return false;
//     return checkBoolean(investment.status);
//   };

//   const calculateDaysRemaining = (maturityDate) => {
//     if (!maturityDate) return 0;
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     const diffTime = maturity - today;
//     return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//   };

//   const getCurrentFinancialYear = () => {
//     const today = new Date();
//     const year = today.getFullYear();
//     const month = today.getMonth() + 1;
//     if (month >= 4) {
//       return `${year}-${year + 1}`;
//     } else {
//       return `${year - 1}-${year}`;
//     }
//   };

//   const isCurrentFinancialYear = (yearStr) => {
//     if (!yearStr) return false;
//     return yearStr === getCurrentFinancialYear();
//   };

//   const shouldShowScheduledMessage = (investment) => {
//     const currentReturns = investment.currentYearReturns || 0;
//     const consolidatedProfit = investment.consolidatedProfit || 0;
//     const returnsOnInvestment = investment.returnsOnInvestment || 0;
//     return currentReturns === 0 && consolidatedProfit === 0 && returnsOnInvestment === 0;
//   };

//   const isFutureYear = (yearStr) => {
//     if (!yearStr) return false;
//     const today = new Date();
//     const currentYear = today.getFullYear();
//     const startYear = parseInt(yearStr.split('-')[0]);
//     return startYear > currentYear;
//   };

//   // --- CORE CALCULATION LOGIC (Global Stats) ---
//   const calculateNetAmounts = (investments) => {
//     const investmentMap = {};

//     investments.forEach(inv => {
//       const investId = inv.investId;
      
//       // Initialize if new
//       if (!investmentMap[investId]) {
//         investmentMap[investId] = {
//           basePrincipal: 0,
//           reinvestedToPrincipal: 0,   // Amount ADDED to principal (for math)
//           totalProfit: 0,
//           paidInv: 0,
//           paidRet: 0,
//           maturityDate: inv.maturityDate,
//           reinvested: false,
//           hasPaid: false
//         };
//       }

//       // A. PRINCIPAL: Take the maximum amount found for this ID
//       // Prevents 0 from overwriting the main investment amount
//       const currentAmount = Number(inv.amount) || 0;
//       if (currentAmount > investmentMap[investId].basePrincipal) {
//         investmentMap[investId].basePrincipal = currentAmount;
//       }

//       // B. REINVESTMENT LOGIC
//       const isReinvested = checkBoolean(inv.reinvested);
//       const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
//       const rAmount = Number(inv.reinvestedAmount) || 0;
      
//       if (isReinvested) {
//         investmentMap[investId].reinvested = true;
        
//         // CRITICAL: Only add to the *Math Principal* if "Add to Principal" is YES
//         if (shouldAddToPrincipal) {
//             investmentMap[investId].reinvestedToPrincipal += rAmount;
//         }
//       }

//       // C. PROFITS
//       investmentMap[investId].totalProfit += (Number(inv.consolidatedProfit) || 0);

//       // D. PAYMENTS
//       const isPaid = checkBoolean(inv.status);
//       const shouldDeduct = checkBoolean(inv.deductFromTotal);

//       if (isPaid) {
//         investmentMap[investId].hasPaid = true;
//         if (shouldDeduct) {
//           investmentMap[investId].paidInv += (Number(inv.paidInvestmentAmount) || 0);
//           investmentMap[investId].paidRet += (Number(inv.paidReturnsAmount) || 0);
//         }
//       }

//       // Maturity Date
//       if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
//         investmentMap[investId].maturityDate = inv.maturityDate;
//       }
//     });

//     // Aggregate Totals
//     let tInv = 0, tRet = 0, tPInv = 0, tPRet = 0;
//     let active = 0, matured = 0, reinvestedCount = 0;
//     let totalReinvestedPrincipal = 0;

//     Object.values(investmentMap).forEach(item => {
//       // Total Investment = Base + (Reinvested ONLY if flag was true)
//       tInv += (item.basePrincipal + item.reinvestedToPrincipal);
      
//       tRet += item.totalProfit;
//       tPInv += item.paidInv;
//       tPRet += item.paidRet;
      
//       totalReinvestedPrincipal += item.reinvestedToPrincipal;

//       if (item.reinvested) reinvestedCount++;
//       if (checkIfMatured(item.maturityDate)) matured++; else active++;
//     });

//     return {
//       totalOriginalInvestment: tInv,
//       totalOriginalReturns: tRet,
//       totalInvestmentPaid: tPInv,
//       totalReturnsPaid: tPRet,
//       netInvestmentDue: Math.max(0, tInv - tPInv),
//       netReturnsDue: Math.max(0, tRet - tPRet),
//       netTotalDue: Math.max(0, (tInv + tRet) - (tPInv + tPRet)),
//       totalPortfolioValue: tInv + tRet,
//       totalPaidAmount: tPInv + tPRet,
//       activeInvestments: active,
//       maturedInvestments: matured,
//       reinvestedInvestments: reinvestedCount,
//       totalReinvestedToPrincipal: totalReinvestedPrincipal,
//       paidInvestments: 0, 
//       unpaidInvestments: 0, 
//       reinvestedInvestmentIds: []
//     };
//   };

//   // --- EFFECTS ---
//   useEffect(() => {
//     const allRecords = individualSummaryContext.filter((i) => i.investorId._id === id);

//     // 1. Math logic: Background work uses ALL records (hidden + visible)
//     const totalStats = calculateNetAmounts(allRecords);
//     setStats(totalStats);

//     // 2. Dashboard logic: Only show records where showOnDashboard is not false
//     const visibleOnly = allRecords.filter(item => item.showOnDashboard !== false);
//     setFullList(visibleOnly);

//     // 3. Financial Years
//     const years = [...new Set(visibleOnly.map((x) => getYear(x.yearSummaryId)).filter(y => y))].sort();
//     setFinancialYears(years);

//     if (allRecords.length > 0) setInvestorInfo(allRecords[0].investorId);
//   }, [individualSummaryContext, id]);

//   useEffect(() => {
//     if (!individualSummaryContext) return;
//     const allRecords = individualSummaryContext.filter((i) => i.investorId._id === id);

//     if (selectedFY === "ALL") {
//        const visibleOnly = allRecords.filter(item => item.showOnDashboard !== false);
//        setFilteredList(visibleOnly);
//        setStats(calculateNetAmounts(allRecords));
//     } else {
//        const recordsInFY = allRecords.filter(i => getYear(i.yearSummaryId) === selectedFY);
//        setFilteredList(recordsInFY.filter(item => item.showOnDashboard !== false));
//        setStats(calculateNetAmounts(recordsInFY));
//     }
//   }, [selectedFY, individualSummaryContext, id]);

//   const investmentGroups = fullList.reduce((acc, item) => {
//     if (!acc[item.investId]) acc[item.investId] = [];
//     acc[item.investId].push(item);
//     return acc;
//   }, {});

//   const getFilteredInvestmentGroups = () => {
//     if (selectedFY === "ALL") {
//       return investmentGroups;
//     }
//     const filteredGroups = {};
//     Object.keys(investmentGroups).forEach(investId => {
//       const filteredYears = investmentGroups[investId].filter(
//         item => {
//           const year = getYear(item.yearSummaryId);
//           return year === selectedFY;
//         }
//       );
//       if (filteredYears.length > 0) {
//         filteredGroups[investId] = filteredYears;
//       }
//     });
//     return filteredGroups;
//   };

//   const formatLockinYears = (lockinYears) => {
//     if (lockinYears === null || lockinYears === undefined) return "N/A";
//     if (lockinYears % 1 !== 0) {
//       return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//     } else {
//       return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//     }
//   };

//   return (
//     <div className="space-y-6 px-6">

//       {/* Investor Info Header */}
//       {investorInfo && (
//         <div className="border rounded-xl p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
//               <User className="w-8 h-8 text-primary" />
//             </div>
//             <div>
//               <h2 className="text-2xl font-bold">{investorInfo.name}</h2>
//               <p className="text-muted-foreground">
//                 Investor ID: {investorInfo.customId || investorInfo._id}
//               </p>
//               <div className="flex items-center gap-4 mt-2">
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
//                   <span className="text-sm font-medium">{stats.activeInvestments} Active</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-red-500"></div>
//                   <span className="text-sm font-medium">{stats.maturedInvestments} Matured</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-blue-500"></div>
//                   <span className="text-sm font-medium">{stats.reinvestedInvestments} Reinvested</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Financial Year Filter */}
//       <div className="w-full flex justify-between items-center">
//         <div className="relative">
//           <select
//             className="border rounded-lg px-4 py-2 pr-10 bg-white dark:bg-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
//             value={selectedFY}
//             onChange={(e) => setSelectedFY(e.target.value)}
//           >
//             <option value="ALL">All Years</option>
//             {financialYears.map((yr) => (
//               <option key={yr} value={yr}>
//                 {yr}
//               </option>
//             ))}
//           </select>
//           <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
//         </div>

//         <div className="flex items-center gap-3">
//           <ReportDownloader 
//             data={filteredList}
//             title={`Investment Report - ${selectedFY}`}
//             columns={investmentColumns}
//           />
//           <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
//         </div>
//       </div>

//       {/* Main Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
//         <StatsCard
//           title={`Total Investment Principal ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.netInvestmentDue)}
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Total capital invested"
//         />
//         <StatsCard
//           title={`Total Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.netReturnsDue)}
//           icon={<TrendingUp className="w-5 h-5" />}
//           description="Returns earned"
//         />
//         <StatsCard
//           title={`Portfolio Value ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.netTotalDue)}
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Investment + Returns"
//         />
//         <StatsCard
//           title="Active"
//           value={stats.activeInvestments}
//           icon={<CheckCircle className="w-5 h-5 text-green-600" />}
//           description="Active investments"
//         />
//         <StatsCard
//           title="Matured"
//           value={stats.maturedInvestments}
//           icon={<XCircle className="w-5 h-5 text-red-600" />}
//           description="Matured investments"
//         />
//         <StatsCard
//           title="Reinvested"
//           value={stats.reinvestedInvestments}
//           icon={<RefreshCw className="w-5 h-5 text-blue-600" />}
//           description="Reinvested investments"
//         />
//       </div>

//       {/* Payment Status Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatsCard
//            title=" Total Investment Returned"
//            value={formatCurrency(stats.totalInvestmentPaid)}
//            icon={<ReceiptIndianRupee className="w-5 h-5" />}
//            description="Investment amount returned to investor"
//         />
//         <StatsCard
//            title=" Total Returns Paid"
//            value={formatCurrency(stats.totalReturnsPaid)}
//            icon={<ReceiptIndianRupee className="w-5 h-5" />}
//            description="Returns paid to investor"
//         />
        
//         <StatsCard
//            title="Total Amount Paid"
//            value={formatCurrency(stats.totalPaidAmount)}
//            icon={<IndianRupee className="w-5 h-5 text-green-600" />}
//            description={investorInfo?.customId ==="IN00013"?"Paid to returns on 21 may 2024":"Total amount paid to investor"}
//         />
//         <StatsCard
//            title=" Remaining Investment "
//            value={formatCurrency(stats.netInvestmentDue)}
//            icon={<Minus className="w-5 h-5 text-amber-600" />}
//            description="Investment amount pending"
//         />
//         <StatsCard
//            title=" Remaining Returns "
//            value={formatCurrency(stats.netReturnsDue)}
//            icon={<Minus className="w-5 h-5 text-amber-600" />}
//            description="Returns amount pending"
//         />
//       </div>

//       {/* Investment Details - Table View */}
//       {view === "table" && (
//         <div>
//           <DataTable
//             data={filteredList}
//             columns={investmentColumns}
//             globalFilter={globalFilter}
//             onGlobalFilterChange={setGlobalFilter}
//           />
//         </div>
//       )}

//       {/* Investment Details - Card View */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
//         {view === "card" && ( 
//           <>
//             {Object.entries(getFilteredInvestmentGroups()).map(([investId, investments]) => {
//               const sortedInvestments = sortInvestmentsByYear(investments);
//               const latestInvestment = sortedInvestments[sortedInvestments.length - 1];
//               if (!latestInvestment) return null;

//               const isMatured = checkIfMatured(latestInvestment.maturityDate);
//               const daysRemaining = calculateDaysRemaining(latestInvestment.maturityDate);
//               const hasAnyReinvestment = sortedInvestments.some(inv => getIsReinvested(inv));
//               const hasAddToPrincipal = sortedInvestments.some(inv => getAddToPrincipal(inv));

//               // --- 1. CARD CALCULATION LOGIC ---

//               // A. Base Principal: Max amount entered for this ID (ignores 0s in reinvestment years)
//               const basePrincipal = Math.max(...sortedInvestments.map(inv => Number(inv.amount) || 0));

//               // B. Reinvestment Additions: Only sum amounts where "addToPrincipal" is true
//               const reinvestedToPrincipal = sortedInvestments.reduce((sum, inv) => {
//                 const isReinvested = checkBoolean(inv.reinvested);
//                 const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
                
//                 // CRITICAL FIX: Only add if BOTH are true.
//                 if (isReinvested && shouldAddToPrincipal) {
//                   return sum + (Number(inv.reinvestedAmount) || 0);
//                 }
//                 // If shouldAddToPrincipal is FALSE, we return sum (do NOT add)
//                 return sum;
//               }, 0);

//               // D. Final Total Investment Calculation (Base + Approved Reinvestments)
//               const totalInvestmentWithReinvestment = basePrincipal + reinvestedToPrincipal;

//               const totalReturns = sortedInvestments.reduce((sum, inv) => sum + (Number(inv.consolidatedProfit) || 0), 0);
//               const totalPaidInvestment = sortedInvestments.reduce((sum, inv) => sum + (Number(inv.paidInvestmentAmount) || 0), 0);
//               const totalPaidReturns = sortedInvestments.reduce((sum, inv) => sum + (Number(inv.paidReturnsAmount) || 0), 0);
//               const hasPaidYear = sortedInvestments.some(inv => getIsPaid(inv));
              
//               // Net calculations using the corrected total
//               const netInvestment = Math.max(0, totalInvestmentWithReinvestment - totalPaidInvestment);
//               const netReturns = Math.max(0, totalReturns - totalPaidReturns);
//               const netTotal = netInvestment + netReturns;
//               const totalCashGiven = totalPaidInvestment + totalPaidReturns;
              
//               // ROI calculation uses the Calculated Total Investment as the denominator
//               const totalROI = totalInvestmentWithReinvestment > 0 ? ((totalReturns / totalInvestmentWithReinvestment) * 100).toFixed(2) : 0;
              
//               const allYears = sortedInvestments
//                 .map(inv => getYear(inv.yearSummaryId))
//                 .filter(year => year !== null)
//                 .sort((a, b) => {
//                   const startYearA = parseInt(a.split('-')[0]);
//                   const startYearB = parseInt(b.split('-')[0]);
//                   return startYearA - startYearB;
//                 });
              
//               const yearsList = allYears.join(", ");
              
//               return (
//                 <Card key={investId} className="border-muted-foreground/20 hover:shadow-md transition-shadow">
//                   <CardHeader className="pb-3">
//                     <div className="flex items-start justify-between">
//                       <div className="flex-1">
//                         <div className="flex flex-wrap items-center gap-2 mb-2">
//                           <CardTitle className="text-lg font-semibold">
//                             {investId}
//                           </CardTitle>
                          
//                           <div className="flex flex-wrap gap-2">
//                             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
//                               isMatured 
//                                 ? 'bg-red-100 text-red-800 border border-red-200' 
//                                 : 'bg-green-100 text-green-800 border border-green-200'
//                             }`}>
//                               {isMatured ? (
//                                 <>
//                                   <XCircle className="w-3 h-3" />
//                                   <span>MATURED</span>
//                                 </>
//                               ) : (
//                                 <>
//                                   <CheckCircle className="w-3 h-3" />
//                                   <span>ACTIVE</span>
//                                 </>
//                               )}
//                             </div>
                            
//                             {hasAnyReinvestment && (
//                               <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
//                                 hasAddToPrincipal 
//                                   ? 'bg-blue-100 text-blue-800 border border-blue-200' 
//                                   : 'bg-purple-100 text-purple-800 border border-purple-200'
//                               }`}>
//                                 <RotateCcw className="w-3 h-3" />
//                                 <span>{hasAddToPrincipal ? 'REINVESTED TO PRINCIPAL' : 'REINVESTED'}</span>
//                               </div>
//                             )}
//                           </div>
//                         </div>
                        
//                         <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
//                           <span className="flex items-center gap-1">
//                             <Tags className="w-3 h-3" />
//                             Financial Years: {yearsList || "N/A"}
//                           </span>
//                           <span className="flex items-center gap-1">
//                             <Calendar className="w-3 h-3" />
//                             Lock-in Period: {formatLockinYears(latestInvestment?.lockinYears)}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </CardHeader>
              
//                   <CardContent className="space-y-4">
//                     {/* Investment Summary */}
//                     <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
//                       <div className="grid grid-cols-2 gap-3">
//                         <div>
//                           <p className="text-sm text-muted-foreground">Total Investment</p>
//                           <p className="font-bold text-lg">{formatCurrency(totalInvestmentWithReinvestment)}</p>
//                           {reinvestedToPrincipal > 0 && (
//                              <p className="text-xs text-blue-600">
//                                (+{formatCurrency(reinvestedToPrincipal)} added to principal)
//                              </p>
//                           )}
//                           {totalPaidInvestment > 0 && (
//                             <p className="text-xs text-muted-foreground">
//                               Paid: {formatCurrency(totalPaidInvestment)}
//                             </p>
//                           )}
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Total Returns</p>
//                           <p className="font-bold text-lg text-green-600">{formatCurrency(totalReturns)}</p>
//                           <p className="text-xs text-muted-foreground">ROI: {totalROI}%</p>
//                           {totalPaidReturns > 0 && (
//                             <p className="text-xs text-muted-foreground">
//                               Paid: {formatCurrency(totalPaidReturns)}
//                             </p>
//                           )}
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Current Value</p>
//                           <p className="font-bold text-lg">{formatCurrency(totalInvestmentWithReinvestment + totalReturns)}</p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Share Ratio</p>
//                           <p className="font-bold text-lg">{latestInvestment.shareRatio}%</p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Payment Status Section - UPDATED WITH DATES */}
//                     {(totalPaidInvestment > 0 || totalPaidReturns > 0) && (
//                       <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded">
//                         <div className="flex items-center gap-2 mb-2">
//                           <CreditCard className="w-4 h-4 text-green-600" />
//                           <h4 className="text-sm font-medium text-green-700 dark:text-green-300">Payment Status</h4>
//                         </div>
//                         <div className="grid grid-cols-2 gap-3 text-sm">
//                           <div className="space-y-2">
//                             <div>
//                               <p className="text-muted-foreground mb-1">Investment Amount</p>
//                               <div className="space-y-1">
//                                 <div className="flex justify-between items-center">
//                                   <span className="text-xs">Original:</span>
//                                   <span className="font-medium">{formatCurrency(totalInvestmentWithReinvestment)}</span>
//                                 </div>
//                                 <div className="flex justify-between items-center">
//                                     <span className="text-xs text-green-600">Paid:</span>
//                                     <span className="font-medium text-green-600">
//                                         {formatCurrency(totalPaidInvestment)} 
//                                         {latestInvestment.paidInvestmentDate && (
//                                             <span className="ml-1 text-[10px] text-muted-foreground">({formatDate(latestInvestment.paidInvestmentDate)})</span>
//                                         )}
//                                     </span>
//                                 </div>
//                                 <div className="flex justify-between items-center border-t pt-1">
//                                   <span className="text-xs font-medium">Due:</span>
//                                   <span className="font-medium">{formatCurrency(netInvestment)}</span>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <div>
//                               <p className="text-muted-foreground mb-1">Returns Amount</p>
//                               <div className="space-y-1">
//                                 <div className="flex justify-between items-center">
//                                   <span className="text-xs">Earned:</span>
//                                   <span className="font-medium">{formatCurrency(totalReturns)}</span>
//                                 </div>
//                                 <div className="flex justify-between items-center">
//                                     <span className="text-xs text-green-600">Paid:</span>
//                                     <span className="font-medium text-green-600">
//                                         {formatCurrency(totalPaidReturns)} 
//                                         {latestInvestment.paidReturnsDate && (
//                                             <span className="ml-1 text-[10px] text-muted-foreground">({formatDate(latestInvestment.paidReturnsDate)})</span>
//                                         )}
//                                     </span>
//                                 </div>
//                                 <div className="flex justify-between items-center border-t pt-1">
//                                   <span className="text-xs font-medium">Due:</span>
//                                   <span className="font-medium">{formatCurrency(netReturns)}</span>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
                        
//                         <div className="mt-3 pt-3 border-t">
//                           <p className="text-sm text-muted-foreground mb-2">Summary</p>
//                           <div className="space-y-2">
//                             <div className="flex justify-between items-center">
//                               <span className="text-sm">Total Portfolio:</span>
//                               <span className="font-medium">{formatCurrency(totalInvestmentWithReinvestment + totalReturns)}</span>
//                             </div>
//                             <div className="flex justify-between items-center">
//                               <span className="text-sm text-green-600">Total Paid:</span>
//                               <span className="font-medium text-green-600">{formatCurrency(totalCashGiven)}</span>
//                             </div>
//                             <div className="flex justify-between items-center border-t pt-2 mt-1">
//                               <span className="text-sm font-medium">Balance Due:</span>
//                               <span className={`font-medium ${netTotal > 0 ? 'text-amber-600' : 'text-green-600'}`}>
//                                 {formatCurrency(netTotal)}
//                               </span>
//                             </div>
//                             {netTotal === 0 && (
//                               <p className="text-xs text-green-600 font-medium text-center mt-1">✅ Fully settled</p>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     {/* Year-by-Year Breakdown */}
//                     <div className="space-y-3">
//                       {allYears.map((year, index) => {
//                         const existingInvestment = sortedInvestments.find(
//                           inv => getYear(inv.yearSummaryId) === year
//                         );
                        
//                         if (!existingInvestment) return null;
                        
//                         const yearReinvested = getIsReinvested(existingInvestment);
//                         const addToPrincipal = getAddToPrincipal(existingInvestment);
//                         const isCurrentFYYear = isCurrentFinancialYear(year);
//                         const showScheduledMessage = shouldShowScheduledMessage(existingInvestment);
//                         const futureYear = isFutureYear(year);
//                         const yearPaid = getIsPaid(existingInvestment);
                        
//                         return (
//                           <div key={`${investId}-${year}-${index}`} 
//                                className={`p-3 border rounded-lg ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'} ${
//                                  yearReinvested ? 'border-blue-200 dark:border-blue-800' : ''
//                                } ${isCurrentFYYear ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10' : ''}
//                                ${futureYear ? 'border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/50' : ''}
//                                ${yearPaid ? 'border-green-300 dark:border-green-700 bg-green-50/50 dark:bg-green-900/20' : ''}`}>
//                             <div className="flex justify-between items-center mb-2">
//                               <div className="flex items-center gap-2">
//                                 <h5 className="font-medium text-sm">FY: {year || "N/A"}</h5>
//                                 {isCurrentFYYear && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                                     <Clock className="w-2.5 h-2.5" />
//                                     <span>Current</span>
//                                   </span>
//                                 )}
//                                 {futureYear && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                                     <Calendar className="w-2.5 h-2.5" />
//                                     <span>Future</span>
//                                   </span>
//                                 )}
//                                 {yearReinvested && (
//                                   <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
//                                     addToPrincipal ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
//                                   }`}>
//                                     <RotateCcw className="w-2.5 h-2.5" />
//                                     <span>{addToPrincipal ? 'Added to Principal' : 'Reinvested'}</span>
//                                   </span>
//                                 )}
//                                 {yearPaid && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                                     <CheckCircle className="w-2.5 h-2.5" />
//                                     <span>Paid</span>
//                                   </span>
//                                 )}
//                               </div>
//                               <span className="text-xs text-muted-foreground">
//                                 {formatDate(existingInvestment.updatedAt || existingInvestment.createdAt)}
//                               </span>
//                             </div>
                            
//                             <div className="space-y-1 text-sm">
//                               <div className="grid grid-cols-2 gap-2">
//                                 <div>
//                                   <span className="text-muted-foreground">Current Returns:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Returns will be scheduled
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment.currentYearReturns || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">Previous Due:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage && existingInvestment.previousYearDueProfit === 0 ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will be calculated
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment?.previousYearDueProfit || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">Consolidated:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Pending calculation
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment?.consolidatedProfit || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">ROI:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will be updated
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{existingInvestment?.returnsOnInvestment || 0}%</span>
//                                     )}
//                                   </div>
//                                 </div>
//                               </div>
                              
//                               {yearPaid && existingInvestment && (
//                                 <div className="mt-2 pt-2 border-t border-green-100">
//                                   <div className="flex items-center gap-2 mb-1">
//                                     <CreditCard className="w-3 h-3 text-green-600" />
//                                     <p className="text-xs text-green-700 dark:text-green-300 font-medium">Payment for this year</p>
//                                   </div>
//                                   <div className="grid grid-cols-2 gap-2 text-xs">
//                                     <div>
//                                       <span className="text-muted-foreground">Investment Paid:</span>
//                                       <p className="text-green-600">{formatCurrency(existingInvestment.paidInvestmentAmount || 0)}</p>
//                                     </div>
//                                     <div>
//                                       <span className="text-muted-foreground">Returns Paid:</span>
//                                       <p className="text-green-600">{formatCurrency(existingInvestment.paidReturnsAmount || 0)}</p>
//                                     </div>
//                                   </div>
//                                 </div>
//                               )}
                              
//                               {yearReinvested && (
//                                 <div className="mt-2 pt-2 border-t border-blue-100">
//                                   <div className="flex items-center gap-2 mb-1">
//                                     <RotateCcw className="w-3 h-3 text-blue-600" />
//                                     <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">Reinvestment for this year</p>
//                                   </div>
//                                   {existingInvestment.reinvestedAmount > 0 && (
//                                     <p className="text-xs text-blue-600 dark:text-blue-400">
//                                       Amount: {formatCurrency(existingInvestment.reinvestedAmount)}
//                                     </p>
//                                   )}
//                                   {existingInvestment.reinvestedDescription && (
//                                     <p className="text-xs text-blue-600 dark:text-blue-400 truncate">
//                                       {existingInvestment.reinvestedDescription}
//                                     </p>
//                                   )}
//                                 </div>
//                               )}
                              
//                               {existingInvestment?.paymentStatus && (
//                                 <div className="mt-2 pt-2 border-t">
//                                   <p className="text-xs text-muted-foreground">Payment Status:</p>
//                                   <p className={`text-sm font-medium ${
//                                     yearReinvested ? 'text-blue-600' : yearPaid ? 'text-green-600' : ''
//                                   }`}>
//                                     {existingInvestment.paymentStatus}
//                                   </p>
//                                 </div>
//                               )}
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>

//                     {/* Investment Details */}
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Investment Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.date)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Agreement Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.agreementDate)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Lock-in Period:</span>
//                         <span className="font-medium text-foreground"> {formatLockinYears(latestInvestment?.lockinYears)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Maturity Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.maturityDate)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Share Ratio:</span>
//                         <span className="font-medium text-foreground"> {latestInvestment.shareRatio} % </span>
//                       </div>
                      
//                       {!isMatured && latestInvestment?.maturityDate && (
//                         <div className="flex items-center gap-2 text-green-600">
//                           <Clock className="w-4 h-4" />
//                           <span className="text-sm">{daysRemaining} days remaining</span>
//                         </div>
//                       )}
                      
//                       <div className="flex items-start gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4 mt-1" />
//                         <div className="flex-1">
//                           <span>Action Required:</span>
//                           <div className="mt-1 text-sm font-medium text-foreground">
//                             {latestInvestment.action || "No action specified"}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </>
//         )}
//       </div>

//       {/* Per Investment Chart - Only show if there are multiple years */}
//       {view === "card" && Object.keys(investmentGroups).length > 0 && (
//         <div className="space-y-10 mt-8">
//           {Object.keys(investmentGroups).map((investId) => {
//             const validInvestments = investmentGroups[investId].filter(
//               x => getYear(x.yearSummaryId) !== null
//             );
            
//             if (validInvestments.length < 2) return null;
            
//             // Calculate basePrincipal consistent with the cards
//             const basePrincipal = Math.max(...validInvestments.map(inv => Number(inv.amount) || 0));

//             const chartData = validInvestments.map((x) => ({
//               year: getYear(x.yearSummaryId),
//               investment: basePrincipal || 0, // Show the constant base principal across years
//               consolidatedProfit: x.consolidatedProfit || 0,
//               reinvestedAmount: x.reinvestedAmount || 0,
//             })).sort((a, b) => a.year.localeCompare(b.year));

//             const latestInvestment = validInvestments[validInvestments.length - 1];
//             if (!latestInvestment) return null;
            
//             const isMatured = checkIfMatured(latestInvestment.maturityDate);
//             const hasAnyReinvestment = validInvestments.some(inv => getIsReinvested(inv));

//             return (
//               <Card key={investId} className="p-6">
//                 <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//                   <div className="flex items-center gap-3">
//                     <h3 className="text-xl font-semibold">Performance - {investId}</h3>
//                     {hasAnyReinvestment && (
//                       <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                         <RotateCcw className="w-3 h-3" />
//                         <span>REINVESTED</span>
//                       </div>
//                     )}
//                   </div>
//                   <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
//                     isMatured 
//                       ? 'bg-red-100 text-red-800 border border-red-200' 
//                       : 'bg-green-100 text-green-800 border border-green-200'
//                   }`}>
//                     {isMatured ? (
//                       <>
//                         <XCircle className="w-4 h-4" />
//                         <span>MATURED</span>
//                       </>
//                     ) : (
//                       <>
//                         <CheckCircle className="w-4 h-4" />
//                         <span>ACTIVE</span>
//                       </>
//                     )}
//                   </div>
//                 </div>
//                 <BarChartOverview
//                   title=""
//                   data={chartData}
//                   xAxisKey="year"
//                   barKeys={[
//                     { key: "investment", color: "#16a34a", name: "Investment" },
//                     { key: "consolidatedProfit", color: "#a39316ff", name: "Returns" }
//                   ]}
//                   extraTooltipFields={[
//                     { key: "reinvestedAmount", name: "Reinvested", formatter: formatCurrency }
//                   ]}
//                 />
//                 {hasAnyReinvestment && (
//                   <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
//                     <div className="flex items-center gap-2">
//                       <RotateCcw className="w-4 h-4 text-blue-600" />
//                       <div>
//                         <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Reinvestment Status</p>
//                         <p className="text-xs text-blue-600 dark:text-blue-400">
//                           {latestInvestment.reinvestedAmount > 0 
//                             ? `Reinvested amount: ${formatCurrency(latestInvestment.reinvestedAmount)}` 
//                             : `Principal amount continues to earn returns`}
//                         </p>
//                         {latestInvestment.reinvestedDescription && (
//                           <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
//                             {latestInvestment.reinvestedDescription}
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </Card>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// export default InvestorDetail;
// import React, { useEffect, useState } from "react";
// import { StatsCard } from "@/components/dashboard/StatsCard";
// import ReportDownloader from "@/components/Report/ReportDownloader";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { ReceiptIndianRupee, Tags, User, Calendar, TrendingUp, Clock, CheckCircle, XCircle, RefreshCw, RotateCcw, CreditCard, DollarSign, FileText, Repeat, IndianRupee, CalendarClock, Minus } from "lucide-react";
// import { useData } from "@/context/DataContext";
// import BarChartOverview from "@/components/dashboard/BarCharOverview";
// import { useParams } from "react-router-dom";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import DataTable from "@/components/Table/DataTable";

// function InvestorDetail() {
  
//   // --- HELPERS FOR COLUMNS ---
//   const formatDateCell = (info) => {
//     const val = info.getValue();
//     if (!val) return "-";
//     const d = new Date(val);
//     if (isNaN(d.getTime())) return "-";
//     return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//   };

//   const formatCurrency = (amount) =>
//     new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount || 0);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return "N/A";
//     return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//   };

//   // --- HELPER: ROBUST BOOLEAN CHECK ---
//   const checkBoolean = (value) => {
//     if (value === true || value === "true" || value === "Yes" || value === 1) return true;
//     return false;
//   };

//   // --- COLUMNS CONFIG ---
//   const investmentColumns = [
//     { accessorKey: "investId", header: "Investment ID" },
//     {
//       accessorKey: "yearSummaryId",
//       header: "Financial Year",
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
//     { accessorKey: "date", header: "Investment Date", cell: formatDateCell },
//     { accessorKey: "agreementDate", header: "Agreement Date", cell: formatDateCell },
//     { accessorKey: "amount", header: "Investment Amount", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { 
//       accessorKey: "lockinYears", 
//       header: "Lockin Years",
//       cell: (info) => {
//         const lockinYears = info.getValue();
//         if (lockinYears === null || lockinYears === undefined) return "N/A";
//         return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//       }
//     },
//     { accessorKey: "maturityDate", header: "Maturity Date", cell: formatDateCell },
//     { accessorKey: "shareRatio", header: "Share Ratio", cell: (info) => `${info.getValue()} %` },
//     { accessorKey: "currentYearReturns", header: "Current Year Returns", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "previousYearDueProfit", header: "Previous Year Due Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "consolidatedProfit", header: "Consolidated Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "returnsOnInvestment", header: "Returns On Investment", cell: (info) => `${info.getValue()} %` },
//     { accessorKey: "description", header: "Description", cell: (info) => info.getValue()?.toString().slice(0, 50) || "-" },
//     { 
//       accessorKey: "reinvested", 
//       header: "Reinvested", 
//       cell: (info) => {
//         const value = info.getValue();
//         return checkBoolean(value) ? "Yes" : "No";
//       },
//     },
//     { 
//       accessorKey: "addToPrincipal", 
//       header: "Add to Principal", 
//       cell: (info) => {
//         const value = info.getValue();
//         return checkBoolean(value) ? "Yes" : "No";
//       },
//     },
//     { accessorKey: "reinvestedAmount", header: "Reinvested Amount", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "reinvestedDescription", header: "Reinvestment Description", cell: (info) => info.getValue()?.toString().slice(0, 50) || "-" },
//     {
//       accessorKey: "status",
//       header: "Payment Status",
//       cell: (info) => {
//         const status = info.getValue();
//         return checkBoolean(status) ? (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
//             <CheckCircle className="w-3 h-3" /> PAID
//           </span>
//         ) : (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
//             <XCircle className="w-3 h-3" /> UNPAID
//           </span>
//         );
//       },
//     },
//     { accessorKey: "paidInvestmentAmount", header: "Paid Investment", cell: (info) => formatCurrency(info.getValue()) || "-" },
//     { accessorKey: "paidInvestmentDate", header: "Principal Paid Date", cell: formatDateCell },
//     { accessorKey: "paidReturnsAmount", header: "Paid Returns", cell: (info) => formatCurrency(info.getValue()) || "-" },
//     { accessorKey: "paidReturnsDate", header: "Returns Paid Date", cell: formatDateCell },
//     {
//       accessorKey: "deductFromTotal",
//       header: "Minus from Total",
//       cell: (info) => {
//         const value = info.getValue();
//         return checkBoolean(value) ? (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
//             <CheckCircle className="w-3 h-3" /> YES
//           </span>
//         ) : (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//             <Minus className="w-3 h-3" /> NO
//           </span>
//         );
//       },
//     },
//     {
//       accessorKey: "paymentStatus",
//       header: "Payment Status Details",
//       cell: (info) => {
//         const status = info.getValue();
//         if (!status) return "N/A";
//         const statusParts = status.split("|");
//         const returnStatus = statusParts[0]?.trim();
//         const principalStatus = statusParts[1]?.trim();
        
//         const isAccumulating = returnStatus?.includes("ACCUMULATING");
//         const isLocked = principalStatus?.includes("LOCKED-IN");
        
//         return (
//           <div className="flex flex-col gap-1">
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${isAccumulating ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
//               {returnStatus || "N/A"}
//             </div>
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${isLocked ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
//               {principalStatus || "N/A"}
//             </div>
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "action",
//       header: "Action Required",
//       cell: (info) => {
//         const action = info.getValue();
//         if (!action) return "-";
//         return <div className="text-sm text-muted-foreground max-w-xs">{action}</div>;
//       },
//     },
//     {
//       id: "investmentStatus",
//       header: "Investment Status",
//       cell: (info) => {
//         const investment = info.row.original;
//         const isMatured = checkIfMatured(investment.maturityDate);
//         const isReinvested = getIsReinvested(investment);
        
//         return (
//           <div className="flex flex-col gap-1">
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${isMatured ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'}`}>
//               {isMatured ? <><XCircle className="w-3 h-3" /> <span>MATURED</span></> : <><CheckCircle className="w-3 h-3" /> <span>ACTIVE</span></>}
//             </div>
//             {isReinvested && (
//               <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                 <RotateCcw className="w-3 h-3" /> <span>REINVESTED</span>
//               </div>
//             )}
//           </div>
//         );
//       },
//     },
//   ];
  
//   const { individualSummaryContext } = useData();
//   const { id } = useParams();

//   const [filteredList, setFilteredList] = useState([]);
//   const [financialYears, setFinancialYears] = useState([]);
//   const [selectedFY, setSelectedFY] = useState("ALL");
//   const [fullList, setFullList] = useState([]);
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [stats, setStats] = useState({
//     totalOriginalInvestment: 0,
//     totalOriginalReturns: 0,
//     totalInvestmentPaid: 0,
//     totalReturnsPaid: 0,
//     netInvestmentDue: 0,
//     netReturnsDue: 0,
//     netTotalDue: 0,
//     totalPortfolioValue: 0,
//     totalPaidAmount: 0,
//     activeInvestments: 0,
//     maturedInvestments: 0,
//     reinvestedInvestments: 0,
//     paidInvestments: 0,
//     unpaidInvestments: 0,
//     totalReinvestedAmount: 0,
//     totalReinvestedToPrincipal: 0,
//     totalReinvestedNotAdded: 0,
//     reinvestedInvestmentIds: []
//   });
//   const [investorInfo, setInvestorInfo] = useState(null);
  
//   const handleToggle = (newView) => setView(newView);

//   // Find the most recent payment dates from all investments
//   const allInvestments = individualSummaryContext.filter((i) => i.investorId._id === id);
//   const allPaidInvestments = allInvestments.filter(inv => 
//     (inv.paidInvestmentAmount > 0 || inv.paidReturnsAmount > 0) && 
//     (inv.paidInvestmentDate || inv.paidReturnsDate)
//   );

//   // Find the most recent principal payment date
//   const mostRecentPrincipalDate = allPaidInvestments
//     .filter(inv => inv.paidInvestmentDate)
//     .sort((a, b) => new Date(b.paidInvestmentDate) - new Date(a.paidInvestmentDate))[0]?.paidInvestmentDate;

//   // Find the most recent returns payment date  
//   const mostRecentReturnsDate = allPaidInvestments
//     .filter(inv => inv.paidReturnsDate)
//     .sort((a, b) => new Date(b.paidReturnsDate) - new Date(a.paidReturnsDate))[0]?.paidReturnsDate;
  
//   // --- HELPER FUNCTIONS ---
//   const getYear = (yearSummaryId) => {
//     if (!yearSummaryId) return null;
//     return yearSummaryId.year || null;
//   };

//   const sortInvestmentsByYear = (investments) => {
//     return [...investments].sort((a, b) => {
//       const yearA = getYear(a.yearSummaryId) || "";
//       const yearB = getYear(b.yearSummaryId) || "";
//       return yearA.localeCompare(yearB);
//     });
//   };

//   const checkIfMatured = (maturityDate) => {
//     if (!maturityDate) return false;
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     return maturity < today;
//   };

//   const getIsReinvested = (investment) => {
//     if (!investment) return false;
//     return checkBoolean(investment.reinvested);
//   };

//   const getAddToPrincipal = (investment) => {
//     return checkBoolean(investment.addToPrincipal);
//   };

//   const getIsPaid = (investment) => {
//     if (!investment) return false;
//     return checkBoolean(investment.status);
//   };

//   const calculateDaysRemaining = (maturityDate) => {
//     if (!maturityDate) return 0;
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     const diffTime = maturity - today;
//     return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//   };

//   const getCurrentFinancialYear = () => {
//     const today = new Date();
//     const year = today.getFullYear();
//     const month = today.getMonth() + 1;
//     if (month >= 4) {
//       return `${year}-${year + 1}`;
//     } else {
//       return `${year - 1}-${year}`;
//     }
//   };

//   const isCurrentFinancialYear = (yearStr) => {
//     if (!yearStr) return false;
//     return yearStr === getCurrentFinancialYear();
//   };

//   const shouldShowScheduledMessage = (investment) => {
//     const currentReturns = investment.currentYearReturns || 0;
//     const consolidatedProfit = investment.consolidatedProfit || 0;
//     const returnsOnInvestment = investment.returnsOnInvestment || 0;
//     return currentReturns === 0 && consolidatedProfit === 0 && returnsOnInvestment === 0;
//   };

//   const isFutureYear = (yearStr) => {
//     if (!yearStr) return false;
//     const today = new Date();
//     const currentYear = today.getFullYear();
//     const startYear = parseInt(yearStr.split('-')[0]);
//     return startYear > currentYear;
//   };

//   // --- CORE CALCULATION LOGIC (Global Stats) ---
//   const calculateNetAmounts = (investments) => {
//     const investmentMap = {};

//     // First pass: Find the initial investment (non-reinvestment with highest amount)
//     investments.forEach(inv => {
//       const investId = inv.investId;
      
//       if (!investmentMap[investId]) {
//         investmentMap[investId] = {
//           initialInvestment: 0,
//           reinvestedToPrincipal: 0,
//           reinvestedNotAdded: 0,
//           totalProfit: 0,
//           paidInv: 0,
//           paidRet: 0,
//           paidRetActual: 0, // Used for Due calculation
//           maturityDate: inv.maturityDate,
//           reinvested: false,
//           hasPaid: false
//         };
//       }

//       const isReinvested = checkBoolean(inv.reinvested);
//       const currentAmount = Number(inv.amount) || 0;
      
//       // Only set initialInvestment from non-reinvestment records
//       if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
//         investmentMap[investId].initialInvestment = currentAmount;
//       }
//     });

//     // Second pass: Handle reinvestments and other calculations
//     investments.forEach(inv => {
//       const investId = inv.investId;
      
//       // REINVESTMENT LOGIC
//       const isReinvested = checkBoolean(inv.reinvested);
//       const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
//       const rAmount = Number(inv.reinvestedAmount) || 0;
      
//       if (isReinvested) {
//         investmentMap[investId].reinvested = true;
        
//         if (shouldAddToPrincipal) {
//             investmentMap[investId].reinvestedToPrincipal += rAmount;
//         } else {
//             investmentMap[investId].reinvestedNotAdded += rAmount;
//         }
//       }

//       // PROFITS
//       investmentMap[investId].totalProfit += (Number(inv.consolidatedProfit) || 0);

//       // D. PAYMENTS - UPDATED LOGIC
//       const isPaid = checkBoolean(inv.status);
//       const shouldDeduct = checkBoolean(inv.deductFromTotal);
      
//       // --- NEW: Check if returns should be shown on dashboard ---
//       const showReturnsOnDashboard = inv.showOnDashboard !== false; 

//       if (isPaid) {
//         investmentMap[investId].hasPaid = true;
//         // If deductFromTotal is true or undefined (default to true), deduct the payments
//         if (shouldDeduct === true || inv.deductFromTotal === undefined) {
//           // Always add Investment Paid
//           investmentMap[investId].paidInv += (Number(inv.paidInvestmentAmount) || 0);
          
//           const pRet = (Number(inv.paidReturnsAmount) || 0);
//           investmentMap[investId].paidRetActual += pRet; // Always track actual payment

//           // --- NEW: Only add to VISIBLE Returns Paid if showOnDashboard is TRUE ---
//           if (showReturnsOnDashboard) {
//              investmentMap[investId].paidRet += pRet;
//           }
//         }
//       }
//       // Maturity Date
//       if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
//         investmentMap[investId].maturityDate = inv.maturityDate;
//       }
//     });

//     // Aggregate Totals
//     let tInv = 0, tRet = 0, tPInv = 0, tPRet = 0, tPRetActual = 0;
//     let active = 0, matured = 0, reinvestedCount = 0;
//     let totalReinvestedPrincipal = 0;
//     let totalReinvestedNotAdded = 0;
//     let totalAllReinvestments = 0;

//     Object.values(investmentMap).forEach(item => {
//       // Total Investment = Initial + (Reinvested ONLY if addToPrincipal was true)
//       tInv += (item.initialInvestment + item.reinvestedToPrincipal);
      
//       tRet += item.totalProfit;
//       tPInv += item.paidInv;
//       tPRet += item.paidRet; // Visible Paid
//       tPRetActual += item.paidRetActual; // Actual Paid
      
//       totalReinvestedPrincipal += item.reinvestedToPrincipal;
//       totalReinvestedNotAdded += item.reinvestedNotAdded;
//       totalAllReinvestments += (item.reinvestedToPrincipal + item.reinvestedNotAdded);

//       if (item.reinvested) reinvestedCount++;
//       if (checkIfMatured(item.maturityDate)) matured++; else active++;
//     });

//     // Calculate net values
//     const netInvDue = Math.max(0, tInv - tPInv);
//     // Use Actual Paid for Due calculation (Balance = Total - Actual Paid)
//     const netRetDue = Math.max(0, tRet - tPRetActual); 
    
//     const netTotalDue = netInvDue + netRetDue;
//     const totalPortfolio = tInv + tRet;

//     return {
//       totalOriginalInvestment: tInv,
//       totalOriginalReturns: tRet,
//       totalInvestmentPaid: tPInv,
//       totalReturnsPaid: tPRet, // This respects the hide flag
//       netInvestmentDue: netInvDue,
//       netReturnsDue: netRetDue, // This respects actual math
//       netTotalDue: netTotalDue,
//       totalPortfolioValue: totalPortfolio,
//       totalPaidAmount: tPInv + tPRet,
//       activeInvestments: active,
//       maturedInvestments: matured,
//       reinvestedInvestments: reinvestedCount,
//       totalReinvestedToPrincipal: totalReinvestedPrincipal,
//       totalReinvestedNotAdded: totalReinvestedNotAdded,
//       totalAllReinvestments: totalAllReinvestments,
//       paidInvestments: 0, 
//       unpaidInvestments: 0, 
//       reinvestedInvestmentIds: []
//     };
//   };

//   // --- EFFECTS ---
//   useEffect(() => {
//     const allRecords = individualSummaryContext.filter((i) => i.investorId._id === id);

//     // 1. Math logic: Background work uses ALL records (hidden + visible)
//     const totalStats = calculateNetAmounts(allRecords);
//     setStats(totalStats);

//     // 2. Dashboard logic: REMOVED THE FILTER so IDs stay visible
//     setFullList(allRecords);

//     // 3. Financial Years
//     const years = [...new Set(allRecords.map((x) => getYear(x.yearSummaryId)).filter(y => y))].sort();
//     setFinancialYears(years);

//     if (allRecords.length > 0) setInvestorInfo(allRecords[0].investorId);
//   }, [individualSummaryContext, id]);

//   useEffect(() => {
//     if (!individualSummaryContext) return;
//     const allRecords = individualSummaryContext.filter((i) => i.investorId._id === id);

//     if (selectedFY === "ALL") {
//        // Removed filter here too
//        setFilteredList(allRecords);
//        setStats(calculateNetAmounts(allRecords));
//     } else {
//        const recordsInFY = allRecords.filter(i => getYear(i.yearSummaryId) === selectedFY);
//        // Removed filter here too
//        setFilteredList(recordsInFY);
//        setStats(calculateNetAmounts(recordsInFY));
//     }
//   }, [selectedFY, individualSummaryContext, id]);

//   const investmentGroups = fullList.reduce((acc, item) => {
//     if (!acc[item.investId]) acc[item.investId] = [];
//     acc[item.investId].push(item);
//     return acc;
//   }, {});

//   const getFilteredInvestmentGroups = () => {
//     if (selectedFY === "ALL") {
//       return investmentGroups;
//     }
//     const filteredGroups = {};
//     Object.keys(investmentGroups).forEach(investId => {
//       const filteredYears = investmentGroups[investId].filter(
//         item => {
//           const year = getYear(item.yearSummaryId);
//           return year === selectedFY;
//         }
//       );
//       if (filteredYears.length > 0) {
//         filteredGroups[investId] = filteredYears;
//       }
//     });
//     return filteredGroups;
//   };

//   const formatLockinYears = (lockinYears) => {
//     if (lockinYears === null || lockinYears === undefined) return "N/A";
//     if (lockinYears % 1 !== 0) {
//       return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//     } else {
//       return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//     }
//   };

//   return (
//     <div className="space-y-6 px-6">

//       {/* Investor Info Header */}
//       {investorInfo && (
//         <div className="border rounded-xl p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
//               <User className="w-8 h-8 text-primary" />
//             </div>
//             <div>
//               <h2 className="text-2xl font-bold">{investorInfo.name}</h2>
//               <p className="text-muted-foreground">
//                 Investor ID: {investorInfo.customId || investorInfo._id}
//               </p>
//               <div className="flex items-center gap-4 mt-2">
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
//                   <span className="text-sm font-medium">{stats.activeInvestments} Active</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-red-500"></div>
//                   <span className="text-sm font-medium">{stats.maturedInvestments} Matured</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-blue-500"></div>
//                   <span className="text-sm font-medium">{stats.reinvestedInvestments} Reinvested</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Financial Year Filter */}
//       <div className="w-full flex justify-between items-center">
//         <div className="relative">
//           <select
//             className="border rounded-lg px-4 py-2 pr-10 bg-white dark:bg-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
//             value={selectedFY}
//             onChange={(e) => setSelectedFY(e.target.value)}
//           >
//             <option value="ALL">All Years</option>
//             {financialYears.map((yr) => (
//               <option key={yr} value={yr}>
//                 {yr}
//               </option>
//             ))}
//           </select>
//           <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
//         </div>

//         <div className="flex items-center gap-3">
//           <ReportDownloader 
//             data={filteredList}
//             title={`Investment Report - ${selectedFY}`}
//             columns={investmentColumns}
//           />
//           <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
//         </div>
//       </div>

//       {/* Main Stats Cards - UPDATED */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
//         <StatsCard
//           title={`Total Investment Principal ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.totalOriginalInvestment)} 
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Total capital invested"
//         />
//         <StatsCard
//           title={`Total Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.totalOriginalReturns)}  
//           icon={<TrendingUp className="w-5 h-5" />}
//           description="Returns earned"
//         />
//         <StatsCard
//           title={`Portfolio Value ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.totalPortfolioValue)}  
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Investment + Returns"
//         />
//         <StatsCard
//           title="Active"
//           value={stats.activeInvestments}
//           icon={<CheckCircle className="w-5 h-5 text-green-600" />}
//           description="Active investments"
//         />
//         <StatsCard
//           title="Matured"
//           value={stats.maturedInvestments}
//           icon={<XCircle className="w-5 h-5 text-red-600" />}
//           description="Matured investments"
//         />
//         <StatsCard
//           title="Reinvested"
//           value={stats.reinvestedInvestments}
//           icon={<RefreshCw className="w-5 h-5 text-blue-600" />}
//           description="Reinvested investments"
//         />
//       </div>
//             {/* Payment Status Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatsCard
//           title="Total Investment Returned"
//           value={formatCurrency(stats.totalInvestmentPaid)}
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Investment amount returned to investor"
//         />
//         <StatsCard
//           title="Total Returns Paid"
//           value={formatCurrency(stats.totalReturnsPaid)}
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Returns paid to investor"
//         />
        
//         <StatsCard
//           title="Total Amount Paid"
//           value={formatCurrency(stats.totalPaidAmount)}
//           icon={<IndianRupee className="w-5 h-5 text-green-600" />}
//           description={
//             <>
//               <div>Total amount paid to investor</div>
//               {(mostRecentPrincipalDate || mostRecentReturnsDate) && (
//                 <div className="text-[10px] text-gray-500 mt-1 space-y-0.5">
//                   {mostRecentPrincipalDate && (
//                     <div>Last Principal: {formatDate(mostRecentPrincipalDate)}</div>
//                   )}
//                   {mostRecentReturnsDate && (
//                     <div>Last Returns: {formatDate(mostRecentReturnsDate)}</div>
//                   )}
//                 </div>
//               )}
//             </>
//           }
//         />
//         <StatsCard
//           title="Remaining Investment"
//           value={formatCurrency(stats.netInvestmentDue)}
//           icon={<Minus className="w-5 h-5 text-amber-600" />}
//           description="Investment amount pending"
//         />
//         <StatsCard
//           title="Remaining Returns"
//           value={formatCurrency(stats.netReturnsDue)}
//           icon={<Minus className="w-5 h-5 text-amber-600" />}
//           description="Returns amount pending"
//         />
//       </div>

//       {/* Investment Details - Table View */}
//       {view === "table" && (
//         <div>
//           <DataTable
//             data={filteredList}
//             columns={investmentColumns}
//             globalFilter={globalFilter}
//             onGlobalFilterChange={setGlobalFilter}
//           />
//         </div>
//       )}

//       {/* Investment Details - Card View */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
//         {view === "card" && ( 
//           <>
//          {Object.entries(getFilteredInvestmentGroups())
//   // --- ADD THIS SORT BLOCK ---
//   .sort(([idA], [idB]) => {
//     // This sorts alphanumeric IDs naturally (e.g. IS2 comes before IS10, and IS21021 comes before IS21021.2)
//     return idA.localeCompare(idB, undefined, { numeric: true });
//   })
//   // ---------------------------
//   .map(([investId, investments]) => {
//       const sortedInvestments = sortInvestmentsByYear(investments);
//       const latestInvestment = sortedInvestments[sortedInvestments.length - 1];
//       if (!latestInvestment) return null;

//       const isMatured = checkIfMatured(latestInvestment.maturityDate);
//       const daysRemaining = calculateDaysRemaining(latestInvestment.maturityDate);
//       const hasAnyReinvestment = sortedInvestments.some(inv => getIsReinvested(inv));
//       const hasAddToPrincipal = sortedInvestments.some(inv => getAddToPrincipal(inv));

//       // ... rest of your return code
//               // --- 1. CARD CALCULATION LOGIC ---

//               // A. Find initial investment (non-reinvestment year with highest amount)
//               let initialInvestment = 0;
//               sortedInvestments.forEach(inv => {
//                 const isReinvested = checkBoolean(inv.reinvested);
//                 const invAmount = Number(inv.amount) || 0;
                
//                 if (!isReinvested && invAmount > initialInvestment) {
//                   initialInvestment = invAmount;
//                 }
//               });

//               // B. If no non-reinvestment year found, find minimum as likely initial
//               if (initialInvestment === 0) {
//                 const nonZeroAmounts = sortedInvestments
//                   .map(inv => Number(inv.amount) || 0)
//                   .filter(amount => amount > 0);
                
//                 if (nonZeroAmounts.length > 0) {
//                   initialInvestment = Math.min(...nonZeroAmounts);
//                 }
//               }

//               // C. Reinvestment Calculations
//               let reinvestedToPrincipal = 0;
//               let reinvestedNotAdded = 0;
//               let totalReinvestedAmount = 0;

//               sortedInvestments.forEach(inv => {
//                 const isReinvested = checkBoolean(inv.reinvested);
//                 const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
//                 const rAmount = Number(inv.reinvestedAmount) || 0;
                
//                 if (isReinvested) {
//                   totalReinvestedAmount += rAmount;
                  
//                   if (shouldAddToPrincipal) {
//                     reinvestedToPrincipal += rAmount;
//                   } else {
//                     reinvestedNotAdded += rAmount;
//                   }
//                 }
//               });

//               // D. Final calculations
//               // Total investment for calculation = Initial + Only reinvestments added to principal
//               const totalInvestmentForCalculation = initialInvestment + reinvestedToPrincipal;
              
//               // Displayed investment = Only Initial + reinvestments added to principal
//               const displayInvestmentAmount = totalInvestmentForCalculation;

//               const totalReturns = sortedInvestments.reduce((sum, inv) => sum + (Number(inv.consolidatedProfit) || 0), 0);
              
//               // Calculate payments with deductFromTotal logic
//               let totalPaidInvestment = 0;
//               let totalPaidReturns = 0;       // For Display
//               let totalPaidReturnsActual = 0; // For Due Calc
              
//               sortedInvestments.forEach(inv => {
//                 const isPaid = checkBoolean(inv.status);
//                 const shouldDeduct = checkBoolean(inv.deductFromTotal);
//                 const showReturnsOnDashboard = inv.showOnDashboard !== false; // Check flag
                
//                 if (isPaid && (shouldDeduct === true || inv.deductFromTotal === undefined)) {
//                   totalPaidInvestment += (Number(inv.paidInvestmentAmount) || 0);
                  
//                   const pRet = (Number(inv.paidReturnsAmount) || 0);
//                   totalPaidReturnsActual += pRet;

//                   if (showReturnsOnDashboard) {
//                      totalPaidReturns += pRet;
//                   }
//                 }
//               });
              
//               const hasPaidYear = sortedInvestments.some(inv => getIsPaid(inv));
              
//               // Net calculations using totalInvestmentForCalculation (for principal calculations)
//               const netInvestment = Math.max(0, totalInvestmentForCalculation - totalPaidInvestment);
//               // Use Actual Paid for Card Due
//               const netReturns = Math.max(0, totalReturns - totalPaidReturnsActual); 

//               // Check if this investment card should hide returns for total calculation
//               const hideReturnsForThisCard = sortedInvestments.some(inv => inv.showOnDashboard === false);
              
//               const displayTotalPaidReturns = totalPaidReturns;
//               const displayNetReturns = netReturns;
              
//               const netTotal = netInvestment + netReturns;
//               const totalCashGiven = totalPaidInvestment + totalPaidReturns;
              
//               // ROI calculation uses totalInvestmentForCalculation as denominator
//               const totalROI = totalInvestmentForCalculation > 0 ? 
//                 ((totalReturns / totalInvestmentForCalculation) * 100).toFixed(2) : 0;
              
//               const allYears = sortedInvestments
//                 .map(inv => getYear(inv.yearSummaryId))
//                 .filter(year => year !== null)
//                 .sort((a, b) => {
//                   const startYearA = parseInt(a.split('-')[0]);
//                   const startYearB = parseInt(b.split('-')[0]);
//                   return startYearA - startYearB;
//                 });
              
//               const yearsList = allYears.join(", ");
              
//               // Check if payments should be deducted for this investment
//               const shouldDeductPayments = latestInvestment.deductFromTotal !== false;
              
//               return (
//                 <Card key={investId} className="border-muted-foreground/20 hover:shadow-md transition-shadow">
//                   <CardHeader className="pb-3">
//                     <div className="flex items-start justify-between">
//                       <div className="flex-1">
//                         <div className="flex flex-wrap items-center gap-2 mb-2">
//                           <CardTitle className="text-lg font-semibold">
//                             {investId}
//                           </CardTitle>
                          
//                           <div className="flex flex-wrap gap-2">
//                             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
//                               isMatured 
//                                 ? 'bg-red-100 text-red-800 border border-red-200' 
//                                 : 'bg-green-100 text-green-800 border border-green-200'
//                             }`}>
//                               {isMatured ? (
//                                 <>
//                                   <XCircle className="w-3 h-3" />
//                                   <span>MATURED</span>
//                                 </>
//                               ) : (
//                                 <>
//                                   <CheckCircle className="w-3 h-3" />
//                                   <span>ACTIVE</span>
//                                 </>
//                               )}
//                             </div>
                            
//                             {hasAnyReinvestment && (
//                               <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
//                                 hasAddToPrincipal 
//                                   ? 'bg-blue-100 text-blue-800 border border-blue-200' 
//                                   : 'bg-purple-100 text-purple-800 border border-purple-200'
//                               }`}>
//                                 <RotateCcw className="w-3 h-3" />
//                                 <span>{hasAddToPrincipal ? 'REINVESTED TO PRINCIPAL' : 'REINVESTED'}</span>
//                               </div>
//                             )}
//                           </div>
//                         </div>
                        
//                         <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
//                           <span className="flex items-center gap-1">
//                             <Tags className="w-3 h-3" />
//                             Financial Years: {yearsList || "N/A"}
//                           </span>
//                           <span className="flex items-center gap-1">
//                             <Calendar className="w-3 h-3" />
//                             Lock-in Period: {formatLockinYears(latestInvestment?.lockinYears)}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </CardHeader>
              
//                   <CardContent className="space-y-4">
//                     {/* Investment Summary */}
//                     <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
//                       <div className="grid grid-cols-2 gap-3">
//                         <div>
//                           <p className="text-sm text-muted-foreground">Total Investment</p>
//                           <p className="font-bold text-lg">
//                             {formatCurrency(displayInvestmentAmount)}
//                           </p>
                          
//                           {/* Show reinvestment breakdown */}
//                           {reinvestedToPrincipal > 0 && (
//                              <p className="text-xs text-blue-600">
//                                (+{formatCurrency(reinvestedToPrincipal)} added to principal)
//                              </p>
//                           )}
                          
//                           {reinvestedNotAdded > 0 && (
//                              <p className="text-xs text-purple-600">
//                                (+{formatCurrency(reinvestedNotAdded)} reinvested, not added to principal)
//                              </p>
//                           )}
                          
//                           {initialInvestment > 0 && totalReinvestedAmount === 0 && (
//                              <p className="text-xs text-gray-600">
//                                Initial investment: {formatCurrency(initialInvestment)}
//                              </p>
//                           )}
                          
//                           {totalPaidInvestment > 0 && (
//                             <p className="text-xs text-green-600 font-medium">
//                               Principal Paid: {formatCurrency(totalPaidInvestment)}
//                               {latestInvestment.paidInvestmentDate && (
//                                 <span className="ml-1 text-gray-500">({formatDate(latestInvestment.paidInvestmentDate)})</span>
//                               )}
//                             </p>
//                           )}
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Total Returns</p>
//                           <p className="font-bold text-lg text-green-600">{formatCurrency(totalReturns)}</p>
//                           <p className="text-xs text-muted-foreground">ROI: {totalROI}%</p>
//                           {totalPaidReturns > 0 && (
//                             <p className="text-xs text-green-600 font-medium">
//                               Returns Paid: {formatCurrency(displayTotalPaidReturns)}
//                               {latestInvestment.paidReturnsDate && (
//                                 <span className="ml-1 text-gray-500">({formatDate(latestInvestment.paidReturnsDate)})</span>
//                               )}
//                             </p>
//                           )}
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Current Value</p>
//                           <p className="font-bold text-lg">
//                             {formatCurrency(displayInvestmentAmount + totalReturns)}
//                           </p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Share Ratio</p>
//                           <p className="font-bold text-lg">{latestInvestment.shareRatio}%</p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Payment Status Section */}
//                     {(totalPaidInvestment > 0 || totalPaidReturns > 0) && (
//                       <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded">
//                         <div className="flex items-center gap-2 mb-2">
//                           <CreditCard className="w-4 h-4 text-green-600" />
//                           <h4 className="text-sm font-medium text-green-700 dark:text-green-300">Payment Status</h4>
                          
//                           {/* Show deduction status */}
//                           {shouldDeductPayments ? (
//                             <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 ml-auto">
//                               <Minus className="w-3 h-3" /> Minus from Total
//                             </span>
//                           ) : (
//                             <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 ml-auto">
//                               <FileText className="w-3 h-3" /> Record Only
//                             </span>
//                           )}
//                         </div>
//                         <div className="grid grid-cols-2 gap-3 text-sm">
//                           <div className="space-y-2">
//                             <div>
//                               <p className="text-muted-foreground mb-1">Investment Amount</p>
//                               <div className="space-y-1">
//                                 <div className="flex justify-between items-center">
//                                   <span className="text-xs">Principal:</span>
//                                   <span className="font-medium">
//                                     {formatCurrency(totalInvestmentForCalculation)}
//                                   </span>
//                                 </div>
//                                 <div className="flex justify-between items-center">
//                                     <span className="text-xs text-green-600">Paid:</span>
//                                     <span className="font-medium text-green-600">
//                                         {formatCurrency(totalPaidInvestment)} 
//                                     </span>
//                                 </div>
//                                 <div className="flex justify-between items-center border-t pt-1">
//                                   <span className="text-xs font-medium">Due:</span>
//                                   <span className="font-medium">{formatCurrency(netInvestment)}</span>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <div>
//                               <p className="text-muted-foreground mb-1">Returns Amount</p>
//                               <div className="space-y-1">
//                                 <div className="flex justify-between items-center">
//                                   <span className="text-xs">Earned:</span>
//                                   <span className="font-medium">{formatCurrency(totalReturns)}</span>
//                                 </div>
//                                 <div className="flex justify-between items-center">
//                                     <span className="text-xs text-green-600">Paid:</span>
//                                     <span className="font-medium text-green-600">
//                                         {formatCurrency(displayTotalPaidReturns)} 
//                                     </span>
//                                 </div>
//                                 <div className="flex justify-between items-center border-t pt-1">
//                                   <span className="text-xs font-medium">Due:</span>
//                                   <span className="font-medium">{formatCurrency(displayNetReturns)}</span>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
                        
//                         <div className="mt-3 pt-3 border-t">
//                           <p className="text-sm text-muted-foreground mb-2">Summary</p>
//                           <div className="space-y-2">
//                             <div className="flex justify-between items-center">
//                               <span className="text-sm">Total Investment:</span>
//                               <span className="font-medium">
//                                 {formatCurrency(displayInvestmentAmount)}
//                               </span>
//                             </div>
//                             <div className="flex justify-between items-center">
//                               <span className="text-sm">Total Portfolio:</span>
//                               <span className="font-medium">
//                                 {formatCurrency(displayInvestmentAmount + totalReturns)}
//                               </span>
//                             </div>
                            
//                             <div className="flex justify-between items-center">
//                               <span className="text-sm text-green-600">Total Paid:</span>
//                               <div className="text-right">
//                                 <span className="font-medium text-green-600">
//                                   {formatCurrency(totalCashGiven)}
//                                 </span>
//                                 {(latestInvestment.paidInvestmentDate || latestInvestment.paidReturnsDate) && (
//                                   <div className="text-[10px] text-gray-500 mt-1">
//                                     {latestInvestment.paidInvestmentDate && (
//                                       <div>Principal: {formatDate(latestInvestment.paidInvestmentDate)}</div>
//                                     )}
//                                     {latestInvestment.paidReturnsDate && (
//                                       <div>Returns: {formatDate(latestInvestment.paidReturnsDate)}</div>
//                                     )}
//                                   </div>
//                                 )}
//                               </div>
//                             </div>
//                             <div className="flex justify-between items-center border-t pt-2 mt-1">
//                               <span className="text-sm font-medium">Balance Due:</span>
//                               <span className={`font-medium ${netTotal > 0 ? 'text-amber-600' : 'text-green-600'}`}>
//                                 {formatCurrency(netTotal)}
//                               </span>
//                             </div>
//                             {netTotal === 0 && (
//                               <p className="text-xs text-green-600 font-medium text-center mt-1">✅ Fully settled</p>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     {/* Year-by-Year Breakdown */}
//                     <div className="space-y-3">
//                       {allYears.map((year, index) => {
//                         const existingInvestment = sortedInvestments.find(
//                           inv => getYear(inv.yearSummaryId) === year
//                         );
                        
//                         if (!existingInvestment) return null;
                        
//                         const yearReinvested = getIsReinvested(existingInvestment);
//                         const addToPrincipal = getAddToPrincipal(existingInvestment);
//                         const isCurrentFYYear = isCurrentFinancialYear(year);
//                         const showScheduledMessage = shouldShowScheduledMessage(existingInvestment);
//                         const futureYear = isFutureYear(year);
//                         const yearPaid = getIsPaid(existingInvestment);
//                         const yearDeductFromTotal = checkBoolean(existingInvestment.deductFromTotal);
                        
//                         return (
//                           <div key={`${investId}-${year}-${index}`} 
//                                className={`p-3 border rounded-lg ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'} ${
//                                  yearReinvested ? 'border-blue-200 dark:border-blue-800' : ''
//                                } ${isCurrentFYYear ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10' : ''}
//                                ${futureYear ? 'border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/50' : ''}
//                                ${yearPaid ? 'border-green-300 dark:border-green-700 bg-green-50/50 dark:bg-green-900/20' : ''}`}>
//                             <div className="flex justify-between items-center mb-2">
//                               <div className="flex items-center gap-2">
//                                 <h5 className="font-medium text-sm">FY: {year || "N/A"}</h5>
//                                 {isCurrentFYYear && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                                     <Clock className="w-2.5 h-2.5" />
//                                     <span>Current</span>
//                                   </span>
//                                 )}
//                                 {futureYear && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                                     <Calendar className="w-2.5 h-2.5" />
//                                     <span>Future</span>
//                                   </span>
//                                 )}
//                                 {yearReinvested && (
//                                   <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
//                                     addToPrincipal ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
//                                   }`}>
//                                     <RotateCcw className="w-2.5 h-2.5" />
//                                     <span>{addToPrincipal ? 'Added to Principal' : 'Reinvested'}</span>
//                                   </span>
//                                 )}
//                                 {yearPaid && (
//                                   <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
//                                     yearDeductFromTotal ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
//                                   }`}>
//                                     <CheckCircle className="w-2.5 h-2.5" />
//                                     <span>{yearDeductFromTotal ? 'Paid (Minus)' : 'Paid (Record)'}</span>
//                                   </span>
//                                 )}
//                               </div>
//                               <span className="text-xs text-muted-foreground">
//                                 {formatDate(existingInvestment.updatedAt || existingInvestment.createdAt)}
//                               </span>
//                             </div>
                            
//                             <div className="space-y-1 text-sm">
//                               <div className="grid grid-cols-2 gap-2">
//                                 <div>
//                                   <span className="text-muted-foreground">Current Returns:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Returns will be scheduled
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment.currentYearReturns || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">Previous Due:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage && existingInvestment.previousYearDueProfit === 0 ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will be calculated
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment?.previousYearDueProfit || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">Consolidated:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Pending calculation
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment?.consolidatedProfit || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">ROI:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will be updated
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{existingInvestment?.returnsOnInvestment || 0}%</span>
//                                     )}
//                                   </div>
//                                 </div>
//                               </div>
                              
//                               {yearPaid && existingInvestment && (
//                                 <div className="mt-2 pt-2 border-t border-green-100">
//                                   <div className="flex items-center gap-2 mb-1">
//                                     <CreditCard className="w-3 h-3 text-green-600" />
//                                     <p className="text-xs text-green-700 dark:text-green-300 font-medium">
//                                       Payment for this year {!yearDeductFromTotal && "(Record Only)"}
//                                     </p>
//                                   </div>
//                                   <div className="grid grid-cols-2 gap-2 text-xs">
//                                     <div>
//                                       <span className="text-muted-foreground">Investment Paid:</span>
//                                       <p className="text-green-600">{formatCurrency(existingInvestment.paidInvestmentAmount || 0)}</p>
//                                     </div>
//                                     <div>
//                                       <span className="text-muted-foreground">Returns Paid:</span>
//                                       <p className="text-green-600">{formatCurrency(existingInvestment.paidReturnsAmount || 0)}</p>
//                                     </div>
//                                   </div>
//                                   {!yearDeductFromTotal && (
//                                     <p className="text-xs text-gray-500 mt-1">
//                                       (Not subtracted from totals)
//                                     </p>
//                                   )}
//                                 </div>
//                               )}
                              
//                               {yearReinvested && (
//                                 <div className="mt-2 pt-2 border-t border-blue-100">
//                                   <div className="flex items-center gap-2 mb-1">
//                                     <RotateCcw className="w-3 h-3 text-blue-600" />
//                                     <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">Reinvestment for this year</p>
//                                   </div>
//                                   {existingInvestment.reinvestedAmount > 0 && (
//                                     <p className="text-xs text-blue-600 dark:text-blue-400">
//                                       Amount: {formatCurrency(existingInvestment.reinvestedAmount)}
//                                     </p>
//                                   )}
//                                   {existingInvestment.reinvestedDescription && (
//                                     <p className="text-xs text-blue-600 dark:text-blue-400">
//                                       {existingInvestment.reinvestedDescription}
//                                     </p>
//                                   )}
//                                   {addToPrincipal ? (
//                                     <p className="text-xs text-dark blue-600 dark:text-blue-400">
//                                       ✓ Added to principal calculation
//                                     </p>
//                                   ) : (
//                                     <p className="text-xs text-purple-600 dark:text-purple-400">
//                                       ✗ Not added to principal calculation
//                                     </p>
//                                   )}
//                                 </div>
//                               )}
                              
//                               {existingInvestment?.paymentStatus && (
//                                 <div className="mt-2 pt-2 border-t">
//                                   <p className="text-xs text-muted-foreground">Payment Status:</p>
//                                   <p className={`text-sm font-medium ${
//                                     yearReinvested ? 'text-blue-600' : yearPaid ? 'text-green-600' : ''
//                                   }`}>
//                                     {existingInvestment.paymentStatus}
//                                   </p>
//                                 </div>
//                               )}
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>

//                     {/* Investment Details */}
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Investment Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.date)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Agreement Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.agreementDate)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Lock-in Period:</span>
//                         <span className="font-medium text-foreground"> {formatLockinYears(latestInvestment?.lockinYears)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Maturity Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.maturityDate)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Share Ratio:</span>
//                         <span className="font-medium text-foreground"> {latestInvestment.shareRatio} % </span>
//                       </div>
                      
//                       {!isMatured && latestInvestment?.maturityDate && (
//                         <div className="flex items-center gap-2 text-green-600">
//                           <Clock className="w-4 h-4" />
//                           <span className="text-sm">{daysRemaining} days remaining</span>
//                         </div>
//                       )}
                      
//                       <div className="flex items-start gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4 mt-1" />
//                         <div className="flex-1">
//                           <span>Action Required:</span>
//                           <div className="mt-1 text-sm font-medium text-foreground">
//                             {latestInvestment.action || "No action specified"}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </>
//         )}
//       </div>

//       {/* Per Investment Chart - Only show if there are multiple years */}
//       {view === "card" && Object.keys(investmentGroups).length > 0 && (
//         <div className="space-y-10 mt-8">
//           {Object.keys(investmentGroups).map((investId) => {
//             const validInvestments = investmentGroups[investId].filter(
//               x => getYear(x.yearSummaryId) !== null
//             );
            
//             if (validInvestments.length < 2) return null;
            
//             // Calculate initial investment
//             let initialInvestment = 0;
//             validInvestments.forEach(inv => {
//               const isReinvested = checkBoolean(inv.reinvested);
//               const invAmount = Number(inv.amount) || 0;
//               if (!isReinvested && invAmount > initialInvestment) {
//                 initialInvestment = invAmount;
//               }
//             });

//             const chartData = validInvestments.map((x) => ({
//               year: getYear(x.yearSummaryId),
//               investment: initialInvestment || 0,
//               consolidatedProfit: x.consolidatedProfit || 0,
//               reinvestedAmount: x.reinvestedAmount || 0,
//             })).sort((a, b) => a.year.localeCompare(b.year));

//             const latestInvestment = validInvestments[validInvestments.length - 1];
//             if (!latestInvestment) return null;
            
//             const isMatured = checkIfMatured(latestInvestment.maturityDate);
//             const hasAnyReinvestment = validInvestments.some(inv => getIsReinvested(inv));

//             return (
//               <Card key={investId} className="p-6">
//                 <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//                   <div className="flex items-center gap-3">
//                     <h3 className="text-xl font-semibold">Performance - {investId}</h3>
//                     {hasAnyReinvestment && (
//                       <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                         <RotateCcw className="w-3 h-3" />
//                         <span>REINVESTED</span>
//                       </div>
//                     )}
//                   </div>
//                   <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
//                     isMatured 
//                       ? 'bg-red-100 text-red-800 border border-red-200' 
//                       : 'bg-green-100 text-green-800 border border-green-200'
//                   }`}>
//                     {isMatured ? (
//                       <>
//                         <XCircle className="w-4 h-4" />
//                         <span>MATURED</span>
//                       </>
//                     ) : (
//                       <>
//                         <CheckCircle className="w-4 h-4" />
//                         <span>ACTIVE</span>
//                       </>
//                     )}
//                   </div>
//                 </div>
//                 <BarChartOverview
//                   title=""
//                   data={chartData}
//                   xAxisKey="year"
//                   barKeys={[
//                     { key: "investment", color: "#16a34a", name: "Investment" },
//                     { key: "consolidatedProfit", color: "#a39316ff", name: "Returns" }
//                   ]}
//                   extraTooltipFields={[
//                     { key: "reinvestedAmount", name: "Reinvested", formatter: formatCurrency }
//                   ]}
//                 />
//                 {hasAnyReinvestment && (
//                   <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
//                     <div className="flex items-center gap-2">
//                       <RotateCcw className="w-4 h-4 text-blue-600" />
//                       <div>
//                         <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Reinvestment Status</p>
//                         <p className="text-xs text-blue-600 dark:text-blue-400">
//                           {latestInvestment.reinvestedAmount > 0 
//                             ? `Reinvested amount: ${formatCurrency(latestInvestment.reinvestedAmount)}` 
//                             : `Principal amount continues to earn returns`}
//                         </p>
//                         {latestInvestment.reinvestedDescription && (
//                           <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
//                             {latestInvestment.reinvestedDescription}
//                           </p>
//                         )}
//                         {getAddToPrincipal(latestInvestment) ? (
//                           <p className="text-xs text-blue-600 dark:text-blue-400">
//                             ✓ Added to principal calculation
//                           </p>
//                         ) : (
//                           <p className="text-xs text-purple-600 dark:text-purple-400">
//                             ✗ Not added to principal calculation
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </Card>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// export default InvestorDetail;
// import React, { useEffect, useState } from "react";
// import { StatsCard } from "@/components/dashboard/StatsCard";
// // Importing from the current folder (pages/investors)
// import ReportDownloader from "./ReportDownloaders";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { 
//   ReceiptIndianRupee, Tags, User, Calendar, TrendingUp, Clock, 
//   CheckCircle, XCircle, RefreshCw, RotateCcw, CreditCard, 
//   DollarSign, FileText, Repeat, IndianRupee, CalendarClock, Minus,
//   FileDown, Download 
// } from "lucide-react"; // Added FileDown, Download
// import { useData } from "@/context/DataContext";
// import BarChartOverview from "@/components/dashboard/BarCharOverview";
// import { useParams } from "react-router-dom";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import DataTable from "@/components/Table/DataTable";

// // --- NEW IMPORTS FOR PDF ---
// import { PDFDownloadLink } from '@react-pdf/renderer';
// // Import the specific components for different styles
// import IndividualAgreementdetail from './IndividualAgreementdetail'; 
// import ConsolidatedAgreementDocument from './ConsolidatedAgreementDocument';

// function InvestorDetail() {
  
//   // --- HELPERS FOR COLUMNS ---
//   const formatDateCell = (info) => {
//     const val = info.getValue();
//     if (!val) return "-";
//     const d = new Date(val);
//     if (isNaN(d.getTime())) return "-";
//     return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//   };

//   const formatCurrency = (amount) =>
//     new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount || 0);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return "N/A";
//     return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
//   };

//   // --- HELPER: ROBUST BOOLEAN CHECK ---
//   const checkBoolean = (value) => {
//     if (value === true || value === "true" || value === "Yes" || value === 1) return true;
//     return false;
//   };

//   // --- COLUMNS CONFIG ---
//   const investmentColumns = [
//     { accessorKey: "investId", header: "Investment ID" },
//     {
//       accessorKey: "yearSummaryId",
//       header: "Financial Year",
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
//     { accessorKey: "date", header: "Investment Date", cell: formatDateCell },
//     { accessorKey: "agreementDate", header: "Agreement Date", cell: formatDateCell },
//     { accessorKey: "amount", header: "Investment Amount", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { 
//       accessorKey: "lockinYears", 
//       header: "Lockin Years",
//       cell: (info) => {
//         const lockinYears = info.getValue();
//         if (lockinYears === null || lockinYears === undefined) return "N/A";
//         return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//       }
//     },
//     { accessorKey: "maturityDate", header: "Maturity Date", cell: formatDateCell },
//     { accessorKey: "shareRatio", header: "Share Ratio", cell: (info) => `${info.getValue()} %` },
//     { accessorKey: "currentYearReturns", header: "Current Year Returns", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "previousYearDueProfit", header: "Previous Year Due Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "consolidatedProfit", header: "Consolidated Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "returnsOnInvestment", header: "Returns On Investment", cell: (info) => `${info.getValue()} %` },
//     { accessorKey: "description", header: "Description", cell: (info) => info.getValue()?.toString().slice(0, 50) || "-" },
//     { 
//       accessorKey: "reinvested", 
//       header: "Reinvested", 
//       cell: (info) => {
//         const value = info.getValue();
//         return checkBoolean(value) ? "Yes" : "No";
//       },
//     },
//     { 
//       accessorKey: "addToPrincipal", 
//       header: "Add to Principal", 
//       cell: (info) => {
//         const value = info.getValue();
//         return checkBoolean(value) ? "Yes" : "No";
//       },
//     },
//     { accessorKey: "reinvestedAmount", header: "Reinvested Amount", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
//     { accessorKey: "reinvestedDescription", header: "Reinvestment Description", cell: (info) => info.getValue()?.toString().slice(0, 50) || "-" },
//     {
//       accessorKey: "status",
//       header: "Payment Status",
//       cell: (info) => {
//         const status = info.getValue();
//         return checkBoolean(status) ? (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
//             <CheckCircle className="w-3 h-3" /> PAID
//           </span>
//         ) : (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
//             <XCircle className="w-3 h-3" /> UNPAID
//           </span>
//         );
//       },
//     },
//     { accessorKey: "paidInvestmentAmount", header: "Paid Investment", cell: (info) => formatCurrency(info.getValue()) || "-" },
//     { accessorKey: "paidInvestmentDate", header: "Principal Paid Date", cell: formatDateCell },
//     { accessorKey: "paidReturnsAmount", header: "Paid Returns", cell: (info) => formatCurrency(info.getValue()) || "-" },
//     { accessorKey: "paidReturnsDate", header: "Returns Paid Date", cell: formatDateCell },
//     {
//       accessorKey: "deductFromTotal",
//       header: "Minus from Total",
//       cell: (info) => {
//         const value = info.getValue();
//         return checkBoolean(value) ? (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
//             <CheckCircle className="w-3 h-3" /> YES
//           </span>
//         ) : (
//           <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//             <Minus className="w-3 h-3" /> NO
//           </span>
//         );
//       },
//     },
//     {
//       accessorKey: "paymentStatus",
//       header: "Payment Status Details",
//       cell: (info) => {
//         const status = info.getValue();
//         if (!status) return "N/A";
//         const statusParts = status.split("|");
//         const returnStatus = statusParts[0]?.trim();
//         const principalStatus = statusParts[1]?.trim();
        
//         const isAccumulating = returnStatus?.includes("ACCUMULATING");
//         const isLocked = principalStatus?.includes("LOCKED-IN");
        
//         return (
//           <div className="flex flex-col gap-1">
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${isAccumulating ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
//               {returnStatus || "N/A"}
//             </div>
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${isLocked ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
//               {principalStatus || "N/A"}
//             </div>
//           </div>
//         );
//       },
//     },
//     {
//       accessorKey: "action",
//       header: "Action Required",
//       cell: (info) => {
//         const action = info.getValue();
//         if (!action) return "-";
//         return <div className="text-sm text-muted-foreground max-w-xs">{action}</div>;
//       },
//     },
//     {
//       id: "investmentStatus",
//       header: "Investment Status",
//       cell: (info) => {
//         const investment = info.row.original;
//         const isMatured = checkIfMatured(investment.maturityDate);
//         const isReinvested = getIsReinvested(investment);
        
//         return (
//           <div className="flex flex-col gap-1">
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${isMatured ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'}`}>
//               {isMatured ? <><XCircle className="w-3 h-3" /> <span>MATURED</span></> : <><CheckCircle className="w-3 h-3" /> <span>ACTIVE</span></>}
//             </div>
//             {isReinvested && (
//               <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                 <RotateCcw className="w-3 h-3" /> <span>REINVESTED</span>
//               </div>
//             )}
//           </div>
//         );
//       },
//     },
//   ];
  
//   const { individualSummaryContext } = useData();
//   const { id } = useParams();

//   const [filteredList, setFilteredList] = useState([]);
//   const [financialYears, setFinancialYears] = useState([]);
//   const [selectedFY, setSelectedFY] = useState("ALL");
//   const [fullList, setFullList] = useState([]);
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [stats, setStats] = useState({
//     totalOriginalInvestment: 0,
//     totalOriginalReturns: 0,
//     totalInvestmentPaid: 0,
//     totalReturnsPaid: 0,
//     netInvestmentDue: 0,
//     netReturnsDue: 0,
//     netTotalDue: 0,
//     totalPortfolioValue: 0,
//     totalPaidAmount: 0,
//     activeInvestments: 0,
//     maturedInvestments: 0,
//     reinvestedInvestments: 0,
//     paidInvestments: 0,
//     unpaidInvestments: 0,
//     totalReinvestedAmount: 0,
//     totalReinvestedToPrincipal: 0,
//     totalReinvestedNotAdded: 0,
//     reinvestedInvestmentIds: []
//   });
//   const [investorInfo, setInvestorInfo] = useState(null);
  
//   const handleToggle = (newView) => setView(newView);

//   // Find the most recent payment dates from all investments
//   const allInvestments = individualSummaryContext.filter((i) => i.investorId._id === id);
//   const allPaidInvestments = allInvestments.filter(inv => 
//     (inv.paidInvestmentAmount > 0 || inv.paidReturnsAmount > 0) && 
//     (inv.paidInvestmentDate || inv.paidReturnsDate)
//   );

//   // Find the most recent principal payment date
//   const mostRecentPrincipalDate = allPaidInvestments
//     .filter(inv => inv.paidInvestmentDate)
//     .sort((a, b) => new Date(b.paidInvestmentDate) - new Date(a.paidInvestmentDate))[0]?.paidInvestmentDate;

//   // Find the most recent returns payment date  
//   const mostRecentReturnsDate = allPaidInvestments
//     .filter(inv => inv.paidReturnsDate)
//     .sort((a, b) => new Date(b.paidReturnsDate) - new Date(a.paidReturnsDate))[0]?.paidReturnsDate;
  
//   // --- HELPER FUNCTIONS ---
//   const getYear = (yearSummaryId) => {
//     if (!yearSummaryId) return null;
//     return yearSummaryId.year || null;
//   };

//   const sortInvestmentsByYear = (investments) => {
//     return [...investments].sort((a, b) => {
//       const yearA = getYear(a.yearSummaryId) || "";
//       const yearB = getYear(b.yearSummaryId) || "";
//       return yearA.localeCompare(yearB);
//     });
//   };

//   const checkIfMatured = (maturityDate) => {
//     if (!maturityDate) return false;
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     return maturity < today;
//   };

//   const getIsReinvested = (investment) => {
//     if (!investment) return false;
//     return checkBoolean(investment.reinvested);
//   };

//   const getAddToPrincipal = (investment) => {
//     return checkBoolean(investment.addToPrincipal);
//   };

//   const getIsPaid = (investment) => {
//     if (!investment) return false;
//     return checkBoolean(investment.status);
//   };

//   const calculateDaysRemaining = (maturityDate) => {
//     if (!maturityDate) return 0;
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     const diffTime = maturity - today;
//     return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//   };

//   const getCurrentFinancialYear = () => {
//     const today = new Date();
//     const year = today.getFullYear();
//     const month = today.getMonth() + 1;
//     if (month >= 4) {
//       return `${year}-${year + 1}`;
//     } else {
//       return `${year - 1}-${year}`;
//     }
//   };

//   const isCurrentFinancialYear = (yearStr) => {
//     if (!yearStr) return false;
//     return yearStr === getCurrentFinancialYear();
//   };

//   const shouldShowScheduledMessage = (investment) => {
//     const currentReturns = investment.currentYearReturns || 0;
//     const consolidatedProfit = investment.consolidatedProfit || 0;
//     const returnsOnInvestment = investment.returnsOnInvestment || 0;
//     return currentReturns === 0 && consolidatedProfit === 0 && returnsOnInvestment === 0;
//   };

//   const isFutureYear = (yearStr) => {
//     if (!yearStr) return false;
//     const today = new Date();
//     const currentYear = today.getFullYear();
//     const startYear = parseInt(yearStr.split('-')[0]);
//     return startYear > currentYear;
//   };

//   // --- CORE CALCULATION LOGIC (Global Stats) ---
//   const calculateNetAmounts = (investments) => {
//     const investmentMap = {};

//     // First pass: Find the initial investment (non-reinvestment with highest amount)
//     investments.forEach(inv => {
//       const investId = inv.investId;
      
//       if (!investmentMap[investId]) {
//         investmentMap[investId] = {
//           initialInvestment: 0,
//           reinvestedToPrincipal: 0,
//           reinvestedNotAdded: 0,
//           totalProfit: 0,
//           paidInv: 0,
//           paidRet: 0,
//           paidRetActual: 0, // Used for Due calculation
//           maturityDate: inv.maturityDate,
//           reinvested: false,
//           hasPaid: false
//         };
//       }

//       const isReinvested = checkBoolean(inv.reinvested);
//       const currentAmount = Number(inv.amount) || 0;
      
//       // Only set initialInvestment from non-reinvestment records
//       if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
//         investmentMap[investId].initialInvestment = currentAmount;
//       }
//     });

//     // Second pass: Handle reinvestments and other calculations
//     investments.forEach(inv => {
//       const investId = inv.investId;
      
//       // REINVESTMENT LOGIC
//       const isReinvested = checkBoolean(inv.reinvested);
//       const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
//       const rAmount = Number(inv.reinvestedAmount) || 0;
      
//       if (isReinvested) {
//         investmentMap[investId].reinvested = true;
        
//         if (shouldAddToPrincipal) {
//             investmentMap[investId].reinvestedToPrincipal += rAmount;
//         } else {
//             investmentMap[investId].reinvestedNotAdded += rAmount;
//         }
//       }

//       // PROFITS
//       investmentMap[investId].totalProfit += (Number(inv.consolidatedProfit) || 0);

//       // D. PAYMENTS - UPDATED LOGIC
//       const isPaid = checkBoolean(inv.status);
//       const shouldDeduct = checkBoolean(inv.deductFromTotal);
      
//       // --- NEW: Check if returns should be shown on dashboard ---
//       const showReturnsOnDashboard = inv.showOnDashboard !== false; 

//       if (isPaid) {
//         investmentMap[investId].hasPaid = true;
//         // If deductFromTotal is true or undefined (default to true), deduct the payments
//         if (shouldDeduct === true || inv.deductFromTotal === undefined) {
//           // Always add Investment Paid
//           investmentMap[investId].paidInv += (Number(inv.paidInvestmentAmount) || 0);
          
//           const pRet = (Number(inv.paidReturnsAmount) || 0);
//           investmentMap[investId].paidRetActual += pRet; // Always track actual payment

//           // --- NEW: Only add to VISIBLE Returns Paid if showOnDashboard is TRUE ---
//           if (showReturnsOnDashboard) {
//              investmentMap[investId].paidRet += pRet;
//           }
//         }
//       }
//       // Maturity Date
//       if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
//         investmentMap[investId].maturityDate = inv.maturityDate;
//       }
//     });

//     // Aggregate Totals
//     let tInv = 0, tRet = 0, tPInv = 0, tPRet = 0, tPRetActual = 0;
//     let active = 0, matured = 0, reinvestedCount = 0;
//     let totalReinvestedPrincipal = 0;
//     let totalReinvestedNotAdded = 0;
//     let totalAllReinvestments = 0;

//     Object.values(investmentMap).forEach(item => {
//       // Total Investment = Initial + (Reinvested ONLY if addToPrincipal was true)
//       tInv += (item.initialInvestment + item.reinvestedToPrincipal);
      
//       tRet += item.totalProfit;
//       tPInv += item.paidInv;
//       tPRet += item.paidRet; // Visible Paid
//       tPRetActual += item.paidRetActual; // Actual Paid
      
//       totalReinvestedPrincipal += item.reinvestedToPrincipal;
//       totalReinvestedNotAdded += item.reinvestedNotAdded;
//       totalAllReinvestments += (item.reinvestedToPrincipal + item.reinvestedNotAdded);

//       if (item.reinvested) reinvestedCount++;
//       if (checkIfMatured(item.maturityDate)) matured++; else active++;
//     });

//     // Calculate net values
//     const netInvDue = Math.max(0, tInv - tPInv);
//     // Use Actual Paid for Due calculation (Balance = Total - Actual Paid)
//     const netRetDue = Math.max(0, tRet - tPRetActual); 
    
//     const netTotalDue = netInvDue + netRetDue;
//     const totalPortfolio = tInv + tRet;

//     return {
//       totalOriginalInvestment: tInv,
//       totalOriginalReturns: tRet,
//       totalInvestmentPaid: tPInv,
//       totalReturnsPaid: tPRet, // This respects the hide flag
//       netInvestmentDue: netInvDue,
//       netReturnsDue: netRetDue, // This respects actual math
//       netTotalDue: netTotalDue,
//       totalPortfolioValue: totalPortfolio,
//       totalPaidAmount: tPInv + tPRet,
//       activeInvestments: active,
//       maturedInvestments: matured,
//       reinvestedInvestments: reinvestedCount,
//       totalReinvestedToPrincipal: totalReinvestedPrincipal,
//       totalReinvestedNotAdded: totalReinvestedNotAdded,
//       totalAllReinvestments: totalAllReinvestments,
//       paidInvestments: 0, 
//       unpaidInvestments: 0, 
//       reinvestedInvestmentIds: []
//     };
//   };

//   // --- EFFECTS ---
//   useEffect(() => {
//     const allRecords = individualSummaryContext.filter((i) => i.investorId._id === id);

//     // 1. Math logic: Background work uses ALL records (hidden + visible)
//     const totalStats = calculateNetAmounts(allRecords);
//     setStats(totalStats);

//     // 2. Dashboard logic: REMOVED THE FILTER so IDs stay visible
//     setFullList(allRecords);

//     // 3. Financial Years
//     const years = [...new Set(allRecords.map((x) => getYear(x.yearSummaryId)).filter(y => y))].sort();
//     setFinancialYears(years);

//     if (allRecords.length > 0) setInvestorInfo(allRecords[0].investorId);
//   }, [individualSummaryContext, id]);

//   useEffect(() => {
//     if (!individualSummaryContext) return;
//     const allRecords = individualSummaryContext.filter((i) => i.investorId._id === id);

//     if (selectedFY === "ALL") {
//        // Removed filter here too
//        setFilteredList(allRecords);
//        setStats(calculateNetAmounts(allRecords));
//     } else {
//        const recordsInFY = allRecords.filter(i => getYear(i.yearSummaryId) === selectedFY);
//        // Removed filter here too
//        setFilteredList(recordsInFY);
//        setStats(calculateNetAmounts(recordsInFY));
//     }
//   }, [selectedFY, individualSummaryContext, id]);

//   const investmentGroups = fullList.reduce((acc, item) => {
//     if (!acc[item.investId]) acc[item.investId] = [];
//     acc[item.investId].push(item);
//     return acc;
//   }, {});

//   const getFilteredInvestmentGroups = () => {
//     if (selectedFY === "ALL") {
//       return investmentGroups;
//     }
//     const filteredGroups = {};
//     Object.keys(investmentGroups).forEach(investId => {
//       const filteredYears = investmentGroups[investId].filter(
//         item => {
//           const year = getYear(item.yearSummaryId);
//           return year === selectedFY;
//         }
//       );
//       if (filteredYears.length > 0) {
//         filteredGroups[investId] = filteredYears;
//       }
//     });
//     return filteredGroups;
//   };

//   const formatLockinYears = (lockinYears) => {
//     if (lockinYears === null || lockinYears === undefined) return "N/A";
//     if (lockinYears % 1 !== 0) {
//       return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//     } else {
//       return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
//     }
//   };

//   return (
//     <div className="space-y-6 px-6">

//       {/* Investor Info Header */}
//       {investorInfo && (
//         <div className="border rounded-xl p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
//           <div className="flex items-center gap-4">
//             <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
//               <User className="w-8 h-8 text-primary" />
//             </div>
//             <div>
//               <h2 className="text-2xl font-bold">{investorInfo.name}</h2>
//               <p className="text-muted-foreground">
//                 Investor ID: {investorInfo.customId || investorInfo._id}
//               </p>
//               <div className="flex items-center gap-4 mt-2">
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
//                   <span className="text-sm font-medium">{stats.activeInvestments} Active</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-red-500"></div>
//                   <span className="text-sm font-medium">{stats.maturedInvestments} Matured</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <div className="w-3 h-3 rounded-full bg-blue-500"></div>
//                   <span className="text-sm font-medium">{stats.reinvestedInvestments} Reinvested</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Financial Year Filter */}
//       <div className="w-full flex justify-between items-center">
//         <div className="relative">
//           <select
//             className="border rounded-lg px-4 py-2 pr-10 bg-white dark:bg-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
//             value={selectedFY}
//             onChange={(e) => setSelectedFY(e.target.value)}
//           >
//             <option value="ALL">All Years</option>
//             {financialYears.map((yr) => (
//               <option key={yr} value={yr}>
//                 {yr}
//               </option>
//             ))}
//           </select>
//           <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
//         </div>

//         <div className="flex items-center gap-3">
          
//           {/* --- UPDATED: DOWNLOAD ALL AGREEMENTS BUTTON --- */}
//           {/* This button now uses the ConsolidatedAgreementDocument component */}
//           {investorInfo && fullList.length > 0 && (
//             <PDFDownloadLink
//               document={
//                 <ConsolidatedAgreementDocument 
//                   investor={investorInfo} 
//                   investments={fullList} // Pass all investments
//                 />
//               }
//               fileName={`Agreement_Full_${investorInfo?.name.replace(/\s+/g, '_')}.pdf`}
//             >
//               {({ blob, url, loading, error }) => (
//                 <button 
//                   className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-green-700 rounded-md hover:bg-green-800 disabled:opacity-50"
//                   disabled={loading}
//                   title="Download All Agreements"
//                 >
//                   <FileDown className="w-4 h-4" />
//                   {loading ? 'Generating...' : 'All Agreements'}
//                 </button>
//               )}
//             </PDFDownloadLink>
//           )}

//           <ReportDownloader 
//             data={filteredList}
//             title={`Investment Report - ${selectedFY}`}
//             columns={investmentColumns}
//           />
//           <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
//         </div>
//       </div>

//       {/* Main Stats Cards - UPDATED */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
//         <StatsCard
//           title={`Total Investment Principal ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.totalOriginalInvestment)} 
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Total capital invested"
//         />
//         <StatsCard
//           title={`Total Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.totalOriginalReturns)}  
//           icon={<TrendingUp className="w-5 h-5" />}
//           description="Returns earned"
//         />
//         <StatsCard
//           title={`Portfolio Value ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.totalPortfolioValue)}  
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Investment + Returns"
//         />
//         <StatsCard
//           title="Active"
//           value={stats.activeInvestments}
//           icon={<CheckCircle className="w-5 h-5 text-green-600" />}
//           description="Active investments"
//         />
//         <StatsCard
//           title="Matured"
//           value={stats.maturedInvestments}
//           icon={<XCircle className="w-5 h-5 text-red-600" />}
//           description="Matured investments"
//         />
//         <StatsCard
//           title="Reinvested"
//           value={stats.reinvestedInvestments}
//           icon={<RefreshCw className="w-5 h-5 text-blue-600" />}
//           description="Reinvested investments"
//         />
//       </div>
//             {/* Payment Status Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatsCard
//           title="Total Investment Returned"
//           value={formatCurrency(stats.totalInvestmentPaid)}
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Investment amount returned to investor"
//         />
//         <StatsCard
//           title="Total Returns Paid"
//           value={formatCurrency(stats.totalReturnsPaid)}
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Returns paid to investor"
//         />
        
//         <StatsCard
//           title="Total Amount Paid"
//           value={formatCurrency(stats.totalPaidAmount)}
//           icon={<IndianRupee className="w-5 h-5 text-green-600" />}
//           description={
//             <>
//               <div>Total amount paid to investor</div>
//               {(mostRecentPrincipalDate || mostRecentReturnsDate) && (
//                 <div className="text-[10px] text-gray-500 mt-1 space-y-0.5">
//                   {mostRecentPrincipalDate && (
//                     <div>Last Principal: {formatDate(mostRecentPrincipalDate)}</div>
//                   )}
//                   {mostRecentReturnsDate && (
//                     <div>Last Returns: {formatDate(mostRecentReturnsDate)}</div>
//                   )}
//                 </div>
//               )}
//             </>
//           }
//         />
//         <StatsCard
//           title="Remaining Investment"
//           value={formatCurrency(stats.netInvestmentDue)}
//           icon={<Minus className="w-5 h-5 text-amber-600" />}
//           description="Investment amount pending"
//         />
//         <StatsCard
//           title="Remaining Returns"
//           value={formatCurrency(stats.netReturnsDue)}
//           icon={<Minus className="w-5 h-5 text-amber-600" />}
//           description="Returns amount pending"
//         />
//       </div>

//       {/* Investment Details - Table View */}
//       {view === "table" && (
//         <div>
//           <DataTable
//             data={filteredList}
//             columns={investmentColumns}
//             globalFilter={globalFilter}
//             onGlobalFilterChange={setGlobalFilter}
//           />
//         </div>
//       )}

//       {/* Investment Details - Card View */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
//         {view === "card" && ( 
//           <>
//           {Object.entries(getFilteredInvestmentGroups())
//   // --- ADD THIS SORT BLOCK ---
//   .sort(([idA], [idB]) => {
//     // This sorts alphanumeric IDs naturally (e.g. IS2 comes before IS10, and IS21021 comes before IS21021.2)
//     return idA.localeCompare(idB, undefined, { numeric: true });
//   })
//   // ---------------------------
//   .map(([investId, investments]) => {
//       const sortedInvestments = sortInvestmentsByYear(investments);
//       const latestInvestment = sortedInvestments[sortedInvestments.length - 1];
//       if (!latestInvestment) return null;

//       const isMatured = checkIfMatured(latestInvestment.maturityDate);
//       const daysRemaining = calculateDaysRemaining(latestInvestment.maturityDate);
//       const hasAnyReinvestment = sortedInvestments.some(inv => getIsReinvested(inv));
//       const hasAddToPrincipal = sortedInvestments.some(inv => getAddToPrincipal(inv));

//       // ... rest of your return code
//               // --- 1. CARD CALCULATION LOGIC ---

//               // A. Find initial investment (non-reinvestment year with highest amount)
//               let initialInvestment = 0;
//               sortedInvestments.forEach(inv => {
//                 const isReinvested = checkBoolean(inv.reinvested);
//                 const invAmount = Number(inv.amount) || 0;
                
//                 if (!isReinvested && invAmount > initialInvestment) {
//                   initialInvestment = invAmount;
//                 }
//               });

//               // B. If no non-reinvestment year found, find minimum as likely initial
//               if (initialInvestment === 0) {
//                 const nonZeroAmounts = sortedInvestments
//                   .map(inv => Number(inv.amount) || 0)
//                   .filter(amount => amount > 0);
                
//                 if (nonZeroAmounts.length > 0) {
//                   initialInvestment = Math.min(...nonZeroAmounts);
//                 }
//               }

//               // C. Reinvestment Calculations
//               let reinvestedToPrincipal = 0;
//               let reinvestedNotAdded = 0;
//               let totalReinvestedAmount = 0;

//               sortedInvestments.forEach(inv => {
//                 const isReinvested = checkBoolean(inv.reinvested);
//                 const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
//                 const rAmount = Number(inv.reinvestedAmount) || 0;
                
//                 if (isReinvested) {
//                   totalReinvestedAmount += rAmount;
                  
//                   if (shouldAddToPrincipal) {
//                     reinvestedToPrincipal += rAmount;
//                   } else {
//                     reinvestedNotAdded += rAmount;
//                   }
//                 }
//               });

//               // D. Final calculations
//               // Total investment for calculation = Initial + Only reinvestments added to principal
//               const totalInvestmentForCalculation = initialInvestment + reinvestedToPrincipal;
              
//               // Displayed investment = Only Initial + reinvestments added to principal
//               const displayInvestmentAmount = totalInvestmentForCalculation;

//               const totalReturns = sortedInvestments.reduce((sum, inv) => sum + (Number(inv.consolidatedProfit) || 0), 0);
              
//               // Calculate payments with deductFromTotal logic
//               let totalPaidInvestment = 0;
//               let totalPaidReturns = 0;       // For Display
//               let totalPaidReturnsActual = 0; // For Due Calc
              
//               sortedInvestments.forEach(inv => {
//                 const isPaid = checkBoolean(inv.status);
//                 const shouldDeduct = checkBoolean(inv.deductFromTotal);
//                 const showReturnsOnDashboard = inv.showOnDashboard !== false; // Check flag
                
//                 if (isPaid && (shouldDeduct === true || inv.deductFromTotal === undefined)) {
//                   totalPaidInvestment += (Number(inv.paidInvestmentAmount) || 0);
                  
//                   const pRet = (Number(inv.paidReturnsAmount) || 0);
//                   totalPaidReturnsActual += pRet;

//                   if (showReturnsOnDashboard) {
//                       totalPaidReturns += pRet;
//                   }
//                 }
//               });
              
//               const hasPaidYear = sortedInvestments.some(inv => getIsPaid(inv));
              
//               // Net calculations using totalInvestmentForCalculation (for principal calculations)
//               const netInvestment = Math.max(0, totalInvestmentForCalculation - totalPaidInvestment);
//               // Use Actual Paid for Card Due
//               const netReturns = Math.max(0, totalReturns - totalPaidReturnsActual); 

//               // Check if this investment card should hide returns for total calculation
//               const hideReturnsForThisCard = sortedInvestments.some(inv => inv.showOnDashboard === false);
              
//               const displayTotalPaidReturns = totalPaidReturns;
//               const displayNetReturns = netReturns;
              
//               const netTotal = netInvestment + netReturns;
//               const totalCashGiven = totalPaidInvestment + totalPaidReturns;
              
//               // ROI calculation uses totalInvestmentForCalculation as denominator
//               const totalROI = totalInvestmentForCalculation > 0 ? 
//                 ((totalReturns / totalInvestmentForCalculation) * 100).toFixed(2) : 0;
              
//               const allYears = sortedInvestments
//                 .map(inv => getYear(inv.yearSummaryId))
//                 .filter(year => year !== null)
//                 .sort((a, b) => {
//                   const startYearA = parseInt(a.split('-')[0]);
//                   const startYearB = parseInt(b.split('-')[0]);
//                   return startYearA - startYearB;
//                 });
              
//               const yearsList = allYears.join(", ");
              
//               // Check if payments should be deducted for this investment
//               const shouldDeductPayments = latestInvestment.deductFromTotal !== false;
              
//               return (
//                 <Card key={investId} className="border-muted-foreground/20 hover:shadow-md transition-shadow">
//                   <CardHeader className="pb-3">
//                     <div className="flex items-start justify-between">
//                       <div className="flex-1">
//                         <div className="flex flex-wrap items-center gap-2 mb-2">
//                           <CardTitle className="text-lg font-semibold">
//                             {investId}
//                           </CardTitle>
                          
//                           <div className="flex flex-wrap gap-2">
//                             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
//                               isMatured 
//                                 ? 'bg-red-100 text-red-800 border border-red-200' 
//                                 : 'bg-green-100 text-green-800 border border-green-200'
//                             }`}>
//                               {isMatured ? (
//                                 <>
//                                   <XCircle className="w-3 h-3" />
//                                   <span>MATURED</span>
//                                 </>
//                               ) : (
//                                 <>
//                                   <CheckCircle className="w-3 h-3" />
//                                   <span>ACTIVE</span>
//                                 </>
//                               )}
//                             </div>
                            
//                             {hasAnyReinvestment && (
//                               <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
//                                 hasAddToPrincipal 
//                                   ? 'bg-blue-100 text-blue-800 border border-blue-200' 
//                                   : 'bg-purple-100 text-purple-800 border border-purple-200'
//                               }`}>
//                                 <RotateCcw className="w-3 h-3" />
//                                 <span>{hasAddToPrincipal ? 'REINVESTED TO PRINCIPAL' : 'REINVESTED'}</span>
//                               </div>
//                             )}
//                           </div>
//                         </div>
                        
//                         <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
//                           <span className="flex items-center gap-1">
//                             <Tags className="w-3 h-3" />
//                             Financial Years: {yearsList || "N/A"}
//                           </span>
//                           <span className="flex items-center gap-1">
//                             <Calendar className="w-3 h-3" />
//                             Lock-in Period: {formatLockinYears(latestInvestment?.lockinYears)}
//                           </span>
//                         </div>
//                       </div>

//                       {/* --- UPDATED: SINGLE AGREEMENT DOWNLOAD BUTTON --- */}
//                       {/* This button uses the IndividualAgreementdetail component */}
//                       <div className="ml-2">
//                          <PDFDownloadLink
//                             document={
//                                <IndividualAgreementdetail 
//                                   investor={investorInfo} 
//                                   investments={[latestInvestment]} // Pass single investment
//                                />
//                             }
//                             fileName={`Agreement_${investId}.pdf`}
//                          >
//                             {({ blob, url, loading, error }) => (
//                                <button 
//                                   className="p-2 text-green-700 hover:bg-green-50 rounded-full transition-colors border border-transparent hover:border-green-100" 
//                                   title="Download Agreement"
//                                   disabled={loading}
//                                >
//                                   {loading ? <Clock className="w-4 h-4 animate-spin"/> : <Download className="w-5 h-5" />}
//                                </button>
//                             )}
//                          </PDFDownloadLink>
//                       </div>

//                     </div>
//                   </CardHeader>
              
//                   <CardContent className="space-y-4">
//                     {/* Investment Summary */}
//                     <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
//                       <div className="grid grid-cols-2 gap-3">
//                         <div>
//                           <p className="text-sm text-muted-foreground">Total Investment</p>
//                           <p className="font-bold text-lg">
//                             {formatCurrency(displayInvestmentAmount)}
//                           </p>
                          
//                           {/* Show reinvestment breakdown */}
//                           {reinvestedToPrincipal > 0 && (
//                              <p className="text-xs text-blue-600">
//                                (+{formatCurrency(reinvestedToPrincipal)} added to principal)
//                              </p>
//                           )}
                          
//                           {reinvestedNotAdded > 0 && (
//                              <p className="text-xs text-purple-600">
//                                (+{formatCurrency(reinvestedNotAdded)} reinvested, not added to principal)
//                              </p>
//                           )}
                          
//                           {initialInvestment > 0 && totalReinvestedAmount === 0 && (
//                              <p className="text-xs text-gray-600">
//                                Initial investment: {formatCurrency(initialInvestment)}
//                              </p>
//                           )}
                          
//                           {totalPaidInvestment > 0 && (
//                             <p className="text-xs text-green-600 font-medium">
//                               Principal Paid: {formatCurrency(totalPaidInvestment)}
//                               {latestInvestment.paidInvestmentDate && (
//                                 <span className="ml-1 text-gray-500">({formatDate(latestInvestment.paidInvestmentDate)})</span>
//                               )}
//                             </p>
//                           )}
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Total Returns</p>
//                           <p className="font-bold text-lg text-green-600">{formatCurrency(totalReturns)}</p>
//                           <p className="text-xs text-muted-foreground">ROI: {totalROI}%</p>
//                           {totalPaidReturns > 0 && (
//                             <p className="text-xs text-green-600 font-medium">
//                               Returns Paid: {formatCurrency(displayTotalPaidReturns)}
//                               {latestInvestment.paidReturnsDate && (
//                                 <span className="ml-1 text-gray-500">({formatDate(latestInvestment.paidReturnsDate)})</span>
//                               )}
//                             </p>
//                           )}
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Current Value</p>
//                           <p className="font-bold text-lg">
//                             {formatCurrency(displayInvestmentAmount + totalReturns)}
//                           </p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Share Ratio</p>
//                           <p className="font-bold text-lg">{latestInvestment.shareRatio}%</p>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Payment Status Section */}
//                     {(totalPaidInvestment > 0 || totalPaidReturns > 0) && (
//                       <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded">
//                         <div className="flex items-center gap-2 mb-2">
//                           <CreditCard className="w-4 h-4 text-green-600" />
//                           <h4 className="text-sm font-medium text-green-700 dark:text-green-300">Payment Status</h4>
                          
//                           {/* Show deduction status */}
//                           {shouldDeductPayments ? (
//                             <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 ml-auto">
//                               <Minus className="w-3 h-3" /> Minus from Total
//                             </span>
//                           ) : (
//                             <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 ml-auto">
//                               <FileText className="w-3 h-3" /> Record Only
//                             </span>
//                           )}
//                         </div>
//                         <div className="grid grid-cols-2 gap-3 text-sm">
//                           <div className="space-y-2">
//                             <div>
//                               <p className="text-muted-foreground mb-1">Investment Amount</p>
//                               <div className="space-y-1">
//                                 <div className="flex justify-between items-center">
//                                   <span className="text-xs">Principal:</span>
//                                   <span className="font-medium">
//                                     {formatCurrency(totalInvestmentForCalculation)}
//                                   </span>
//                                 </div>
//                                 <div className="flex justify-between items-center">
//                                     <span className="text-xs text-green-600">Paid:</span>
//                                     <span className="font-medium text-green-600">
//                                         {formatCurrency(totalPaidInvestment)} 
//                                     </span>
//                                 </div>
//                                 <div className="flex justify-between items-center border-t pt-1">
//                                   <span className="text-xs font-medium">Due:</span>
//                                   <span className="font-medium">{formatCurrency(netInvestment)}</span>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>

//                           <div className="space-y-2">
//                             <div>
//                               <p className="text-muted-foreground mb-1">Returns Amount</p>
//                               <div className="space-y-1">
//                                 <div className="flex justify-between items-center">
//                                   <span className="text-xs">Earned:</span>
//                                   <span className="font-medium">{formatCurrency(totalReturns)}</span>
//                                 </div>
//                                 <div className="flex justify-between items-center">
//                                     <span className="text-xs text-green-600">Paid:</span>
//                                     <span className="font-medium text-green-600">
//                                         {formatCurrency(displayTotalPaidReturns)} 
//                                     </span>
//                                 </div>
//                                 <div className="flex justify-between items-center border-t pt-1">
//                                   <span className="text-xs font-medium">Due:</span>
//                                   <span className="font-medium">{formatCurrency(displayNetReturns)}</span>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
                        
//                         <div className="mt-3 pt-3 border-t">
//                           <p className="text-sm text-muted-foreground mb-2">Summary</p>
//                           <div className="space-y-2">
//                             <div className="flex justify-between items-center">
//                               <span className="text-sm">Total Investment:</span>
//                               <span className="font-medium">
//                                 {formatCurrency(displayInvestmentAmount)}
//                               </span>
//                             </div>
//                             <div className="flex justify-between items-center">
//                               <span className="text-sm">Total Portfolio:</span>
//                               <span className="font-medium">
//                                 {formatCurrency(displayInvestmentAmount + totalReturns)}
//                               </span>
//                             </div>
                            
//                             <div className="flex justify-between items-center">
//                               <span className="text-sm text-green-600">Total Paid:</span>
//                               <div className="text-right">
//                                 <span className="font-medium text-green-600">
//                                   {formatCurrency(totalCashGiven)}
//                                 </span>
//                                 {(latestInvestment.paidInvestmentDate || latestInvestment.paidReturnsDate) && (
//                                   <div className="text-[10px] text-gray-500 mt-1">
//                                     {latestInvestment.paidInvestmentDate && (
//                                       <div>Principal: {formatDate(latestInvestment.paidInvestmentDate)}</div>
//                                     )}
//                                     {latestInvestment.paidReturnsDate && (
//                                       <div>Returns: {formatDate(latestInvestment.paidReturnsDate)}</div>
//                                     )}
//                                   </div>
//                                 )}
//                               </div>
//                             </div>
//                             <div className="flex justify-between items-center border-t pt-2 mt-1">
//                               <span className="text-sm font-medium">Balance Due:</span>
//                               <span className={`font-medium ${netTotal > 0 ? 'text-amber-600' : 'text-green-600'}`}>
//                                 {formatCurrency(netTotal)}
//                               </span>
//                             </div>
//                             {netTotal === 0 && (
//                               <p className="text-xs text-green-600 font-medium text-center mt-1">✅ Fully settled</p>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     {/* Year-by-Year Breakdown */}
//                     <div className="space-y-3">
//                       {allYears.map((year, index) => {
//                         const existingInvestment = sortedInvestments.find(
//                           inv => getYear(inv.yearSummaryId) === year
//                         );
                        
//                         if (!existingInvestment) return null;
                        
//                         const yearReinvested = getIsReinvested(existingInvestment);
//                         const addToPrincipal = getAddToPrincipal(existingInvestment);
//                         const isCurrentFYYear = isCurrentFinancialYear(year);
//                         const showScheduledMessage = shouldShowScheduledMessage(existingInvestment);
//                         const futureYear = isFutureYear(year);
//                         const yearPaid = getIsPaid(existingInvestment);
//                         const yearDeductFromTotal = checkBoolean(existingInvestment.deductFromTotal);
                        
//                         return (
//                           <div key={`${investId}-${year}-${index}`} 
//                                className={`p-3 border rounded-lg ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'} ${
//                                  yearReinvested ? 'border-blue-200 dark:border-blue-800' : ''
//                                } ${isCurrentFYYear ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10' : ''}
//                                ${futureYear ? 'border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/50' : ''}
//                                ${yearPaid ? 'border-green-300 dark:border-green-700 bg-green-50/50 dark:bg-green-900/20' : ''}`}>
//                             <div className="flex justify-between items-center mb-2">
//                               <div className="flex items-center gap-2">
//                                 <h5 className="font-medium text-sm">FY: {year || "N/A"}</h5>
//                                 {isCurrentFYYear && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                                     <Clock className="w-2.5 h-2.5" />
//                                     <span>Current</span>
//                                   </span>
//                                 )}
//                                 {futureYear && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                                     <Calendar className="w-2.5 h-2.5" />
//                                     <span>Future</span>
//                                   </span>
//                                 )}
//                                 {yearReinvested && (
//                                   <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
//                                     addToPrincipal ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
//                                   }`}>
//                                     <RotateCcw className="w-2.5 h-2.5" />
//                                     <span>{addToPrincipal ? 'Added to Principal' : 'Reinvested'}</span>
//                                   </span>
//                                 )}
//                                 {yearPaid && (
//                                   <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
//                                     yearDeductFromTotal ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
//                                   }`}>
//                                     <CheckCircle className="w-2.5 h-2.5" />
//                                     <span>{yearDeductFromTotal ? 'Paid (Minus)' : 'Paid (Record)'}</span>
//                                   </span>
//                                 )}
//                               </div>
//                               <span className="text-xs text-muted-foreground">
//                                 {formatDate(existingInvestment.updatedAt || existingInvestment.createdAt)}
//                               </span>
//                             </div>
                            
//                             <div className="space-y-1 text-sm">
//                               <div className="grid grid-cols-2 gap-2">
//                                 <div>
//                                   <span className="text-muted-foreground">Current Returns:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Returns will be scheduled
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment.currentYearReturns || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">Previous Due:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage && existingInvestment.previousYearDueProfit === 0 ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will be calculated
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment?.previousYearDueProfit || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">Consolidated:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Pending calculation
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{formatCurrency(existingInvestment?.consolidatedProfit || 0)}</span>
//                                     )}
//                                   </div>
//                                 </div>
//                                 <div>
//                                   <span className="text-muted-foreground">ROI:</span>
//                                   <div className="mt-1">
//                                     {showScheduledMessage ? (
//                                       <div className="flex items-center gap-1 text-amber-600">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will be updated
//                                         </span>
//                                       </div>
//                                     ) : (
//                                       <span className="font-medium">{existingInvestment?.returnsOnInvestment || 0}%</span>
//                                     )}
//                                   </div>
//                                 </div>
//                               </div>
                              
//                               {yearPaid && existingInvestment && (
//                                 <div className="mt-2 pt-2 border-t border-green-100">
//                                   <div className="flex items-center gap-2 mb-1">
//                                     <CreditCard className="w-3 h-3 text-green-600" />
//                                     <p className="text-xs text-green-700 dark:text-green-300 font-medium">
//                                       Payment for this year {!yearDeductFromTotal && "(Record Only)"}
//                                     </p>
//                                   </div>
//                                   <div className="grid grid-cols-2 gap-2 text-xs">
//                                     <div>
//                                       <span className="text-muted-foreground">Investment Paid:</span>
//                                       <p className="text-green-600">{formatCurrency(existingInvestment.paidInvestmentAmount || 0)}</p>
//                                     </div>
//                                     <div>
//                                       <span className="text-muted-foreground">Returns Paid:</span>
//                                       <p className="text-green-600">{formatCurrency(existingInvestment.paidReturnsAmount || 0)}</p>
//                                     </div>
//                                   </div>
//                                   {!yearDeductFromTotal && (
//                                     <p className="text-xs text-gray-500 mt-1">
//                                       (Not subtracted from totals)
//                                     </p>
//                                   )}
//                                 </div>
//                               )}
                              
//                               {yearReinvested && (
//                                 <div className="mt-2 pt-2 border-t border-blue-100">
//                                   <div className="flex items-center gap-2 mb-1">
//                                     <RotateCcw className="w-3 h-3 text-blue-600" />
//                                     <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">Reinvestment for this year</p>
//                                   </div>
//                                   {existingInvestment.reinvestedAmount > 0 && (
//                                     <p className="text-xs text-blue-600 dark:text-blue-400">
//                                       Amount: {formatCurrency(existingInvestment.reinvestedAmount)}
//                                     </p>
//                                   )}
//                                   {existingInvestment.reinvestedDescription && (
//                                     <p className="text-xs text-blue-600 dark:text-blue-400">
//                                       {existingInvestment.reinvestedDescription}
//                                     </p>
//                                   )}
//                                   {addToPrincipal ? (
//                                     <p className="text-xs text-dark blue-600 dark:text-blue-400">
//                                       ✓ Added to principal calculation
//                                     </p>
//                                   ) : (
//                                     <p className="text-xs text-purple-600 dark:text-purple-400">
//                                       ✗ Not added to principal calculation
//                                     </p>
//                                   )}
//                                 </div>
//                               )}
                              
//                               {existingInvestment?.paymentStatus && (
//                                 <div className="mt-2 pt-2 border-t">
//                                   <p className="text-xs text-muted-foreground">Payment Status:</p>
//                                   <p className={`text-sm font-medium ${
//                                     yearReinvested ? 'text-blue-600' : yearPaid ? 'text-green-600' : ''
//                                   }`}>
//                                     {existingInvestment.paymentStatus}
//                                   </p>
//                                 </div>
//                               )}
//                             </div>
//                           </div>
//                         );
//                       })}
//                     </div>

//                     {/* Investment Details */}
//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Investment Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.date)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Agreement Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.agreementDate)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Lock-in Period:</span>
//                         <span className="font-medium text-foreground"> {formatLockinYears(latestInvestment?.lockinYears)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Maturity Date:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.maturityDate)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Share Ratio:</span>
//                         <span className="font-medium text-foreground"> {latestInvestment.shareRatio} % </span>
//                       </div>
                      
//                       {!isMatured && latestInvestment?.maturityDate && (
//                         <div className="flex items-center gap-2 text-green-600">
//                           <Clock className="w-4 h-4" />
//                           <span className="text-sm">{daysRemaining} days remaining</span>
//                         </div>
//                       )}
                      
//                       <div className="flex items-start gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4 mt-1" />
//                         <div className="flex-1">
//                           <span>Action Required:</span>
//                           <div className="mt-1 text-sm font-medium text-foreground">
//                             {latestInvestment.action || "No action specified"}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </>
//         )}
//       </div>

//       {/* Per Investment Chart - Only show if there are multiple years */}
//       {view === "card" && Object.keys(investmentGroups).length > 0 && (
//         <div className="space-y-10 mt-8">
//           {Object.keys(investmentGroups).map((investId) => {
//             const validInvestments = investmentGroups[investId].filter(
//               x => getYear(x.yearSummaryId) !== null
//             );
            
//             if (validInvestments.length < 2) return null;
            
//             // Calculate initial investment
//             let initialInvestment = 0;
//             validInvestments.forEach(inv => {
//               const isReinvested = checkBoolean(inv.reinvested);
//               const invAmount = Number(inv.amount) || 0;
//               if (!isReinvested && invAmount > initialInvestment) {
//                 initialInvestment = invAmount;
//               }
//             });

//             const chartData = validInvestments.map((x) => ({
//               year: getYear(x.yearSummaryId),
//               investment: initialInvestment || 0,
//               consolidatedProfit: x.consolidatedProfit || 0,
//               reinvestedAmount: x.reinvestedAmount || 0,
//             })).sort((a, b) => a.year.localeCompare(b.year));

//             const latestInvestment = validInvestments[validInvestments.length - 1];
//             if (!latestInvestment) return null;
            
//             const isMatured = checkIfMatured(latestInvestment.maturityDate);
//             const hasAnyReinvestment = validInvestments.some(inv => getIsReinvested(inv));

//             return (
//               <Card key={investId} className="p-6">
//                 <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//                   <div className="flex items-center gap-3">
//                     <h3 className="text-xl font-semibold">Performance - {investId}</h3>
//                     {hasAnyReinvestment && (
//                       <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                         <RotateCcw className="w-3 h-3" />
//                         <span>REINVESTED</span>
//                       </div>
//                     )}
//                   </div>
//                   <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
//                     isMatured 
//                       ? 'bg-red-100 text-red-800 border border-red-200' 
//                       : 'bg-green-100 text-green-800 border border-green-200'
//                   }`}>
//                     {isMatured ? (
//                       <>
//                         <XCircle className="w-4 h-4" />
//                         <span>MATURED</span>
//                       </>
//                     ) : (
//                       <>
//                         <CheckCircle className="w-4 h-4" />
//                         <span>ACTIVE</span>
//                       </>
//                     )}
//                   </div>
//                 </div>
//                 <BarChartOverview
//                   title=""
//                   data={chartData}
//                   xAxisKey="year"
//                   barKeys={[
//                     { key: "investment", color: "#16a34a", name: "Investment" },
//                     { key: "consolidatedProfit", color: "#a39316ff", name: "Returns" }
//                   ]}
//                   extraTooltipFields={[
//                     { key: "reinvestedAmount", name: "Reinvested", formatter: formatCurrency }
//                   ]}
//                 />
//                 {hasAnyReinvestment && (
//                   <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
//                     <div className="flex items-center gap-2">
//                       <RotateCcw className="w-4 h-4 text-blue-600" />
//                       <div>
//                         <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Reinvestment Status</p>
//                         <p className="text-xs text-blue-600 dark:text-blue-400">
//                           {latestInvestment.reinvestedAmount > 0 
//                             ? `Reinvested amount: ${formatCurrency(latestInvestment.reinvestedAmount)}` 
//                             : `Principal amount continues to earn returns`}
//                         </p>
//                         {latestInvestment.reinvestedDescription && (
//                           <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
//                             {latestInvestment.reinvestedDescription}
//                           </p>
//                         )}
//                         {getAddToPrincipal(latestInvestment) ? (
//                           <p className="text-xs text-blue-600 dark:text-blue-400">
//                             ✓ Added to principal calculation
//                           </p>
//                         ) : (
//                           <p className="text-xs text-purple-600 dark:text-purple-400">
//                             ✗ Not added to principal calculation
//                           </p>
//                         )}
//                       </div>
//                     </div>
//                   </div>
//                 )}
//               </Card>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// export default InvestorDetail;
import React, { useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/StatsCard";
// Importing from the current folder (pages/investors)
import ReportDownloader from "./ReportDownloaders";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ReceiptIndianRupee, Tags, User, Calendar, TrendingUp, Clock, 
  CheckCircle, XCircle, RefreshCw, RotateCcw, CreditCard, 
  DollarSign, FileText, Repeat, IndianRupee, CalendarClock, Minus,
  FileDown, Download, Pencil, Save, X, IdCard, MapPin, UserCheck
} from "lucide-react"; 
import { useData } from "@/context/DataContext";
import BarChartOverview from "@/components/dashboard/BarCharOverview";
import { useParams } from "react-router-dom";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import DataTable from "@/components/Table/DataTable";
import API from "../../axios";
// --- NEW IMPORTS FOR PDF ---
import { PDFDownloadLink } from '@react-pdf/renderer';
// Import the specific components for different styles
import IndividualAgreementdetail from './IndividualAgreementdetail'; 
import ConsolidatedAgreementDocument from './ConsolidatedAgreementDocument';
import InvestorAgreementForm from './InvestorAgreementForm'; // Import the form

function InvestorDetail() {
  
  // --- HELPERS FOR COLUMNS ---
  const formatDateCell = (info) => {
    const val = info.getValue();
    if (!val) return "-";
    const d = new Date(val);
    if (isNaN(d.getTime())) return "-";
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(amount || 0);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  };

  // --- HELPER: ROBUST BOOLEAN CHECK ---
  const checkBoolean = (value) => {
    if (value === true || value === "true" || value === "Yes" || value === 1) return true;
    return false;
  };

  // --- COLUMNS CONFIG ---
  const investmentColumns = [
    { accessorKey: "investId", header: "Investment ID" },
    {
      accessorKey: "yearSummaryId",
      header: "Financial Year",
      cell: (info) => {
        const summary = info.getValue();
        return summary?.year || "N/A";
      },
    },
    {
      accessorKey: "investorId",
      header: "Investor",
      cell: (info) => {
        const investor = info.getValue();
        return investor?.name || "N/A";
      },
    },
    { accessorKey: "date", header: "Investment Date", cell: formatDateCell },
    { accessorKey: "agreementDate", header: "Agreement Date", cell: formatDateCell },
    { accessorKey: "amount", header: "Investment Amount", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "accountNumber", header: "Account Number", cell: (info) => info.getValue() || "-" },
    { accessorKey: "transactionId", header: "Transaction ID", cell: (info) => info.getValue() || "-" },
    { 
      accessorKey: "lockinYears", 
      header: "Lockin Years",
      cell: (info) => {
        const lockinYears = info.getValue();
        if (lockinYears === null || lockinYears === undefined) return "N/A";
        return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
      }
    },
    { accessorKey: "maturityDate", header: "Maturity Date", cell: formatDateCell },
    { accessorKey: "shareRatio", header: "Share Ratio", cell: (info) => `${info.getValue()} %` },
    { accessorKey: "currentYearReturns", header: "Current Year Returns", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "previousYearDueProfit", header: "Previous Year Due Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "consolidatedProfit", header: "Consolidated Profit", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "returnsOnInvestment", header: "Returns On Investment", cell: (info) => `${info.getValue()} %` },
    { accessorKey: "description", header: "Description", cell: (info) => info.getValue()?.toString().slice(0, 50) || "-" },
    { 
      accessorKey: "reinvested", 
      header: "Reinvested", 
      cell: (info) => {
        const value = info.getValue();
        return checkBoolean(value) ? "Yes" : "No";
      },
    },
    { 
      accessorKey: "addToPrincipal", 
      header: "Add to Principal", 
      cell: (info) => {
        const value = info.getValue();
        return checkBoolean(value) ? "Yes" : "No";
      },
    },
    { accessorKey: "reinvestedAmount", header: "Reinvested Amount", cell: (info) => formatCurrency(info.getValue()) || "N/A" },
    { accessorKey: "reinvestedDescription", header: "Reinvestment Description", cell: (info) => info.getValue()?.toString().slice(0, 50) || "-" },
    {
      accessorKey: "status",
      header: "Payment Status",
      cell: (info) => {
        const status = info.getValue();
        return checkBoolean(status) ? (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3" /> PAID
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircle className="w-3 h-3" /> UNPAID
          </span>
        );
      },
    },
    { accessorKey: "paidInvestmentAmount", header: "Paid Investment", cell: (info) => formatCurrency(info.getValue()) || "-" },
    { accessorKey: "paidInvestmentDate", header: "Principal Paid Date", cell: formatDateCell },
    { accessorKey: "paidReturnsAmount", header: "Paid Returns", cell: (info) => formatCurrency(info.getValue()) || "-" },
    { accessorKey: "paidReturnsDate", header: "Returns Paid Date", cell: formatDateCell },
    {
      accessorKey: "deductFromTotal",
      header: "Minus from Total",
      cell: (info) => {
        const value = info.getValue();
        return checkBoolean(value) ? (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3" /> YES
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            <Minus className="w-3 h-3" /> NO
          </span>
        );
      },
    },
    {
      accessorKey: "paymentStatus",
      header: "Payment Status Details",
      cell: (info) => {
        const status = info.getValue();
        if (!status) return "N/A";
        const statusParts = status.split("|");
        const returnStatus = statusParts[0]?.trim();
        const principalStatus = statusParts[1]?.trim();
        
        const isAccumulating = returnStatus?.includes("ACCUMULATING");
        const isLocked = principalStatus?.includes("LOCKED-IN");
        
        return (
          <div className="flex flex-col gap-1">
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${isAccumulating ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
              {returnStatus || "N/A"}
            </div>
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${isLocked ? 'bg-purple-100 text-purple-800 border border-purple-200' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
              {principalStatus || "N/A"}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "action",
      header: "Action Required",
      cell: (info) => {
        const action = info.getValue();
        if (!action) return "-";
        return <div className="text-sm text-muted-foreground max-w-xs">{action}</div>;
      },
    },
    {
      id: "investmentStatus",
      header: "Investment Status",
      cell: (info) => {
        const investment = info.row.original;
        const isMatured = checkIfMatured(investment.maturityDate);
        const isReinvested = getIsReinvested(investment);
        
        return (
          <div className="flex flex-col gap-1">
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${isMatured ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-green-100 text-green-800 border border-green-200'}`}>
              {isMatured ? <><XCircle className="w-3 h-3" /> <span>MATURED</span></> : <><CheckCircle className="w-3 h-3" /> <span>ACTIVE</span></>}
            </div>
            {isReinvested && (
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                <RotateCcw className="w-3 h-3" /> <span>REINVESTED</span>
              </div>
            )}
          </div>
        );
      },
    },
  ];
  
  const { individualSummaryContext } = useData();
  const { id } = useParams();

  const [filteredList, setFilteredList] = useState([]);
  const [financialYears, setFinancialYears] = useState([]);
  const [selectedFY, setSelectedFY] = useState("ALL");
  const [fullList, setFullList] = useState([]);
  const [view, setView] = useState("card");
  const [globalFilter, setGlobalFilter] = useState("");
  const [stats, setStats] = useState({
    totalOriginalInvestment: 0,
    totalOriginalReturns: 0,
    totalInvestmentPaid: 0,
    totalReturnsPaid: 0,
    netInvestmentDue: 0,
    netReturnsDue: 0,
    netTotalDue: 0,
    totalPortfolioValue: 0,
    totalPaidAmount: 0,
    activeInvestments: 0,
    maturedInvestments: 0,
    reinvestedInvestments: 0,
    paidInvestments: 0, 
    unpaidInvestments: 0, 
    totalReinvestedAmount: 0,
    totalReinvestedToPrincipal: 0,
    totalReinvestedNotAdded: 0,
    reinvestedInvestmentIds: []
  });
  const [investorInfo, setInvestorInfo] = useState(null);

  // --- MODAL STATE (Updated to support two types) ---
  // null = closed, 'main' = Consolidated (S/o, Address), 'individual' = Full Details
  const [editModalType, setEditModalType] = useState(null);
  const [selectedInvestId, setSelectedInvestId] = useState(null);
  const [formData, setFormData] = useState({
    address: "", fatherName: "", nomineeName: "", nomineeRelationship: "", 
    aadhaarNo: "", nomineeAadhaarNo: "", nomineeAddress: ""
  });
  
  const handleToggle = (newView) => setView(newView);

  // Find the most recent payment dates from all investments
  const allInvestments = individualSummaryContext.filter((i) => i.investorId._id === id);
  const allPaidInvestments = allInvestments.filter(inv => 
    (inv.paidInvestmentAmount > 0 || inv.paidReturnsAmount > 0) && 
    (inv.paidInvestmentDate || inv.paidReturnsDate)
  );

  // Find the most recent principal payment date
  const mostRecentPrincipalDate = allPaidInvestments
    .filter(inv => inv.paidInvestmentDate)
    .sort((a, b) => new Date(b.paidInvestmentDate) - new Date(a.paidInvestmentDate))[0]?.paidInvestmentDate;

  // Find the most recent returns payment date  
  const mostRecentReturnsDate = allPaidInvestments
    .filter(inv => inv.paidReturnsDate)
    .sort((a, b) => new Date(b.paidReturnsDate) - new Date(a.paidReturnsDate))[0]?.paidReturnsDate;
  
  // --- HELPER FUNCTIONS ---
  const getYear = (yearSummaryId) => {
    if (!yearSummaryId) return null;
    return yearSummaryId.year || null;
  };

  const sortInvestmentsByYear = (investments) => {
    return [...investments].sort((a, b) => {
      const yearA = getYear(a.yearSummaryId) || "";
      const yearB = getYear(b.yearSummaryId) || "";
      return yearA.localeCompare(yearB);
    });
  };

  const checkIfMatured = (maturityDate) => {
    if (!maturityDate) return false;
    const today = new Date();
    const maturity = new Date(maturityDate);
    return maturity < today;
  };

  const getIsReinvested = (investment) => {
    if (!investment) return false;
    return checkBoolean(investment.reinvested);
  };

  const getAddToPrincipal = (investment) => {
    return checkBoolean(investment.addToPrincipal);
  };

  const getIsPaid = (investment) => {
    if (!investment) return false;
    return checkBoolean(investment.status);
  };

  const calculateDaysRemaining = (maturityDate) => {
    if (!maturityDate) return 0;
    const today = new Date();
    const maturity = new Date(maturityDate);
    const diffTime = maturity - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getCurrentFinancialYear = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    if (month >= 4) {
      return `${year}-${year + 1}`;
    } else {
      return `${year - 1}-${year}`;
    }
  };

  const isCurrentFinancialYear = (yearStr) => {
    if (!yearStr) return false;
    return yearStr === getCurrentFinancialYear();
  };

  const shouldShowScheduledMessage = (investment) => {
    const currentReturns = investment.currentYearReturns || 0;
    const consolidatedProfit = investment.consolidatedProfit || 0;
    const returnsOnInvestment = investment.returnsOnInvestment || 0;
    return currentReturns === 0 && consolidatedProfit === 0 && returnsOnInvestment === 0;
  };

  const isFutureYear = (yearStr) => {
    if (!yearStr) return false;
    const today = new Date();
    const currentYear = today.getFullYear();
    const startYear = parseInt(yearStr.split('-')[0]);
    return startYear > currentYear;
  };

  // --- CORE CALCULATION LOGIC (Global Stats) ---
  const calculateNetAmounts = (investments) => {
    const investmentMap = {};

    // First pass: Find the initial investment (non-reinvestment with highest amount)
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
          paidRetActual: 0, // Used for Due calculation
          maturityDate: inv.maturityDate,
          reinvested: false,
          hasPaid: false
        };
      }

      const isReinvested = checkBoolean(inv.reinvested);
      const currentAmount = Number(inv.amount) || 0;
      
      // Only set initialInvestment from non-reinvestment records
      if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
        investmentMap[investId].initialInvestment = currentAmount;
      }
    });

    // Second pass: Handle reinvestments and other calculations
    investments.forEach(inv => {
      const investId = inv.investId;
      
      // REINVESTMENT LOGIC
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

      // PROFITS
      investmentMap[investId].totalProfit += (Number(inv.consolidatedProfit) || 0);

      // D. PAYMENTS - UPDATED LOGIC
      const isPaid = checkBoolean(inv.status);
      const shouldDeduct = checkBoolean(inv.deductFromTotal);
      
      // --- NEW: Check if returns should be shown on dashboard ---
      const showReturnsOnDashboard = inv.showOnDashboard !== false; 

      if (isPaid) {
        investmentMap[investId].hasPaid = true;
        // If deductFromTotal is true or undefined (default to true), deduct the payments
        if (shouldDeduct === true || inv.deductFromTotal === undefined) {
          // Always add Investment Paid
          investmentMap[investId].paidInv += (Number(inv.paidInvestmentAmount) || 0);
          
          const pRet = (Number(inv.paidReturnsAmount) || 0);
          investmentMap[investId].paidRetActual += pRet; // Always track actual payment

          // --- NEW: Only add to VISIBLE Returns Paid if showOnDashboard is TRUE ---
          if (showReturnsOnDashboard) {
             investmentMap[investId].paidRet += pRet;
          }
        }
      }
      // Maturity Date
      if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
        investmentMap[investId].maturityDate = inv.maturityDate;
      }
    });

    // Aggregate Totals
    let tInv = 0, tRet = 0, tPInv = 0, tPRet = 0, tPRetActual = 0;
    let active = 0, matured = 0, reinvestedCount = 0;
    let totalReinvestedPrincipal = 0;
    let totalReinvestedNotAdded = 0;
    let totalAllReinvestments = 0;

    Object.values(investmentMap).forEach(item => {
      // Total Investment = Initial + (Reinvested ONLY if addToPrincipal was true)
      tInv += (item.initialInvestment + item.reinvestedToPrincipal);
      
      tRet += item.totalProfit;
      tPInv += item.paidInv;
      tPRet += item.paidRet; // Visible Paid
      tPRetActual += item.paidRetActual; // Actual Paid
      
      totalReinvestedPrincipal += item.reinvestedToPrincipal;
      totalReinvestedNotAdded += item.reinvestedNotAdded;
      totalAllReinvestments += (item.reinvestedToPrincipal + item.reinvestedNotAdded);

      if (item.reinvested) reinvestedCount++;
      if (checkIfMatured(item.maturityDate)) matured++; else active++;
    });

    // Calculate net values
    const netInvDue = Math.max(0, tInv - tPInv);
    // Use Actual Paid for Due calculation (Balance = Total - Actual Paid)
    const netRetDue = Math.max(0, tRet - tPRetActual); 
    
    const netTotalDue = netInvDue + netRetDue;
    const totalPortfolio = tInv + tRet;

    return {
      totalOriginalInvestment: tInv,
      totalOriginalReturns: tRet,
      totalInvestmentPaid: tPInv,
      totalReturnsPaid: tPRet, // This respects the hide flag
      netInvestmentDue: netInvDue,
      netReturnsDue: netRetDue, // This respects actual math
      netTotalDue: netTotalDue,
      totalPortfolioValue: totalPortfolio,
      totalPaidAmount: tPInv + tPRet,
      activeInvestments: active,
      maturedInvestments: matured,
      reinvestedInvestments: reinvestedCount,
      totalReinvestedToPrincipal: totalReinvestedPrincipal,
      totalReinvestedNotAdded: totalReinvestedNotAdded,
      totalAllReinvestments: totalAllReinvestments,
      paidInvestments: 0, 
      unpaidInvestments: 0, 
      reinvestedInvestmentIds: []
    };
  };

  // --- EFFECTS ---
  useEffect(() => {
    const allRecords = individualSummaryContext.filter((i) => i.investorId._id === id);

    // 1. Math logic: Background work uses ALL records (hidden + visible)
    const totalStats = calculateNetAmounts(allRecords);
    setStats(totalStats);

    // 2. Dashboard logic: REMOVED THE FILTER so IDs stay visible
    setFullList(allRecords);

    // 3. Financial Years
    const years = [...new Set(allRecords.map((x) => getYear(x.yearSummaryId)).filter(y => y))].sort();
    setFinancialYears(years);

    if (allRecords.length > 0) {
        const inv = allRecords[0].investorId;
        setInvestorInfo(inv);
        // Initialize form data if available
        setFormData({
            address: inv.address || "",
            fatherName: inv.fatherName || "",
            nomineeName: inv.nomineeName || "",
            nomineeRelationship: inv.nomineeRelationship || "",
            aadhaarNo: inv.aadhaarNo || "", // Init Aadhaar
            nomineeAadhaarNo: inv.nomineeAadhaarNo || "",
            nomineeAddress: inv.nomineeAddress || ""
        });
    }
  }, [individualSummaryContext, id]);

  useEffect(() => {
    if (!individualSummaryContext) return;
    const allRecords = individualSummaryContext.filter((i) => i.investorId._id === id);

    if (selectedFY === "ALL") {
       // Removed filter here too
       setFilteredList(allRecords);
       setStats(calculateNetAmounts(allRecords));
    } else {
       const recordsInFY = allRecords.filter(i => getYear(i.yearSummaryId) === selectedFY);
       // Removed filter here too
       setFilteredList(recordsInFY);
       setStats(calculateNetAmounts(recordsInFY));
    }
  }, [selectedFY, individualSummaryContext, id]);

  // --- FORM HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Open modal for specific Investment ID (Nominee details)
  // --- PLACE THIS INSIDE InvestorDetail.jsx ---

// 1. Setup State for the Form

// 2. Helper to Open Nominee Form (Clicking Pencil on Card)
// 2. Helper to Open Nominee Form (Clicking Pencil on Card)
const handleOpenNomineeModal = async (inv) => {
    setEditModalType('individual');
    setSelectedInvestId(inv.investId);

    // 1. Set initial data from the existing object so the form opens instantly
    const initialData = {
       address: inv.address || investorInfo?.address || "",
       fatherName: inv.fatherName || investorInfo?.fatherName || "",
       aadhaarNo: inv.aadhaarNo || investorInfo?.aadhaarNo || "",
       nomineeName: inv.nomineeName || "",
       nomineeRelationship: inv.nomineeRelationship || "",
       nomineeAadhaarNo: inv.nomineeAadhaarNo || "",
       nomineeAddress: inv.nomineeAddress || ""
    };
    
    setFormData(initialData);

    // 2. Fetch the fresh, real data from your backend database
    try {
        const response = await API.get(`/agreement/nominee/${inv.investId}`);
        
        if (response.data) {
            const dbData = response.data;
            
            // Overwrite the form with the actual saved database data
            setFormData(prevData => ({
                ...prevData,
                address: dbData.address || prevData.address,
                fatherName: dbData.fatherName || prevData.fatherName,
                aadhaarNo: dbData.aadhaarNo || prevData.aadhaarNo,
                nomineeName: dbData.nomineeName || prevData.nomineeName,
                nomineeRelationship: dbData.nomineeRelationship || prevData.nomineeRelationship,
                nomineeAadhaarNo: dbData.nomineeAadhaarNo || prevData.nomineeAadhaarNo,
                nomineeAddress: dbData.nomineeAddress || prevData.nomineeAddress,
            }));

            // Silently update the local state so the PDF downloader has the latest data
            setFullList(currentList => 
                currentList.map(item => 
                    item.investId === inv.investId ? { ...item, ...dbData } : item
                )
            );
        }
    } catch (error) {
        console.error("Could not fetch saved nominee data", error);
    }
};
// 3. Helper to Open Profile Form (Clicking "Update Details" button)
const handleOpenMainModal = () => {
    setEditModalType('main');
    setSelectedInvestId(null);
    setFormData({
        address: investorInfo.address || "", 
        fatherName: investorInfo.fatherName || "",
        aadhaarNo: investorInfo.aadhaarNo || "", 
        nomineeName: "", nomineeRelationship: "", nomineeAadhaarNo: "", nomineeAddress: ""
    });
};

// 4. THE CONNECTION FUNCTION (Same as Investment.jsx)
// Inside InvestorDetail.jsx

  const handleSaveDetails = async () => {
    try {
      // 1. Nominee Details
      if (editModalType === 'individual' && selectedInvestId) {
        
        // ✅ NEW URL
        const response = await API.put(`/agreement/nominee/${selectedInvestId}`, formData);
        
        if (response.status === 200) {
           const updateList = (l) => l.map(i => i.investId === selectedInvestId ? { ...i, ...formData } : i);
           setFullList(prev => updateList(prev));
           setFilteredList(prev => updateList(prev));
           alert("✅ Nominee Details Updated!");
        }
      } 
      // 2. Global Profile
      else {
        
        // ✅ NEW URL
        const response = await API.put(`/agreement/profile/${investorInfo._id}`, formData);
        
        if (response.status === 200) {
            setInvestorInfo(prev => ({ ...prev, ...formData }));
            alert("✅ Profile Updated!");
        }
      }
    } catch (error) {
      console.error(error);
      alert("Error saving data. Check backend console.");
    } finally {
      setEditModalType(null); setSelectedInvestId(null);
    }
  };

  const investmentGroups = fullList.reduce((acc, item) => {
    if (!acc[item.investId]) acc[item.investId] = [];
    acc[item.investId].push(item);
    return acc;
  }, {});

  const getFilteredInvestmentGroups = () => {
    if (selectedFY === "ALL") {
      return investmentGroups;
    }
    const filteredGroups = {};
    Object.keys(investmentGroups).forEach(investId => {
      const filteredYears = investmentGroups[investId].filter(
        item => {
          const year = getYear(item.yearSummaryId);
          return year === selectedFY;
        }
      );
      if (filteredYears.length > 0) {
        filteredGroups[investId] = filteredYears;
      }
    });
    return filteredGroups;
  };

  const formatLockinYears = (lockinYears) => {
    if (lockinYears === null || lockinYears === undefined) return "N/A";
    if (lockinYears % 1 !== 0) {
      return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
    } else {
      return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
    }
  };

  return (
    <div className="space-y-6 px-6 relative">

    
    {/* ✅ THIS FORM MUST BE PRESENT IN BOTH FILES */}
    <InvestorAgreementForm 
        isOpen={!!editModalType} 
        onClose={() => setEditModalType(null)} 
        formData={formData} 
        handleInputChange={(e) => setFormData({...formData, [e.target.name]: e.target.value})} 
        onSave={handleSaveDetails} 
        mode={editModalType} 
    />
    
   

      {/* Investor Info Header */}
      {investorInfo && (
        <div className="border rounded-xl p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
                </div>
                <div>
                <h2 className="text-2xl font-bold">{investorInfo.name}</h2>
                <p className="text-muted-foreground">
                    Investor ID: {investorInfo.customId || investorInfo._id}
                </p>
                <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm font-medium">{stats.activeInvestments} Active</span>
                    </div>
                    <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="text-sm font-medium">{stats.maturedInvestments} Matured</span>
                    </div>
                    <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm font-medium">{stats.reinvestedInvestments} Reinvested</span>
                    </div>
                </div>
                </div>
            </div>

            {/* MAIN HEADER BUTTON: Opens 'main' type (Only Address & S/o) */}
            <button 
                onClick={handleOpenMainModal}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-blue-700 bg-blue-50 border-2 border-blue-200 rounded-lg shadow-sm hover:bg-blue-100 hover:border-blue-300 hover:shadow-md transition-all duration-200"
            >
                <Pencil className="w-4 h-4" />
                Update Details
            </button>
          </div>
        </div>
      )}

      {/* Financial Year Filter */}
      <div className="w-full flex justify-between items-center">
        <div className="relative">
          <select
            className="border rounded-lg px-4 py-2 pr-10 bg-white dark:bg-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
            value={selectedFY}
            onChange={(e) => setSelectedFY(e.target.value)}
          >
            <option value="ALL">All Years</option>
            {financialYears.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
          <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>

        <div className="flex items-center gap-3">
            
          {/* --- UPDATED: DOWNLOAD ALL AGREEMENTS BUTTON --- */}
          {investorInfo && fullList.length > 0 && (
            <PDFDownloadLink
              document={
                <ConsolidatedAgreementDocument 
                  investor={investorInfo} // This now includes updated formData details
                  investments={fullList} 
                />
              }
              fileName={`Agreement_Full_${investorInfo?.name.replace(/\s+/g, '_')}.pdf`}
            >
              {({ blob, url, loading, error }) => (
                <button 
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-green-700 rounded-md hover:bg-green-800 disabled:opacity-50"
                  disabled={loading}
                  title="Download All Agreements"
                >
                  <FileDown className="w-4 h-4" />
                  {loading ? 'Generating...' : 'All Agreements'}
                </button>
              )}
            </PDFDownloadLink>
          )}

          <ReportDownloader 
            data={filteredList}
            title={`Investment Report - ${selectedFY}`}
            columns={investmentColumns}
          />
          <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
        </div>
      </div>

      {/* Main Stats Cards - UPDATED */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <StatsCard
          title={`Total Investment Principal ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalOriginalInvestment)} 
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
          description="Total capital invested"
        />
        <StatsCard
          title={`Total Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalOriginalReturns)}   
          icon={<TrendingUp className="w-5 h-5" />}
          description="Returns earned"
        />
        <StatsCard
          title={`Portfolio Value ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalPortfolioValue)}   
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
          description="Investment + Returns"
        />
        <StatsCard
          title="Active"
          value={stats.activeInvestments}
          icon={<CheckCircle className="w-5 h-5 text-green-600" />}
          description="Active investments"
        />
        <StatsCard
          title="Matured"
          value={stats.maturedInvestments}
          icon={<XCircle className="w-5 h-5 text-red-600" />}
          description="Matured investments"
        />
        <StatsCard
          title="Reinvested"
          value={stats.reinvestedInvestments}
          icon={<RefreshCw className="w-5 h-5 text-blue-600" />}
          description="Reinvested investments"
        />
      </div>
            {/* Payment Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Investment Returned"
          value={formatCurrency(stats.totalInvestmentPaid)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
          description="Investment amount returned to investor"
        />
        <StatsCard
          title="Total Returns Paid"
          value={formatCurrency(stats.totalReturnsPaid)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
          description="Returns paid to investor"
        />
        
        <StatsCard
          title="Total Amount Paid"
          value={formatCurrency(stats.totalPaidAmount)}
          icon={<IndianRupee className="w-5 h-5 text-green-600" />}
          description={
            <>
              <div>Total amount paid to investor</div>
              {(mostRecentPrincipalDate || mostRecentReturnsDate) && (
                <div className="text-[10px] text-gray-500 mt-1 space-y-0.5">
                  {mostRecentPrincipalDate && (
                    <div>Last Principal: {formatDate(mostRecentPrincipalDate)}</div>
                  )}
                  {mostRecentReturnsDate && (
                    <div>Last Returns: {formatDate(mostRecentReturnsDate)}</div>
                  )}
                </div>
              )}
            </>
          }
        />
        <StatsCard
          title="Remaining Investment"
          value={formatCurrency(stats.netInvestmentDue)}
          icon={<Minus className="w-5 h-5 text-amber-600" />}
          description="Investment amount pending"
        />
        <StatsCard
          title="Remaining Returns"
          value={formatCurrency(stats.netReturnsDue)}
          icon={<Minus className="w-5 h-5 text-amber-600" />}
          description="Returns amount pending"
        />
        <StatsCard
          title={`Net Balance Due ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.netTotalDue)}   
          icon={<ReceiptIndianRupee className="w-5 h-5 text-amber-600" />}
          description="Remaining Inv. + Remaining Ret."
        />
      </div>
{/* --- WITHDRAWAL RULES NOTE --- */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-100 dark:border-blue-800/50 rounded-xl p-5 shadow-sm mt-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-blue-200 dark:bg-blue-800 p-1.5 rounded-full text-blue-700 dark:text-blue-200">
            <span className="text-sm">💡</span>
          </div>
          <h3 className="text-base font-semibold text-blue-900 dark:text-blue-100">
            How Withdrawals Work
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Principal Rules */}
          <div className="bg-white/70 dark:bg-slate-900/50 rounded-lg p-4 border border-blue-100/50 dark:border-blue-800/30 flex gap-3">
            <div className="mt-0.5">
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <span className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                Principal Amount
              </span>
              <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Safely locked during the investment term. Available for withdrawal <b>only after maturity</b>.
              </span>
            </div>
          </div>

          {/* Returns Rules */}
          <div className="bg-white/70 dark:bg-slate-900/50 rounded-lg p-4 border border-blue-100/50 dark:border-blue-800/30 flex gap-3">
            <div className="mt-0.5">
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <div>
              <span className="block font-semibold text-slate-800 dark:text-slate-200 mb-1">
                Returns & Profits
              </span>
              <span className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Completely flexible. You can withdraw your earned returns <b>at any time</b> during or after the term.
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* --- END WITHDRAWAL RULES NOTE --- */}
      {/* Investment Details - Table View */}
      {view === "table" && (
        <div>
          <DataTable
            data={filteredList}
            columns={investmentColumns}
            globalFilter={globalFilter}
            onGlobalFilterChange={setGlobalFilter}
          />
        </div>
      )}

      {/* Investment Details - Card View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
        {view === "card" && ( 
          <>
          {Object.entries(getFilteredInvestmentGroups())
  // --- ADD THIS SORT BLOCK ---
  // .sort(([idA], [idB]) => {
  //   // This sorts alphanumeric IDs naturally (e.g. IS2 comes before IS10, and IS21021 comes before IS21021.2)
  //   return idA.localeCompare(idB, undefined, { numeric: true });
  // })
  .sort(([idA, invListA], [idB, invListB]) => {
      // 1. Helper to find the latest investment for status check
      const sortedA = sortInvestmentsByYear(invListA);
      const latestA = sortedA[sortedA.length - 1];
      const isMaturedA = checkIfMatured(latestA?.maturityDate);

      const sortedB = sortInvestmentsByYear(invListB);
      const latestB = sortedB[sortedB.length - 1];
      const isMaturedB = checkIfMatured(latestB?.maturityDate);

      // 2. Primary Sort: Active (false) comes before Matured (true)
      if (isMaturedA !== isMaturedB) {
        return isMaturedA ? 1 : -1;
      }

      // 3. Secondary Sort: If status is same, sort by ID
      return idA.localeCompare(idB, undefined, { numeric: true });
  })
  // ---------------------------
  .map(([investId, investments]) => {
      const sortedInvestments = sortInvestmentsByYear(investments);
      const latestInvestment = sortedInvestments[sortedInvestments.length - 1];
      if (!latestInvestment) return null;

      const isMatured = checkIfMatured(latestInvestment.maturityDate);
      const daysRemaining = calculateDaysRemaining(latestInvestment.maturityDate);
      const hasAnyReinvestment = sortedInvestments.some(inv => getIsReinvested(inv));
      const hasAddToPrincipal = sortedInvestments.some(inv => getAddToPrincipal(inv));

      // ... rest of your return code
              // --- 1. CARD CALCULATION LOGIC ---

              // A. Find initial investment (non-reinvestment year with highest amount)
              let initialInvestment = 0;
              sortedInvestments.forEach(inv => {
                const isReinvested = checkBoolean(inv.reinvested);
                const invAmount = Number(inv.amount) || 0;
                
                if (!isReinvested && invAmount > initialInvestment) {
                  initialInvestment = invAmount;
                }
              });

              // B. If no non-reinvestment year found, find minimum as likely initial
              if (initialInvestment === 0) {
                const nonZeroAmounts = sortedInvestments
                  .map(inv => Number(inv.amount) || 0)
                  .filter(amount => amount > 0);
                
                if (nonZeroAmounts.length > 0) {
                  initialInvestment = Math.min(...nonZeroAmounts);
                }
              }

              // C. Reinvestment Calculations
              let reinvestedToPrincipal = 0;
              let reinvestedNotAdded = 0;
              let totalReinvestedAmount = 0;

              sortedInvestments.forEach(inv => {
                const isReinvested = checkBoolean(inv.reinvested);
                const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
                const rAmount = Number(inv.reinvestedAmount) || 0;
                
                if (isReinvested) {
                  totalReinvestedAmount += rAmount;
                  
                  if (shouldAddToPrincipal) {
                    reinvestedToPrincipal += rAmount;
                  } else {
                    reinvestedNotAdded += rAmount;
                  }
                }
              });

              // D. Final calculations
              // Total investment for calculation = Initial + Only reinvestments added to principal
              const totalInvestmentForCalculation = initialInvestment + reinvestedToPrincipal;
              
              // Displayed investment = Only Initial + reinvestments added to principal
              const displayInvestmentAmount = totalInvestmentForCalculation;

              const totalReturns = sortedInvestments.reduce((sum, inv) => sum + (Number(inv.consolidatedProfit) || 0), 0);
              
              // Calculate payments with deductFromTotal logic
              let totalPaidInvestment = 0;
              let totalPaidReturns = 0;       // For Display
              let totalPaidReturnsActual = 0; // For Due Calc
              
              sortedInvestments.forEach(inv => {
                const isPaid = checkBoolean(inv.status);
                const shouldDeduct = checkBoolean(inv.deductFromTotal);
                const showReturnsOnDashboard = inv.showOnDashboard !== false; // Check flag
                
                if (isPaid && (shouldDeduct === true || inv.deductFromTotal === undefined)) {
                  totalPaidInvestment += (Number(inv.paidInvestmentAmount) || 0);
                  
                  const pRet = (Number(inv.paidReturnsAmount) || 0);
                  totalPaidReturnsActual += pRet;

                  if (showReturnsOnDashboard) {
                      totalPaidReturns += pRet;
                  }
                }
              });
              
              const hasPaidYear = sortedInvestments.some(inv => getIsPaid(inv));
              
              // Net calculations using totalInvestmentForCalculation (for principal calculations)
              const netInvestment = Math.max(0, totalInvestmentForCalculation - totalPaidInvestment);
              // Use Actual Paid for Card Due
              const netReturns = Math.max(0, totalReturns - totalPaidReturnsActual); 

              // Check if this investment card should hide returns for total calculation
              const hideReturnsForThisCard = sortedInvestments.some(inv => inv.showOnDashboard === false);
              
              const displayTotalPaidReturns = totalPaidReturns;
              const displayNetReturns = netReturns;
              
              const netTotal = netInvestment + netReturns;
              const totalCashGiven = totalPaidInvestment + totalPaidReturns;
              
              // ROI calculation uses totalInvestmentForCalculation as denominator
              const totalROI = totalInvestmentForCalculation > 0 ? 
                ((totalReturns / totalInvestmentForCalculation) * 100).toFixed(2) : 0;
              
              const allYears = sortedInvestments
                .map(inv => getYear(inv.yearSummaryId))
                .filter(year => year !== null)
                .sort((a, b) => {
                  const startYearA = parseInt(a.split('-')[0]);
                  const startYearB = parseInt(b.split('-')[0]);
                  return startYearA - startYearB;
                });
              
              const yearsList = allYears.join(", ");
              
              // Check if payments should be deducted for this investment
              const shouldDeductPayments = latestInvestment.deductFromTotal !== false;
              
              return (
                <Card 
  key={investId} 
  className={`transition-all duration-300 ${
    isMatured 
      // Matured: Light Gray Background, subtle border
      ? "bg-gray-100 dark:bg-gray-900/50 border-gray-200" 
      // Active: White Background, Strong Border (primary color), Box Shadow
      : "bg-white dark:bg-card border-2 border-primary/20 shadow-lg hover:shadow-xl"
  }`}
>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <CardTitle className="text-lg font-semibold">
                            {investId}
                          </CardTitle>
                          
                          <div className="flex flex-wrap gap-2">
                            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              isMatured 
                                ? 'bg-red-100 text-red-800 border border-red-200' 
                                : 'bg-green-100 text-green-800 border border-green-200'
                            }`}>
                              {isMatured ? (
                                <>
                                  <XCircle className="w-3 h-3" />
                                  <span>MATURED</span>
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="w-3 h-3" />
                                  <span>ACTIVE</span>
                                </>
                              )}
                            </div>
                            
                            {hasAnyReinvestment && (
                              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                                hasAddToPrincipal 
                                  ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                                  : 'bg-purple-100 text-purple-800 border border-purple-200'
                              }`}>
                                <RotateCcw className="w-3 h-3" />
                                <span>{hasAddToPrincipal ? 'REINVESTED TO PRINCIPAL' : 'REINVESTED'}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Tags className="w-3 h-3" />
                            Financial Years: {yearsList || "N/A"}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            Lock-in Period: {formatLockinYears(latestInvestment?.lockinYears)}
                          </span>
                        </div>
                      </div>

                      {/* --- RIGHT SIDE ACTIONS (Download + Edit) --- */}
                      <div className="flex flex-col items-end gap-2 ml-2">
                          
                          {/* 1. Download Individual Agreement Button */}
                          <PDFDownloadLink
                            document={
                               <IndividualAgreementdetail 
                                  investor={investorInfo} // Includes updated formData
                                  investments={[latestInvestment]} 
                               />
                            }
                            fileName={`Agreement_${investId}.pdf`}
                          >
                            
                            {({ blob, url, loading, error }) => (
                                 <button 
                                  className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 rounded-md transition-colors"
                                  title="Download Agreement"
                                  disabled={loading}
                               >
                                  {loading ? <Clock className="w-4 h-4 animate-spin"/> : <Download className="w-4 h-4" />}
                                  <span>Download Individual Agreement</span>
                               </button>
                            )}
                          </PDFDownloadLink>

                          {/* 2. CARD UPDATE BUTTON: Opens 'individual' modal (All Fields) */}
                        <button 
        onClick={() => handleOpenNomineeModal(latestInvestment)} 
        className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-sm transition-all duration-200"
    >
        <Pencil className="w-3.5 h-3.5" /> Nominee Details
    </button>
</div>

                    </div>
                  </CardHeader>
              
                  <CardContent className="space-y-4">
                    {/* Investment Summary */}
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Investment</p>
                          <p className="font-bold text-lg">
                            {formatCurrency(displayInvestmentAmount)}
                          </p>
                          
                          {/* Show reinvestment breakdown */}
                          {reinvestedToPrincipal > 0 && (
                             <p className="text-xs text-blue-600">
                               (+{formatCurrency(reinvestedToPrincipal)} added to principal)
                             </p>
                          )}
                          
                          {reinvestedNotAdded > 0 && (
                             <p className="text-xs text-purple-600">
                               (+{formatCurrency(reinvestedNotAdded)} reinvested, not added to principal)
                             </p>
                          )}
                          
                          {initialInvestment > 0 && totalReinvestedAmount === 0 && (
                             <p className="text-xs text-gray-600">
                               Initial investment: {formatCurrency(initialInvestment)}
                             </p>
                          )}
                          
                          {totalPaidInvestment > 0 && (
                            <p className="text-xs text-green-600 font-medium">
                              Principal Paid: {formatCurrency(totalPaidInvestment)}
                              {latestInvestment.paidInvestmentDate && (
                                <span className="ml-1 text-gray-500">({formatDate(latestInvestment.paidInvestmentDate)})</span>
                              )}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Total Returns</p>
                          <p className="font-bold text-lg text-green-600">{formatCurrency(totalReturns)}</p>
                          <p className="text-xs text-muted-foreground">ROI: {totalROI}%</p>
                          {totalPaidReturns > 0 && (
                            <p className="text-xs text-green-600 font-medium">
                              Returns Paid: {formatCurrency(displayTotalPaidReturns)}
                              {latestInvestment.paidReturnsDate && (
                                <span className="ml-1 text-gray-500">({formatDate(latestInvestment.paidReturnsDate)})</span>
                              )}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Current Value</p>
                          <p className="font-bold text-lg">
                            {formatCurrency(displayInvestmentAmount + totalReturns)}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Share Ratio</p>
                          <p className="font-bold text-lg">{latestInvestment.shareRatio}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Payment Status Section */}
                    {(totalPaidInvestment > 0 || totalPaidReturns > 0) && (
                      <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded">
                        <div className="flex items-center gap-2 mb-2">
                          <CreditCard className="w-4 h-4 text-green-600" />
                          <h4 className="text-sm font-medium text-green-700 dark:text-green-300">Payment Status</h4>
                          
                          {/* Show deduction status */}
                          {shouldDeductPayments ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 ml-auto">
                              <Minus className="w-3 h-3" /> Minus from Total
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 ml-auto">
                              <FileText className="w-3 h-3" /> Record Only
                            </span>
                          )}
                        </div>
                        {/* --- ADD THIS BLOCK HERE --- */}
{(latestInvestment?.paidAccountNumber || latestInvestment?.paidTransactionId) && (
  <div className="mb-3 p-2 bg-white/50 dark:bg-black/20 rounded-md border border-green-100 dark:border-green-900/30 space-y-1.5">
    {latestInvestment?.paidAccountNumber && (
      <div className="flex justify-between items-center text-xs">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <CreditCard className="w-3 h-3" /> Paid To A/C:
        </span>
        <span className="font-mono font-bold text-green-900 dark:text-green-200">
          {latestInvestment.paidAccountNumber}
        </span>
      </div>
    )}
    {latestInvestment?.paidTransactionId && (
      <div className="flex justify-between items-center text-xs">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <ReceiptIndianRupee className="w-3 h-3" /> Transaction ID:
        </span>
        <span className="font-mono font-bold text-green-900 dark:text-green-200">
          {latestInvestment.paidTransactionId}
        </span>
      </div>
    )}
  </div>
)}
{/* --- END OF NEW BLOCK --- */}
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="space-y-2">
                            <div>
                              <p className="text-muted-foreground mb-1">Investment Amount</p>
                              <div className="space-y-1">
                                <div className="flex justify-between items-center">
                                  <span className="text-xs">Principal:</span>
                                  <span className="font-medium">
                                    {formatCurrency(totalInvestmentForCalculation)}
                                  </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-green-600">Paid:</span>
                                    <span className="font-medium text-green-600">
                                      {formatCurrency(totalPaidInvestment)} 
                                    </span>
                                </div>
                                <div className="flex justify-between items-center border-t pt-1">
                                  <span className="text-xs font-medium">Due:</span>
                                  <span className="font-medium">{formatCurrency(netInvestment)}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div>
                              <p className="text-muted-foreground mb-1">Returns Amount</p>
                              <div className="space-y-1">
                                <div className="flex justify-between items-center">
                                  <span className="text-xs">Earned:</span>
                                  <span className="font-medium">{formatCurrency(totalReturns)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-green-600">Paid:</span>
                                    <span className="font-medium text-green-600">
                                      {formatCurrency(displayTotalPaidReturns)} 
                                    </span>
                                </div>
                                <div className="flex justify-between items-center border-t pt-1">
                                  <span className="text-xs font-medium">Due:</span>
                                  <span className="font-medium">{formatCurrency(displayNetReturns)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-sm text-muted-foreground mb-2">Summary</p>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Total Investment:</span>
                              <span className="font-medium">
                                {formatCurrency(displayInvestmentAmount)}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Total Portfolio:</span>
                              <span className="font-medium">
                                {formatCurrency(displayInvestmentAmount + totalReturns)}
                              </span>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-green-600">Total Paid:</span>
                              <div className="text-right">
                                <span className="font-medium text-green-600">
                                  {formatCurrency(totalCashGiven)}
                                </span>
                                {(latestInvestment.paidInvestmentDate || latestInvestment.paidReturnsDate) && (
                                  <div className="text-[10px] text-gray-500 mt-1">
                                    {latestInvestment.paidInvestmentDate && (
                                      <div>Principal: {formatDate(latestInvestment.paidInvestmentDate)}</div>
                                    )}
                                    {latestInvestment.paidReturnsDate && (
                                      <div>Returns: {formatDate(latestInvestment.paidReturnsDate)}</div>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex justify-between items-center border-t pt-2 mt-1">
                              <span className="text-sm font-medium">Balance Due:</span>
                              <span className={`font-medium ${netTotal > 0 ? 'text-amber-600' : 'text-green-600'}`}>
                                {formatCurrency(netTotal)}
                              </span>
                            </div>
                            {netTotal === 0 && (
                              <p className="text-xs text-green-600 font-medium text-center mt-1">✅ Fully settled</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Year-by-Year Breakdown */}
                    <div className="space-y-3">
                      {allYears.map((year, index) => {
                        const existingInvestment = sortedInvestments.find(
                          inv => getYear(inv.yearSummaryId) === year
                        );
                        
                        if (!existingInvestment) return null;
                        
                        const yearReinvested = getIsReinvested(existingInvestment);
                        const addToPrincipal = getAddToPrincipal(existingInvestment);
                        const isCurrentFYYear = isCurrentFinancialYear(year);
                        const showScheduledMessage = shouldShowScheduledMessage(existingInvestment);
                        const futureYear = isFutureYear(year);
                        const yearPaid = getIsPaid(existingInvestment);
                        const yearDeductFromTotal = checkBoolean(existingInvestment.deductFromTotal);
                        
                        return (
                          <div key={`${investId}-${year}-${index}`} 
                               className={`p-3 border rounded-lg ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'} ${
                                 yearReinvested ? 'border-blue-200 dark:border-blue-800' : ''
                               } ${isCurrentFYYear ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10' : ''}
                               ${futureYear ? 'border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/50' : ''}
                               ${yearPaid ? 'border-green-300 dark:border-green-700 bg-green-50/50 dark:bg-green-900/20' : ''}`}>
                            <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2">
                                <h5 className="font-medium text-sm">FY: {year || "N/A"}</h5>
                                {isCurrentFYYear && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    <Clock className="w-2.5 h-2.5" />
                                    <span>Current</span>
                                  </span>
                                )}
                                {futureYear && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                    <Calendar className="w-2.5 h-2.5" />
                                    <span>Future</span>
                                  </span>
                                )}
                                {yearReinvested && (
                                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                                    addToPrincipal ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                                  }`}>
                                    <RotateCcw className="w-2.5 h-2.5" />
                                    <span>{addToPrincipal ? 'Added to Principal' : 'Reinvested'}</span>
                                  </span>
                                )}
                                {yearPaid && (
                                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                                    yearDeductFromTotal ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                  }`}>
                                    <CheckCircle className="w-2.5 h-2.5" />
                                    <span>{yearDeductFromTotal ? 'Paid (Minus)' : 'Paid (Record)'}</span>
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(existingInvestment.updatedAt || existingInvestment.createdAt)}
                              </span>
                            </div>
                            
                            <div className="space-y-1 text-sm">
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <span className="text-muted-foreground">Current Returns:</span>
                                  <div className="mt-1">
                                    {showScheduledMessage ? (
                                      <div className="flex items-center gap-1 text-amber-600">
                                        <CalendarClock className="w-3 h-3" />
                                        <span className="text-xs font-medium">
                                          Returns will be scheduled
                                        </span>
                                      </div>
                                    ) : (
                                      <span className="font-medium">{formatCurrency(existingInvestment.currentYearReturns || 0)}</span>
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Previous Due:</span>
                                  <div className="mt-1">
                                    {showScheduledMessage && existingInvestment.previousYearDueProfit === 0 ? (
                                      <div className="flex items-center gap-1 text-amber-600">
                                        <CalendarClock className="w-3 h-3" />
                                        <span className="text-xs font-medium">
                                          Will be calculated
                                        </span>
                                      </div>
                                    ) : (
                                      <span className="font-medium">{formatCurrency(existingInvestment?.previousYearDueProfit || 0)}</span>
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Consolidated:</span>
                                  <div className="mt-1">
                                    {showScheduledMessage ? (
                                      <div className="flex items-center gap-1 text-amber-600">
                                        <CalendarClock className="w-3 h-3" />
                                        <span className="text-xs font-medium">
                                          Pending calculation
                                        </span>
                                      </div>
                                    ) : (
                                      <span className="font-medium">{formatCurrency(existingInvestment?.consolidatedProfit || 0)}</span>
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">ROI:</span>
                                  <div className="mt-1">
                                    {showScheduledMessage ? (
                                      <div className="flex items-center gap-1 text-amber-600">
                                        <CalendarClock className="w-3 h-3" />
                                        <span className="text-xs font-medium">
                                          Will be updated
                                        </span>
                                      </div>
                                    ) : (
                                      <span className="font-medium">{existingInvestment?.returnsOnInvestment || 0}%</span>
                                    )}
                                  </div>
                                </div>
                              </div>
                              
                              {yearPaid && existingInvestment && (
                                <div className="mt-2 pt-2 border-t border-green-100">
                                  <div className="flex items-center gap-2 mb-1">
                                    <CreditCard className="w-3 h-3 text-green-600" />
                                    <p className="text-xs text-green-700 dark:text-green-300 font-medium">
                                      Payment for this year {!yearDeductFromTotal && "(Record Only)"}
                                    </p>
                                  </div>
                                  <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div>
                                      <span className="text-muted-foreground">Investment Paid:</span>
                                      <p className="text-green-600">{formatCurrency(existingInvestment.paidInvestmentAmount || 0)}</p>
                                    </div>
                                    <div>
                                      <span className="text-muted-foreground">Returns Paid:</span>
                                      <p className="text-green-600">{formatCurrency(existingInvestment.paidReturnsAmount || 0)}</p>
                                    </div>
                                  </div>
                                  {!yearDeductFromTotal && (
                                    <p className="text-xs text-gray-500 mt-1">
                                      (Not subtracted from totals)
                                    </p>
                                  )}
                                </div>
                              )}
                              
                              {yearReinvested && (
                                <div className="mt-2 pt-2 border-t border-blue-100">
                                  <div className="flex items-center gap-2 mb-1">
                                    <RotateCcw className="w-3 h-3 text-blue-600" />
                                    <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">Reinvestment for this year</p>
                                  </div>
                                  {existingInvestment.reinvestedAmount > 0 && (
                                    <p className="text-xs text-blue-600 dark:text-blue-400">
                                      Amount: {formatCurrency(existingInvestment.reinvestedAmount)}
                                    </p>
                                  )}
                                  {existingInvestment.reinvestedDescription && (
                                    <p className="text-xs text-blue-600 dark:text-blue-400">
                                      {existingInvestment.reinvestedDescription}
                                    </p>
                                  )}
                                  {addToPrincipal ? (
                                    <p className="text-xs text-dark blue-600 dark:text-blue-400">
                                      ✓ Added to principal calculation
                                    </p>
                                  ) : (
                                    <p className="text-xs text-purple-600 dark:text-purple-400">
                                      ✗ Not added to principal calculation
                                    </p>
                                  )}
                                </div>
                              )}
                              
                              {existingInvestment?.paymentStatus && (
                                <div className="mt-2 pt-2 border-t">
                                  <p className="text-xs text-muted-foreground">Payment Status:</p>
                                  <p className={`text-sm font-medium ${
                                    yearReinvested ? 'text-blue-600' : yearPaid ? 'text-green-600' : ''
                                  }`}>
                                    {existingInvestment.paymentStatus}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                   {/* Investment Details */}
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 space-y-3">
                      
                      {/* --- Dates & Terms Block --- */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                          <Calendar className="w-4 h-4 opacity-70" />
                          <span className="text-xs font-medium">Investment Date</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {formatDate(latestInvestment?.date)}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                          <Tags className="w-4 h-4 opacity-70" />
                          <span className="text-xs font-medium">Agreement Date</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {formatDate(latestInvestment?.agreementDate)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                          <CalendarClock className="w-4 h-4 opacity-70" />
                          <span className="text-xs font-medium">Lock-in Period</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {formatLockinYears(latestInvestment?.lockinYears)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                          <Clock className="w-4 h-4 opacity-70" />
                          <span className="text-xs font-medium">Maturity Date</span>
                        </div>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">
                          {formatDate(latestInvestment?.maturityDate)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                          <ReceiptIndianRupee className="w-4 h-4 opacity-70" />
                          <span className="text-xs font-medium">Share Ratio</span>
                        </div>
                        <span className="text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded-md">
                          {latestInvestment.shareRatio}%
                        </span>
                      </div>

                      {/* --- Countdown Timer --- */}
                      {!isMatured && latestInvestment?.maturityDate && (
                        <div className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-900/20 px-3 py-2 rounded-lg border border-emerald-100 dark:border-emerald-800">
                          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                            <Clock className="w-4 h-4 animate-pulse" />
                            <span className="text-xs font-bold uppercase tracking-wider">Time to Maturity</span>
                          </div>
                          <span className="text-sm font-black text-emerald-800 dark:text-emerald-300">
                            {daysRemaining} days left
                          </span>
                        </div>
                      )}

                      {/* --- ACCOUNT NUMBER & TRANSACTION ID (Highlighted Banking Block) --- */}
                      {((latestInvestment?.accountNumber || sortedInvestments[0]?.accountNumber) || 
                        (latestInvestment?.transactionId || sortedInvestments[0]?.transactionId)) && (
                        <div className="bg-indigo-50/50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-800/50 rounded-xl p-3 space-y-2 mt-2">
                          
                          {(latestInvestment?.accountNumber || sortedInvestments[0]?.accountNumber) && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-indigo-600/80 dark:text-indigo-400">
                                <CreditCard className="w-4 h-4" />
                                <span className="text-xs font-semibold">Account Number</span>
                              </div>
                              <span className="font-mono text-sm font-bold text-indigo-900 dark:text-indigo-200 tracking-wide">
                                {latestInvestment?.accountNumber || sortedInvestments[0]?.accountNumber}
                              </span>
                            </div>
                          )}

                          {(latestInvestment?.transactionId || sortedInvestments[0]?.transactionId) && (
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-indigo-600/80 dark:text-indigo-400">
                                <FileText className="w-4 h-4" />
                                <span className="text-xs font-semibold">Transaction ID</span>
                              </div>
                              <span className="font-mono text-sm font-bold text-indigo-900 dark:text-indigo-200 tracking-wide">
                                {latestInvestment?.transactionId || sortedInvestments[0]?.transactionId}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* --- Action Required Block --- */}
                      <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-xl border border-amber-100 dark:border-amber-800/50 mt-2">
                        <div className="flex items-start gap-2.5">
                          <Tags className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5" />
                          <div className="flex-1">
                            <span className="block text-[10px] font-bold text-amber-800/70 dark:text-amber-500/70 uppercase tracking-wider mb-0.5">
                              Action Required
                            </span>
                            <span className="block text-sm font-semibold text-amber-900 dark:text-amber-200 leading-tight">
                              {latestInvestment.action || "No action specified"}
                            </span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </>
        )}
      </div>

      {/* Per Investment Chart - Only show if there are multiple years */}
      {view === "card" && Object.keys(investmentGroups).length > 0 && (
        <div className="space-y-10 mt-8">
          {Object.keys(investmentGroups).map((investId) => {
            const validInvestments = investmentGroups[investId].filter(
              x => getYear(x.yearSummaryId) !== null
            );
            
            if (validInvestments.length < 2) return null;
            
            // Calculate initial investment
            let initialInvestment = 0;
            validInvestments.forEach(inv => {
              const isReinvested = checkBoolean(inv.reinvested);
              const invAmount = Number(inv.amount) || 0;
              if (!isReinvested && invAmount > initialInvestment) {
                initialInvestment = invAmount;
              }
            });

            const chartData = validInvestments.map((x) => ({
              year: getYear(x.yearSummaryId),
              investment: initialInvestment || 0,
              consolidatedProfit: x.consolidatedProfit || 0,
              reinvestedAmount: x.reinvestedAmount || 0,
            })).sort((a, b) => a.year.localeCompare(b.year));

            const latestInvestment = validInvestments[validInvestments.length - 1];
            if (!latestInvestment) return null;
            
            const isMatured = checkIfMatured(latestInvestment.maturityDate);
            const hasAnyReinvestment = validInvestments.some(inv => getIsReinvested(inv));

            return (
              <Card key={investId} className="p-6">
                <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-semibold">Performance - {investId}</h3>
                    {hasAnyReinvestment && (
                      <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                        <RotateCcw className="w-3 h-3" />
                        <span>REINVESTED</span>
                      </div>
                    )}
                  </div>
                  <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                    isMatured 
                      ? 'bg-red-100 text-red-800 border border-red-200' 
                      : 'bg-green-100 text-green-800 border border-green-200'
                  }`}>
                    {isMatured ? (
                      <>
                        <XCircle className="w-4 h-4" />
                        <span>MATURED</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>ACTIVE</span>
                      </>
                    )}
                  </div>
                </div>
                <BarChartOverview
                  title=""
                  data={chartData}
                  xAxisKey="year"
                  barKeys={[
                    { key: "investment", color: "#16a34a", name: "Investment" },
                    { key: "consolidatedProfit", color: "#a39316ff", name: "Returns" }
                  ]}
                  extraTooltipFields={[
                    { key: "reinvestedAmount", name: "Reinvested", formatter: formatCurrency }
                  ]}
                />
                {hasAnyReinvestment && (
                  <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
                    <div className="flex items-center gap-2">
                      <RotateCcw className="w-4 h-4 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Reinvestment Status</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">
                          {latestInvestment.reinvestedAmount > 0 
                            ? `Reinvested amount: ${formatCurrency(latestInvestment.reinvestedAmount)}` 
                            : `Principal amount continues to earn returns`}
                        </p>
                        {latestInvestment.reinvestedDescription && (
                          <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                            {latestInvestment.reinvestedDescription}
                          </p>
                        )}
                        {getAddToPrincipal(latestInvestment) ? (
                          <p className="text-xs text-blue-600 dark:text-blue-400">
                            ✓ Added to principal calculation
                          </p>
                        ) : (
                          <p className="text-xs text-purple-600 dark:text-purple-400">
                            ✗ Not added to principal calculation
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default InvestorDetail;