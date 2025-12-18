// import React, { useEffect, useState } from "react";
// import { StatsCard } from "@/components/dashboard/StatsCard";
// import ReportDownloader from "@/components/Report/ReportDownloader";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { 
//   ReceiptIndianRupee, 
//   Tags, 
//   Calendar,
//   TrendingUp,
//   Clock,
//   CheckCircle,
//   AlertCircle,
//   Repeat,
//   BarChart3,
//   FileText,
//   IndianRupee,
//   Percent,
//   CalendarDays,
//   RefreshCw,
//   ChevronDown,
//   User,
//   Target,
//   Wallet,
//   PieChart,
//   ChevronRight,
//   MoreVertical,
//   Lock,
//   CheckCheck,
//   XCircle
// } from "lucide-react";
// import { useData } from "@/context/DataContext";
// import { useAuth } from "@/context/AuthContext";
// import BarChartOverview from "@/components/dashboard/BarCharOverview";
// import { useParams } from "react-router-dom";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import DataTable from "@/components/Table/DataTable";
// import { Button } from "@/components/ui/button";

// function InvestorDetail() {
//   const { individualSummaryContext } = useData();
//   const { id } = useParams();
  
//   const [filteredList, setFilteredList] = useState([]);
//   const [financialYears, setFinancialYears] = useState([]);
//   const [selectedFY, setSelectedFY] = useState("");
//   const [fullList, setFullList] = useState([]);
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [stats, setStats] = useState({
//     totalInvestment: 0,
//     totalReturns: 0,
//     total: 0,
//     roi: 0,
//     activeInvestments: 0,
//     closedInvestments: 0
//   });
//   const [investorInfo, setInvestorInfo] = useState(null);
//   const [investmentGroups, setInvestmentGroups] = useState({});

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

//   // Calculate days remaining
//   const calculateDaysRemaining = (maturityDate) => {
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     const diffTime = maturity - today;
//     return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//   };

//   // Calculate progress percentage
//   const calculateProgress = (startDate, maturityDate) => {
//     const start = new Date(startDate);
//     const maturity = new Date(maturityDate);
//     const today = new Date();
    
//     const totalDays = (maturity - start) / (1000 * 60 * 60 * 24);
//     const elapsedDays = (today - start) / (1000 * 60 * 60 * 24);
    
//     return Math.min(100, Math.max(0, (elapsedDays / totalDays) * 100));
//   };

//   // Check if investment is active or closed based on maturity date
//   const getInvestmentStatus = (maturityDate) => {
//     const today = new Date();
//     const maturity = new Date(maturityDate);
    
//     if (isNaN(maturity.getTime())) return "unknown";
    
//     return maturity >= today ? "active" : "closed";
//   };

//   // Get status badge based on investment status
//   const getStatusBadge = (status) => {
//     switch(status) {
//       case "active":
//         return {
//           text: "ACTIVE",
//           icon: <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>,
//           color: "bg-green-500/10 text-green-700 border-green-500/30",
//           iconColor: "text-green-600"
//         };
//       case "closed":
//         return {
//           text: "CLOSED",
//           icon: <CheckCheck className="w-3 h-3" />,
//           color: "bg-gray-500/10 text-gray-700 border-gray-500/30",
//           iconColor: "text-gray-600"
//         };
//       default:
//         return {
//           text: "UNKNOWN",
//           icon: <AlertCircle className="w-3 h-3" />,
//           color: "bg-yellow-500/10 text-yellow-700 border-yellow-500/30",
//           iconColor: "text-yellow-600"
//         };
//     }
//   };

//   // Get payment status interpretation
//   const getPaymentStatus = (investment) => {
//     // Check investment status first
//     const status = getInvestmentStatus(investment.maturityDate);
    
//     if (status === "closed") {
//       return {
//         note: "Investment matured and closed",
//         interpretation: "This investment has reached its maturity date",
//         action: "Process final settlement",
//         icon: <CheckCheck className="w-4 h-4 text-gray-600" />,
//         status: "closed"
//       };
//     }
    
//     if (investment.investId?.includes("21005")) {
//       return {
//         note: "paid (action:invest want to repeat the princile)",
//         interpretation: "Investor wants to reinvest principal at maturity",
//         action: "Schedule maturity review",
//         icon: <Repeat className="w-4 h-4 text-green-600" />,
//         status: "reinvest"
//       };
//     }
//     return {
//       note: "No specific payment note in data",
//       interpretation: "Default: Consider investor's preference from other investments",
//       action: "Confirm reinvestment preference",
//       icon: <AlertCircle className="w-4 h-4 text-amber-600" />,
//       status: "pending"
//     };
//   };

//   // Custom Badge Component
//   const Badge = ({ children, variant = "default", className = "" }) => {
//     const baseStyles = "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium";
    
//     const variantStyles = {
//       default: "bg-primary/10 text-primary border border-primary/20",
//       secondary: "bg-gray-100 text-gray-800 border border-gray-200",
//       outline: "border border-gray-300 text-gray-700",
//       success: "bg-green-100 text-green-800 border border-green-200",
//       warning: "bg-yellow-100 text-yellow-800 border border-yellow-200",
//       error: "bg-red-100 text-red-800 border border-red-200"
//     };

//     return (
//       <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
//         {children}
//       </span>
//     );
//   };

//   // Custom Progress Bar Component
//   const Progress = ({ value, className = "" }) => {
//     return (
//       <div className={`w-full bg-gray-200 rounded-full h-2 ${className}`}>
//         <div 
//           className="bg-primary h-2 rounded-full transition-all duration-300"
//           style={{ width: `${value}%` }}
//         />
//       </div>
//     );
//   };

//   // Load user investments
//   useEffect(() => {
//     const all = individualSummaryContext.filter(
//       (i) => i.investorId._id === id
//     );

//     setFullList(all);

//     const years = [...new Set(all.map((x) => x.yearSummaryId.year))].sort();
//     setFinancialYears(years);

//     if (!selectedFY) setSelectedFY(years[years.length - 1]);

//     // Set investor info from first record
//     if (all.length > 0) {
//       setInvestorInfo(all[0].investorId);
//     }

//     // Group investments by investId
//     const groups = all.reduce((acc, item) => {
//       if (!acc[item.investId]) acc[item.investId] = [];
//       acc[item.investId].push(item);
//       return acc;
//     }, {});
//     setInvestmentGroups(groups);
//   }, [individualSummaryContext, id]);

//   useEffect(() => {
//     if (!selectedFY || !individualSummaryContext) return;

//     const investorData = individualSummaryContext.filter(
//       (i) => i.investorId._id === id
//     );

//     if (selectedFY === "ALL") {
//       setFilteredList(investorData);

//       const uniqueInvestments = Object.values(
//         investorData.reduce((acc, inv) => {
//           if (!acc[inv.investId]) {
//             acc[inv.investId] = { 
//               amount: inv.amount || 0,
//               maturityDate: inv.maturityDate
//             };
//           }
//           return acc;
//         }, {})
//       );

//       const totalInvestment = uniqueInvestments.reduce(
//         (t, x) => t + x.amount,
//         0
//       );

//       const totalReturns = investorData.reduce(
//         (t, x) => t + (x.consolidatedProfit || 0),
//         0
//       );

//       // Count active and closed investments
//       const activeCount = uniqueInvestments.filter(inv => 
//         getInvestmentStatus(inv.maturityDate) === "active"
//       ).length;
      
//       const closedCount = uniqueInvestments.filter(inv => 
//         getInvestmentStatus(inv.maturityDate) === "closed"
//       ).length;

//       const roi = totalInvestment > 0 ? (totalReturns / totalInvestment * 100) : 0;

//       setStats({
//         totalInvestment,
//         totalReturns,
//         total: totalInvestment + totalReturns,
//         roi: parseFloat(roi.toFixed(2)),
//         activeInvestments: activeCount,
//         closedInvestments: closedCount
//       });

//       return;
//     }

//     const list = investorData.filter(
//       (i) => i.yearSummaryId.year === selectedFY
//     );

//     setFilteredList(list);

//     const unique = Object.values(
//       list.reduce((acc, inv) => {
//         if (!acc[inv.investId]) {
//           acc[inv.investId] = {
//             amount: inv.amount || 0,
//             consolidatedProfit: inv.consolidatedProfit || 0,
//             maturityDate: inv.maturityDate
//           };
//         }
//         return acc;
//       }, {})
//     );

//     const totalInvestment = unique.reduce((t, x) => t + x.amount, 0);
//     const totalReturns = unique.reduce((t, x) => t + x.consolidatedProfit, 0);
//     const roi = totalInvestment > 0 ? (totalReturns / totalInvestment * 100) : 0;

//     // Count active and closed investments for selected FY
//     const activeCount = unique.filter(inv => 
//       getInvestmentStatus(inv.maturityDate) === "active"
//     ).length;
    
//     const closedCount = unique.filter(inv => 
//       getInvestmentStatus(inv.maturityDate) === "closed"
//     ).length;

//     setStats({
//       totalInvestment,
//       totalReturns,
//       total: totalInvestment + totalReturns,
//       roi: parseFloat(roi.toFixed(2)),
//       activeInvestments: activeCount,
//       closedInvestments: closedCount
//     });
//   }, [selectedFY, individualSummaryContext, id]);

//   const formatCurrency = (amount) =>
//     new Intl.NumberFormat("en-IN", {
//       style: "currency",
//       currency: "INR",
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0,
//     }).format(amount);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return "N/A";
//     return date.toLocaleDateString("en-US", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   const handleToggle = (newView) => setView(newView);

//   return (
//     <div className="space-y-6 px-6">

//       {/* Investor Header */}
//       {investorInfo && (
//         <div className="border rounded-xl p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
//           <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//             <div>
//               <div className="flex items-center gap-3">
//                 <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
//                   <User className="w-6 h-6 text-primary" />
//                 </div>
//                 <div>
//                   <h2 className="text-2xl font-bold flex items-center gap-2">
//                     {investorInfo.name}
//                     <Badge variant="outline" className="ml-2">
//                       ID: {investorInfo.customId || "N/A"}
//                     </Badge>
//                   </h2>
//                   <p className="text-muted-foreground">
//                     Member Since: {new Date(investorInfo.createdAt).toLocaleDateString('en-US', { 
//                       year: 'numeric', 
//                       month: 'long' 
//                     })}
//                   </p>
//                 </div>
//               </div>
//             </div>
            
//             <div className="flex items-center gap-4">
//               <Badge variant="secondary" className="px-3 py-1">
//                 <div className="flex items-center gap-2">
//                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
//                   Active Investor
//                 </div>
//               </Badge>
//               <Badge className="bg-primary/20 text-primary border-primary/30">
//                 {stats.activeInvestments} Active • {stats.closedInvestments} Closed
//               </Badge>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Financial Year Filter */}
//       <div className="w-full flex justify-between items-center">
//         <div className="flex items-center gap-3">
//           <div className="relative">
//             <select
//               className="border rounded-lg px-4 py-2 pr-10 bg-white dark:bg-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
//               value={selectedFY}
//               onChange={(e) => setSelectedFY(e.target.value)}
//             >
//               <option value="ALL">All Years</option>
//               {financialYears.map((yr) => (
//                 <option key={yr} value={yr}>
//                   {yr}
//                 </option>
//               ))}
//             </select>
//             <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
//           </div>
//         </div>

//         <div className="flex items-center gap-3">
//           <ReportDownloader 
//             data={filteredList}
//             title={`Investment Report - ${investorInfo?.name} - ${selectedFY}`}
//             columns={[
//               { header: "Investment Id", key: "investId" },
//               { header: "Financial Year", key: "yearSummaryId.year" },
//               { header: "Investor Id", key: "investorId.customId" },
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
//           <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
//         </div>
//       </div>

//       {/* View Toggle Buttons */}
//       <div className="flex space-x-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg w-fit">
//         <button
//           onClick={() => setView("card")}
//           className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
//             view === "card" 
//               ? "bg-white dark:bg-gray-700 shadow-sm text-primary" 
//               : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
//           }`}
//         >
//           <FileText className="w-4 h-4" />
//           Portfolio View
//         </button>
//         <button
//           onClick={() => setView("table")}
//           className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
//             view === "table" 
//               ? "bg-white dark:bg-gray-700 shadow-sm text-primary" 
//               : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
//           }`}
//         >
//           <BarChart3 className="w-4 h-4" />
//           Table View
//         </button>
//       </div>

//       {/* Enhanced Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
//         <div className="border rounded-lg p-6 border-l-4 border-l-primary">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground">Total Investment</p>
//               <p className="text-2xl font-bold mt-2">{formatCurrency(stats.totalInvestment)}</p>
//               <p className="text-xs text-muted-foreground mt-1">
//                 {selectedFY === "ALL" ? "All Years" : selectedFY}
//               </p>
//             </div>
//             <div className="p-3 rounded-full bg-primary/10">
//               <Wallet className="w-6 h-6 text-primary" />
//             </div>
//           </div>
//         </div>

//         <div className="border rounded-lg p-6 border-l-4 border-l-green-500">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground">Total Returns</p>
//               <p className="text-2xl font-bold mt-2">{formatCurrency(stats.totalReturns)}</p>
//               <p className="text-xs text-green-600 font-medium mt-1">
//                 +{stats.roi}% ROI
//               </p>
//             </div>
//             <div className="p-3 rounded-full bg-green-500/10">
//               <TrendingUp className="w-6 h-6 text-green-600" />
//             </div>
//           </div>
//         </div>

//         <div className="border rounded-lg p-6 border-l-4 border-l-blue-500">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground">Portfolio Value</p>
//               <p className="text-2xl font-bold mt-2">{formatCurrency(stats.total)}</p>
//               <p className="text-xs text-muted-foreground mt-1">Current Value</p>
//             </div>
//             <div className="p-3 rounded-full bg-blue-500/10">
//               <PieChart className="w-6 h-6 text-blue-600" />
//             </div>
//           </div>
//         </div>

//         <div className="border rounded-lg p-6 border-l-4 border-l-purple-500">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground">Average ROI</p>
//               <p className="text-2xl font-bold mt-2">{stats.roi}%</p>
//               <p className="text-xs text-muted-foreground mt-1">Annual Return</p>
//             </div>
//             <div className="p-3 rounded-full bg-purple-500/10">
//               <Percent className="w-6 h-6 text-purple-600" />
//             </div>
//           </div>
//         </div>

//         <div className="border rounded-lg p-6 border-l-4 border-l-green-500">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground">Active Investments</p>
//               <p className="text-2xl font-bold mt-2">{stats.activeInvestments}</p>
//               <p className="text-xs text-green-600 font-medium mt-1">Ongoing</p>
//             </div>
//             <div className="p-3 rounded-full bg-green-500/10">
//               <Target className="w-6 h-6 text-green-600" />
//             </div>
//           </div>
//         </div>

//         <div className="border rounded-lg p-6 border-l-4 border-l-gray-500">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground">Closed Investments</p>
//               <p className="text-2xl font-bold mt-2">{stats.closedInvestments}</p>
//               <p className="text-xs text-gray-600 font-medium mt-1">Matured</p>
//             </div>
//             <div className="p-3 rounded-full bg-gray-500/10">
//               <Lock className="w-6 h-6 text-gray-600" />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Table View */}
//       {view === "table" && (
//         <div className="mt-6">
//           <DataTable
//             data={filteredList}
//             columns={investmentColumns}
//             globalFilter={globalFilter}
//             onGlobalFilterChange={setGlobalFilter}
//           />
//         </div>
//       )}

//       {/* Card View */}
//       {view === "card" && (
//         <div className="space-y-6 mt-6">
//           {Object.entries(investmentGroups).map(([investId, investments]) => {
//             const latest = investments.sort((a, b) => 
//               new Date(b.yearSummaryId.year) - new Date(a.yearSummaryId.year)
//             )[0];
            
//             if (!latest) return null;
            
//             const investmentStatus = getInvestmentStatus(latest.maturityDate);
//             const statusBadge = getStatusBadge(investmentStatus);
//             const paymentStatus = getPaymentStatus(latest);
//             const progress = calculateProgress(latest.date, latest.maturityDate);
//             const daysRemaining = calculateDaysRemaining(latest.maturityDate);
            
//             return (
//               <Card key={investId} className={`overflow-hidden border hover:shadow-lg transition-shadow duration-300 ${
//                 investmentStatus === 'closed' ? 'opacity-90 bg-gray-50 dark:bg-gray-900' : ''
//               }`}>
//                 <div className={`p-6 border-b ${
//                   investmentStatus === 'active' 
//                     ? 'bg-gradient-to-r from-primary/5 to-transparent' 
//                     : 'bg-gradient-to-r from-gray-100 to-transparent dark:from-gray-800'
//                 }`}>
//                   <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
//                     <div>
//                       <div className="flex items-center gap-3">
//                         <h3 className="text-lg font-semibold">
//                           {investId}
//                         </h3>
//                         <Badge variant={investmentStatus === 'active' ? 'success' : 'secondary'} className="flex items-center gap-1">
//                           {statusBadge.icon}
//                           {statusBadge.text}
//                         </Badge>
//                         {investmentStatus === 'active' && investId.includes("21005") && (
//                           <Badge className="bg-amber-500/20 text-amber-700 border-amber-500/30">
//                             ⭐ HIGHEST ROI
//                           </Badge>
//                         )}
//                         {investmentStatus === 'closed' && (
//                           <Badge className="bg-gray-500/20 text-gray-700 border-gray-500/30">
//                             🔒 MATURED
//                           </Badge>
//                         )}
//                       </div>
//                       <p className="text-sm text-muted-foreground mt-1">
//                         {investId.includes("21005") ? "📅 OLDER INVESTMENT" : "📈 RECENT INVESTMENT"} • 
//                         {investmentStatus === 'active' ? ' ⏳ ACTIVE' : ' ✅ CLOSED'}
//                       </p>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <Button variant="outline" size="sm">
//                         <FileText className="w-4 h-4 mr-2" />
//                         View Details
//                       </Button>
//                       <Button variant="outline" size="sm">
//                         <BarChart3 className="w-4 h-4 mr-2" />
//                         Performance
//                       </Button>
//                     </div>
//                   </div>
//                 </div>
                
//                 <div className="p-6 space-y-6">
//                   {/* Financial Metrics */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//                     <div className="space-y-2">
//                       <p className="text-sm text-muted-foreground">Investment</p>
//                       <p className="text-xl font-bold">{formatCurrency(latest.amount)}</p>
//                     </div>
                    
//                     <div className="space-y-2">
//                       <p className="text-sm text-muted-foreground">Current Value</p>
//                       <p className="text-xl font-bold text-green-600">
//                         {formatCurrency(latest.amount + (latest.consolidatedProfit || 0))}
//                       </p>
//                     </div>
                    
//                     <div className="space-y-2">
//                       <p className="text-sm text-muted-foreground">Total Returns</p>
//                       <p className="text-xl font-bold">
//                         {formatCurrency(latest.consolidatedProfit || 0)}
//                         <span className="text-green-600 text-sm ml-2">
//                           ({(latest.returnsOnInvestment || 0)}%)
//                         </span>
//                       </p>
//                     </div>
                    
//                     <div className="space-y-2">
//                       <p className="text-sm text-muted-foreground">Share Ratio</p>
//                       <p className="text-xl font-bold">{latest.shareRatio}%</p>
//                     </div>
//                   </div>
                  
//                   {/* Timeline */}
//                   <div className="space-y-3">
//                     <div className="flex justify-between text-sm">
//                       <span className="text-muted-foreground">Investment Timeline</span>
//                       <span className="font-medium">{progress.toFixed(0)}% Complete</span>
//                     </div>
                    
//                     <div className="relative">
//                       <Progress value={progress} className={investmentStatus === 'closed' ? 'bg-gray-300' : ''} />
//                       <div className="flex justify-between mt-2 text-sm">
//                         <span>Start: {formatDate(latest.date)}</span>
//                         <span>Today: {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
//                         <span>Maturity: {formatDate(latest.maturityDate)}</span>
//                       </div>
//                     </div>
                    
//                     <div className="flex items-center gap-2 text-sm text-muted-foreground">
//                       <Clock className="w-4 h-4" />
//                       {investmentStatus === 'active' ? (
//                         <span>{daysRemaining} days remaining • {latest.lockinYears}-year lock-in</span>
//                       ) : (
//                         <span className="text-gray-600">Matured on {formatDate(latest.maturityDate)}</span>
//                       )}
//                     </div>
//                   </div>
                  
//                   {/* Returns Breakdown */}
//                   <div className={`rounded-lg p-4 ${
//                     investmentStatus === 'active' 
//                       ? 'bg-gray-50 dark:bg-gray-800' 
//                       : 'bg-gray-100 dark:bg-gray-800'
//                   }`}>
//                     <h4 className="font-semibold mb-3 flex items-center gap-2">
//                       <TrendingUp className="w-4 h-4" />
//                       RETURNS BREAKDOWN ({selectedFY})
//                     </h4>
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                       <div>
//                         <p className="text-sm text-muted-foreground">Current Year</p>
//                         <p className="font-semibold">{formatCurrency(latest.currentYearReturns || 0)}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">Previous Due</p>
//                         <p className="font-semibold">{formatCurrency(latest.previousYearDueProfit || 0)}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">Consolidated</p>
//                         <p className="font-semibold">{formatCurrency(latest.consolidatedProfit || 0)}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-muted-foreground">ROI</p>
//                         <p className="font-semibold">{latest.returnsOnInvestment || 0}%</p>
//                       </div>
//                     </div>
//                   </div>
                  
//                   {/* Payment Status */}
//                   <div className={`rounded-lg p-4 border ${
//                     investmentStatus === 'closed'
//                       ? 'bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-800'
//                       : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
//                   }`}>
//                     <div className="flex items-start gap-3">
//                       {paymentStatus.icon}
//                       <div className="flex-1">
//                         <p className="font-medium mb-1">💸 PAYMENT STATUS:</p>
//                         <p className="text-sm mb-2">"{paymentStatus.note}"</p>
//                         <p className="text-sm mb-1">
//                           <span className="font-medium">📌 Interpretation:</span> {paymentStatus.interpretation}
//                         </p>
//                         <p className="text-sm">
//                           <span className="font-medium">🔔 Action Required:</span> {paymentStatus.action}
//                         </p>
//                       </div>
//                     </div>
//                   </div>
                  
//                   {/* Quick Actions */}
//                   <div className="flex flex-wrap gap-3">
//                     <Button variant="outline" size="sm">
//                       <FileText className="w-4 h-4 mr-2" />
//                       View Details
//                     </Button>
//                     <Button variant="outline" size="sm">
//                       <BarChart3 className="w-4 h-4 mr-2" />
//                       Performance
//                     </Button>
//                     {investmentStatus === 'active' ? (
//                       <>
//                         <Button variant="outline" size="sm">
//                           <CalendarDays className="w-4 h-4 mr-2" />
//                           Schedule
//                         </Button>
//                         <Button variant="default" size="sm">
//                           <RefreshCw className="w-4 h-4 mr-2" />
//                           Renew
//                         </Button>
//                       </>
//                     ) : (
//                       <>
//                         <Button variant="outline" size="sm" className="bg-gray-100">
//                           <CheckCheck className="w-4 h-4 mr-2" />
//                           View Settlement
//                         </Button>
//                         <Button variant="outline" size="sm" className="bg-gray-100">
//                           <FileText className="w-4 h-4 mr-2" />
//                           Final Report
//                         </Button>
//                       </>
//                     )}
//                   </div>
//                 </div>
//               </Card>
//             );
//           })}
//         </div>
//       )}

//       {/* Investment Performance Charts */}
//       <div className="space-y-10 mt-8">
//         <h3 className="text-xl font-semibold flex items-center gap-2">
//           <BarChart3 className="w-5 h-5" />
//           Investment Performance Analysis
//         </h3>
        
//         {Object.keys(investmentGroups).map((investId) => {
//           const chartData = investmentGroups[investId].map((x) => ({
//             year: x.yearSummaryId.year,
//             investment: x.amount || 0,
//             consolidatedProfit: x.consolidatedProfit || 0,
//           })).sort((a, b) => {
//             const yearA = parseInt(a.year.split("-")[0]);
//             const yearB = parseInt(b.year.split("-")[0]);
//             return yearA - yearB;
//           });

//           return (
//             <Card key={investId} className="p-6">
//               <div className="mb-4">
//                 <h4 className="text-lg font-semibold">Investment Analysis - {investId}</h4>
//               </div>
//               <BarChartOverview
//                 title=""
//                 data={chartData}
//                 xAxisKey="year"
//                 barKeys={[
//                   { key: "investment", color: "#16a34a", name: "Investment" },
//                   { key: "consolidatedProfit", color: "#a39316ff", name: "Returns" },
//                 ]}
//               />
//             </Card>
//           );
//         })}
//       </div>

//       {/* Investor Payment Preferences */}
//       <Card className="mt-8">
//         <div className="p-6 border-b">
//           <h3 className="text-lg font-semibold flex items-center gap-2">
//             <RefreshCw className="w-5 h-5" />
//             INVESTOR PAYMENT PREFERENCES
//           </h3>
//         </div>
//         <div className="p-6 space-y-4">
//           <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
//             <h4 className="font-semibold mb-2">🔄 REPETITION PATTERN ANALYSIS</h4>
//             <ul className="space-y-2 text-sm">
//               <li className="flex items-center gap-2">
//                 <CheckCircle className="w-4 h-4 text-green-600" />
//                 <span>Explicit reinvestment request noted for primary investments</span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <AlertCircle className="w-4 h-4 text-yellow-600" />
//                 <span>No specific note for newer investments - follow pattern from other investments</span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <CheckCircle className="w-4 h-4 text-green-600" />
//                 <span>Consistency: Likely wants similar treatment for all investments</span>
//               </li>
//             </ul>
//           </div>
          
//           <div>
//             <h4 className="font-semibold mb-3">🎯 RECOMMENDED ACTIONS:</h4>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
//               <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-primary/5 transition-colors">
//                 <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                   <span className="font-bold text-primary">1</span>
//                 </div>
//                 <span className="text-sm">Schedule maturity review</span>
//               </div>
//               <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-primary/5 transition-colors">
//                 <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                   <span className="font-bold text-primary">2</span>
//                 </div>
//                 <span className="text-sm">Confirm reinvestment preference</span>
//               </div>
//               <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-primary/5 transition-colors">
//                 <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                   <span className="font-bold text-primary">3</span>
//                 </div>
//                 <span className="text-sm">Document strategy in profile</span>
//               </div>
//               <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-primary/5 transition-colors">
//                 <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                   <span className="font-bold text-primary">4</span>
//                 </div>
//                 <span className="text-sm">Set renewal reminders</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </Card>
//     </div>
//   );
// }

// export default InvestorDetail;
import React, { useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import ReportDownloader from "@/components/Report/ReportDownloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReceiptIndianRupee, Tags, User, Calendar, TrendingUp, Clock, CheckCircle, XCircle } from "lucide-react";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import BarChartOverview from "@/components/dashboard/BarCharOverview";
import { useParams } from "react-router-dom";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import DataTable from "@/components/Table/DataTable";

function InvestorDetail() {
  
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
    {
      accessorKey: "date",
      header: "Investment Date",
      cell: (info) => {
        const val = info.getValue();
        if (!val) return "N/A";
        const d = new Date(val);
        if (isNaN(d.getTime())) return "N/A";
        return d.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      },
    },
    {
      accessorKey: "agreementDate",
      header: "Agreement Date",
      cell: (info) => {
        const val = info.getValue();
        if (!val) return "N/A";
        const d = new Date(val);
        if (isNaN(d.getTime())) return "N/A";
        return d.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      },
    },
    {
      accessorKey: "amount",
      header: "Investment Amount",
      cell: (info) => {
        const amount = info.getValue();
        return formatCurrency(amount) || "N/A";
      },
    },
    { accessorKey: "lockinYears", header: "Lockin Years" },
    {
      accessorKey: "maturityDate",
      header: "Maturity Date",
      cell: (info) => {
        const val = info.getValue();
        if (!val) return "N/A";
        const d = new Date(val);
        if (isNaN(d.getTime())) return "N/A";
        return d.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        });
      },
    },
    {
      accessorKey: "shareRatio",
      header: "Share Ratio",
      cell: (info) => {
        const ratio = info.getValue();
        return `${ratio} %`;
      },
    },
    {
      accessorKey: "currentYearReturns",
      header: "Current Year Returns",
      cell: (info) => {
        const amount = info.getValue();
        return formatCurrency(amount) || "N/A";
      },
    },
    {
      accessorKey: "previousYearDueProfit",
      header: "Previous Year Due Profit",
      cell: (info) => {
        const amount = info.getValue();
        return formatCurrency(amount) || "N/A";
      },
    },
    {
      accessorKey: "consolidatedProfit",
      header: "Consolidated Profit",
      cell: (info) => {
        const amount = info.getValue();
        return formatCurrency(amount) || "N/A";
      },
    },
    {
      accessorKey: "returnsOnInvestment",
      header: "Returns On Investment",
      cell: (info) => {
        const ratio = info.getValue();
        return `${ratio} %`;
      },
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: (info) => info.getValue()?.toString().slice(0, 50) || "-",
    },
    {
      accessorKey: "paymentStatus",
      header: "Payment Status",
      cell: (info) => {
        const status = info.getValue();
        if (!status) return "N/A";
        
        // Parse the payment status from database
        const statusParts = status.split("|");
        const returnStatus = statusParts[0]?.trim();
        const principalStatus = statusParts[1]?.trim();
        
        const isAccumulating = returnStatus?.includes("ACCUMULATING");
        const isLocked = principalStatus?.includes("LOCKED-IN");
        
        return (
          <div className="flex flex-col gap-1">
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
              isAccumulating 
                ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                : 'bg-gray-100 text-gray-800 border border-gray-200'
            }`}>
              {returnStatus || "N/A"}
            </div>
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
              isLocked 
                ? 'bg-purple-100 text-purple-800 border border-purple-200' 
                : 'bg-gray-100 text-gray-800 border border-gray-200'
            }`}>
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
        return (
          <div className="text-sm text-muted-foreground max-w-xs">
            {action}
          </div>
        );
      },
    },
    {
      id: "status",
      header: "Status",
      cell: (info) => {
        const investment = info.row.original;
        const isMatured = checkIfMatured(investment.maturityDate);
        return (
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
        );
      },
    },
  ];
  
  const { individualSummaryContext } = useData();
  const { id } = useParams();

  const [filteredList, setFilteredList] = useState([]);
  const [financialYears, setFinancialYears] = useState([]);
  const [selectedFY, setSelectedFY] = useState("");
  const [fullList, setFullList] = useState([]);
  const [view, setView] = useState("table");
  const [globalFilter, setGlobalFilter] = useState("");
  const [stats, setStats] = useState({
    totalInvestment: 0,
    totalReturns: 0,
    total: 0,
    activeInvestments: 0,
    maturedInvestments: 0
  });
  const [investorInfo, setInvestorInfo] = useState(null);
  
  const handleToggle = (newView) => setView(newView);
  
  // Check if investment is matured
  const checkIfMatured = (maturityDate) => {
    if (!maturityDate) return false;
    const today = new Date();
    const maturity = new Date(maturityDate);
    return maturity < today;
  };

  // Calculate days remaining
  const calculateDaysRemaining = (maturityDate) => {
    const today = new Date();
    const maturity = new Date(maturityDate);
    const diffTime = maturity - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Calculate progress percentage
  const calculateProgress = (startDate, maturityDate) => {
    const start = new Date(startDate);
    const maturity = new Date(maturityDate);
    const today = new Date();
    
    const totalDays = (maturity - start) / (1000 * 60 * 60 * 24);
    const elapsedDays = (today - start) / (1000 * 60 * 60 * 24);
    
    return Math.min(100, Math.max(0, (elapsedDays / totalDays) * 100));
  };

  // Parse payment status from database
  const parsePaymentStatus = (status) => {
    if (!status) return { returnStatus: "N/A", principalStatus: "N/A" };
    
    const parts = status.split("|");
    return {
      returnStatus: parts[0]?.trim() || "N/A",
      principalStatus: parts[1]?.trim() || "N/A"
    };
  };

  // -----------------------
  //  LOAD USER INVESTMENTS
  // -----------------------
  useEffect(() => {
    const all = individualSummaryContext.filter(
      (i) => i.investorId._id === id
    );

    setFullList(all);   // ← Store ALL years for charts

    const years = [...new Set(all.map((x) => x.yearSummaryId.year))].sort();
    setFinancialYears(years);

    if (!selectedFY) setSelectedFY(years[years.length - 1]);

    // Get investor info from first record
    if (all.length > 0) {
      setInvestorInfo(all[0].investorId);
    }
  }, [individualSummaryContext]);

  useEffect(() => {
    if (!selectedFY || !individualSummaryContext) return;

    // Filter investor's all data
    const investorData = individualSummaryContext.filter(
      (i) => i.investorId._id === id
    );

    // ---------------------------
    // WHEN "ALL" YEARS SELECTED
    // ---------------------------
    if (selectedFY === "ALL") {
      setFilteredList(investorData); // show all rows

      // unique investment amount (one per investId)
      const uniqueInvestments = Object.values(
        investorData.reduce((acc, inv) => {
          if (!acc[inv.investId]) {
            acc[inv.investId] = { 
              amount: inv.amount || 0,
              maturityDate: inv.maturityDate
            };
          }
          return acc;
        }, {})
      );

      // total investment — only unique records
      const totalInvestment = uniqueInvestments.reduce(
        (t, x) => t + x.amount,
        0
      );

      // total returns — sum ALL profits across years
      const totalReturns = investorData.reduce(
        (t, x) => t + (x.consolidatedProfit || 0),
        0
      );

      // Count active and matured investments
      const activeCount = uniqueInvestments.filter(inv => 
        !checkIfMatured(inv.maturityDate)
      ).length;
      
      const maturedCount = uniqueInvestments.filter(inv => 
        checkIfMatured(inv.maturityDate)
      ).length;

      setStats({
        totalInvestment,
        totalReturns,
        total: totalInvestment + totalReturns,
        activeInvestments: activeCount,
        maturedInvestments: maturedCount
      });

      return;
    }

    // ---------------------------
    // SINGLE YEAR SELECTED
    // ---------------------------
    const list = investorData.filter(
      (i) => i.yearSummaryId.year === selectedFY
    );

    setFilteredList(list);

    const unique = Object.values(
      list.reduce((acc, inv) => {
        if (!acc[inv.investId]) {
          acc[inv.investId] = {
            amount: inv.amount || 0,
            consolidatedProfit: inv.consolidatedProfit || 0,
            maturityDate: inv.maturityDate
          };
        }
        return acc;
      }, {})
    );

    const totalInvestment = unique.reduce((t, x) => t + x.amount, 0);
    const totalReturns = unique.reduce((t, x) => t + x.consolidatedProfit, 0);
    
    // Count active and matured investments for selected FY
    const activeCount = unique.filter(inv => 
      !checkIfMatured(inv.maturityDate)
    ).length;
    
    const maturedCount = unique.filter(inv => 
      checkIfMatured(inv.maturityDate)
    ).length;

    setStats({
      totalInvestment,
      totalReturns,
      total: totalInvestment + totalReturns,
      activeInvestments: activeCount,
      maturedInvestments: maturedCount
    });
  }, [selectedFY, individualSummaryContext]);

  // ------------------------------
  //   GROUP BY UNIQUE INVEST-ID
  // ------------------------------
  const investmentGroups = fullList.reduce((acc, item) => {
    if (!acc[item.investId]) acc[item.investId] = [];
    acc[item.investId].push(item);
    return acc;
  }, {});

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6 px-6">

      {/* Investor Info Header */}
      {investorInfo && (
        <div className="border rounded-xl p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{investorInfo.name}</h2>
              <p className="text-muted-foreground">
                Investor ID: {investorInfo.customId || "N/A"} 
                
              </p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm font-medium">{stats.activeInvestments} Active Investments</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium">{stats.maturedInvestments} Matured Investments</span>
                </div>
              </div>
            </div>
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
{/* 
        <div className="flex items-center gap-3">
          <ReportDownloader 
            data={filteredList}
            title={`Investment Report - ${selectedFY}`}
            columns={[
              { header: "Investment Id", key: "investId" },
              { header: "Financial Year", key: "yearSummaryId.year" },
              // { header: "Investor Id", key: "investorId.customId" },
              { header: "Investor Name", key: "investorId.name" },
              { header: "Date of Investment", key: "date", type: "date" },
              { header: "Investment Amount", key: "amount" },
              { header: "Date of Agreement", key: "agreementDate", type: "date" },
              { header: "Lockin Years", key: "lockinYears" },
              { header: "Maturity Date", key: "maturityDate", type: "date" },
              { header: "Share Ratio", key: "shareRatio" },
              { header: "Current Year Returns", key: "currentYearReturns" },
              { header: "Previous Year Due Returns", key: "previousYearDueProfit" },
              { header: "Consolidated Investment Profit", key: "consolidatedProfit" },
              { header: "Returns On Investment Ratio", key: "returnsOnInvestment" },
              { header: "Description", key: "description" },
              { header: "Payment Status", key: "paymentStatus" },
              { header: "Action Required", key: "action" },
            ]} 
          />
          <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
        </div> */}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatsCard
          title={`Total Investment ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalInvestment)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
          
        />
        <StatsCard
          title={`Total Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalReturns)}
          icon={<TrendingUp className="w-5 h-5" />}
         
        />
        <StatsCard
          title={`Portfolio Value ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.total)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
          
        />
        <StatsCard
          title="Active Investments"
          value={stats.activeInvestments}
          icon={<CheckCircle className="w-5 h-5 text-green-600" />}
          
        />
        <StatsCard
          title="Matured Investments"
          value={stats.maturedInvestments}
          icon={<XCircle className="w-5 h-5 text-red-600" />}
          
        />
      </div>
    
      <div className="flex items-center justify-between gap-3 ">
        <ReportDownloader data={filteredList}
          title={`Investment Report - ${selectedFY}`}
          columns={[
            { header: "Investment Id", key: "investId" },
            { header: "Financial Year", key: "yearSummaryId.year" },
            { header: "Investor Id", key: "investorId.customId" },
            { header: "Investor Name", key: "investorId.name" },
            { header: "Date of Investment", key: "date" ,type: "date"},
            { header: "Investment Amount", key: "amount" },
            { header: "Date of Agreement", key: "agreementDate", type: "date" },
            { header: "Lockin Years", key: "lockinYears"},
            { header: "Maturity Date", key: "maturityDate", type: "date"},
            { header: "Share Ratio", key: "shareRatio" },
            { header: "Current Year Returns", key: "currentYearReturns" },
            { header: "Previous Year Due Returns", key: "previousYearDueProfit" },
            { header: "Consolidated Investment Profit", key: "consolidatedProfit" },
            { header: "Returns On Investment Ratio", key: "returnsOnInvestment" },
            { header: "Description", key: "description" },
            { header: "Payment Status", key: "paymentStatus" },
            { header: "Action Required", key: "action" },
          ]} 
        />
        <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
      </div>

      {/* Investment Details */}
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
      
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
        {view === "card" && ( 
          <>
            {filteredList.map((investment) => {
              const isMatured = checkIfMatured(investment.maturityDate);
              const daysRemaining = calculateDaysRemaining(investment.maturityDate);
              const progress = calculateProgress(investment.date, investment.maturityDate);
              const paymentStatus = parsePaymentStatus(investment.paymentStatus);
              const isAccumulating = investment.paymentStatus?.includes("ACCUMULATING");
              const isLocked = investment.paymentStatus?.includes("LOCKED-IN");
              
              return (
                <Card key={investment._id} className={`border-muted-foreground/20 hover:shadow-elevated transition-smooth group ${
                  isMatured ? 'bg-gray-50 dark:bg-gray-900' : ''
                }`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth flex items-center gap-2">
                          {investment?.investorId?.name}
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
                        </CardTitle>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Tags className="w-3 h-3" />
                            {investment?.investId}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {investment?.yearSummaryId?.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
              
                  <CardContent className="space-y-4">
                    {/* Only show description if it exists */}
                    {investment.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {investment.description}
                      </p>
                    )}

                    {/* Summary Details */}
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Date of Investment:</span>
                        <span className="font-medium text-foreground"> {formatDate(investment?.date)}</span>
                      </div>
                    
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Investment Amount:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(investment?.amount)} </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Date of Agreement:</span>
                        <span className="font-medium text-foreground"> {formatDate(investment?.agreementDate)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Lockin Years:</span>
                        <span className="font-medium text-foreground"> {investment?.lockinYears}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Maturity Date:</span>
                        <span className="font-medium text-foreground"> {formatDate(investment?.maturityDate)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Share Ratio:</span>
                        <span className="font-medium text-foreground"> {investment.shareRatio} % </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Current Year Returns:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(investment.currentYearReturns)} </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Previous Year Due Profit:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(investment.previousYearDueProfit)} </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Consolidated Investment Profit:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(investment.consolidatedProfit)} </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Returns on Investment:</span>
                        <span className="font-medium text-foreground"> {investment.returnsOnInvestment} % </span>
                      </div>
                      
                      {/* Payment Status field - Dynamic from database */}
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Payment Status:</span>
                        <div className="flex-1">
                           <div className="mt-1 text-sm font-medium text-foreground">
                            {investment.paymentStatus ||"No action specified"}
                          </div>
                        </div>
                      </div>
                      
                      {/* Action Required field - Dynamic from database */}
                      <div className="flex items-start gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4 mt-1" />
                        <div className="flex-1">
                          <span>Action Required:</span>
                          <div className="mt-1 text-sm font-medium text-foreground">
                            {investment.action || "No action specified"}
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
      
      {/* Per Investment Chart */}
      <div className="space-y-10 mt-8">
        {Object.keys(investmentGroups).map((investId) => {
          const chartData = investmentGroups[investId].map((x) => ({
            year: x.yearSummaryId.year,
            investment: x.amount || 0,
            consolidatedProfit: x.consolidatedProfit || 0,
          })).sort((a, b) => {
            const yearA = parseInt(a.year.split("-")[0]);
            const yearB = parseInt(b.year.split("-")[0]);
            return yearA - yearB; // ASCENDING
          });

          // Get latest investment to check status
          const latestInvestment = investmentGroups[investId][0];
          const isMatured = checkIfMatured(latestInvestment.maturityDate);

          return (
            <Card key={investId} className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-semibold">Investment Analysis - {investId}</h3>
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
                  {
                    key: "consolidatedProfit",
                    color: "#a39316ff",
                    name: "Returns",
                  },
                ]}
              />
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default InvestorDetail;