// import React, { useEffect, useState } from "react";
// import { StatsCard } from "@/components/dashboard/StatsCard";
// import ReportDownloader from "@/components/Report/ReportDownloader";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { ReceiptIndianRupee, Tags, User, Calendar, TrendingUp, Clock, CheckCircle, XCircle, Repeat, IndianRupee, RefreshCw, FileText, RotateCcw, CalendarClock, CalendarDays } from "lucide-react";
// import { useData } from "@/context/DataContext";
// import { useAuth } from "@/context/AuthContext";
// import BarChartOverview from "@/components/dashboard/BarCharOverview";
// import { useParams } from "react-router-dom";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import DataTable from "@/components/Table/DataTable";

// function InvestorDetail() {
  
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
//     {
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
//       accessorKey: "reinvestedAmount",
//       header: "Reinvested Amount",
//       cell: (info) => {
//         const amount = info.getValue();
//         return formatCurrency(amount) || "N/A";
//       },
//     },
//     {
//       accessorKey: "reinvestedDescription",
//       header: "Reinvestment Description",
//       cell: (info) => info.getValue()?.toString().slice(0, 50) || "-",
//     },
//     {
//       accessorKey: "paymentStatus",
//       header: "Payment Status",
//       cell: (info) => {
//         const status = info.getValue();
//         if (!status) return "N/A";
        
//         // Parse the payment status from database
//         const statusParts = status.split("|");
//         const returnStatus = statusParts[0]?.trim();
//         const principalStatus = statusParts[1]?.trim();
        
//         const isAccumulating = returnStatus?.includes("ACCUMULATING");
//         const isLocked = principalStatus?.includes("LOCKED-IN");
        
//         return (
//           <div className="flex flex-col gap-1">
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
//               isAccumulating 
//                 ? 'bg-blue-100 text-blue-800 border border-blue-200' 
//                 : 'bg-gray-100 text-gray-800 border border-gray-200'
//             }`}>
//               {returnStatus || "N/A"}
//             </div>
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
//               isLocked 
//                 ? 'bg-purple-100 text-purple-800 border border-purple-200' 
//                 : 'bg-gray-100 text-gray-800 border border-gray-200'
//             }`}>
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
//         return (
//           <div className="text-sm text-muted-foreground max-w-xs">
//             {action}
//           </div>
//         );
//       },
//     },
//     {
//       id: "status",
//       header: "Status",
//       cell: (info) => {
//         const investment = info.row.original;
//         const isMatured = checkIfMatured(investment.maturityDate);
//         const isReinvested = getIsReinvested(investment);
        
//         return (
//           <div className="flex flex-col gap-1">
//             <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
//               isMatured 
//                 ? 'bg-red-100 text-red-800 border border-red-200' 
//                 : 'bg-green-100 text-green-800 border border-green-200'
//             }`}>
//               {isMatured ? (
//                 <>
//                   <XCircle className="w-3 h-3" />
//                   <span>MATURED</span>
//                 </>
//               ) : (
//                 <>
//                   <CheckCircle className="w-3 h-3" />
//                   <span>ACTIVE</span>
//                 </>
//               )}
//             </div>
//             {isReinvested && (
//               <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                 <RotateCcw className="w-3 h-3" />
//                 <span>REINVESTED</span>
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
//   const [selectedFY, setSelectedFY] = useState("");
//   const [fullList, setFullList] = useState([]);
//   const [view, setView] = useState("card");
//   const [globalFilter, setGlobalFilter] = useState("");
//   const [stats, setStats] = useState({
//     totalInvestment: 0,
//     totalReturns: 0,
//     total: 0,
//     activeInvestments: 0,
//     maturedInvestments: 0,
//     reinvestedInvestments: 0,
//     totalReinvestedAmount: 0,
//     reinvestedInvestmentIds: []
//   });
//   const [investorInfo, setInvestorInfo] = useState(null);
  
//   const handleToggle = (newView) => setView(newView);
  
//   // Helper function to safely extract year
//   const getYear = (yearSummaryId) => {
//     if (!yearSummaryId) return null;
//     return yearSummaryId.year || null;
//   };

//   // Helper function to safely sort by financial year
//   const sortInvestmentsByYear = (investments) => {
//     return [...investments].sort((a, b) => {
//       const yearA = getYear(a.yearSummaryId);
//       const yearB = getYear(b.yearSummaryId);
      
//       if (!yearA && !yearB) return 0;
//       if (!yearA) return 1;
//       if (!yearB) return -1;
      
//       const startYearA = parseInt(yearA.split('-')[0]);
//       const startYearB = parseInt(yearB.split('-')[0]);
      
//       if (isNaN(startYearA) && isNaN(startYearB)) return 0;
//       if (isNaN(startYearA)) return 1;
//       if (isNaN(startYearB)) return -1;
      
//       return startYearA - startYearB;
//     });
//   };

//   // Check if investment is matured
//   const checkIfMatured = (maturityDate) => {
//     if (!maturityDate) return false;
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     return maturity < today;
//   };

//   // Check if investment is reinvested using the new boolean field
//   const getIsReinvested = (investment) => {
//     return investment.reinvested === true || investment.reinvested === "true";
//   };

//   // Calculate days remaining
//   const calculateDaysRemaining = (maturityDate) => {
//     const today = new Date();
//     const maturity = new Date(maturityDate);
//     const diffTime = maturity - today;
//     return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
//   };

//   // Get current financial year
//   const getCurrentFinancialYear = () => {
//     const today = new Date();
//     const year = today.getFullYear();
//     const month = today.getMonth() + 1; // January is 0
    
//     // Indian Financial Year: April to March
//     if (month >= 4) {
//       return `${year}-${year + 1}`;
//     } else {
//       return `${year - 1}-${year}`;
//     }
//   };

//   // Check if a financial year is current
//   const isCurrentFinancialYear = (yearStr) => {
//     if (!yearStr) return false;
//     return yearStr === getCurrentFinancialYear();
//   };

//   // Check if returns should be shown as scheduled - UPDATED: Applies to ALL years with zero returns
//   const shouldShowScheduledMessage = (investment) => {
//     const currentReturns = investment.currentYearReturns || 0;
//     const consolidatedProfit = investment.consolidatedProfit || 0;
//     const returnsOnInvestment = investment.returnsOnInvestment || 0;
    
//     // Show scheduled message if ALL return values are empty/zero
//     // This applies to ANY financial year, not just current
//     return currentReturns === 0 && consolidatedProfit === 0 && returnsOnInvestment === 0;
//   };

//   // Check if a year is in the future (investment hasn't started earning)
//   const isFutureYear = (yearStr) => {
//     if (!yearStr) return false;
//     const today = new Date();
//     const currentYear = today.getFullYear();
//     const startYear = parseInt(yearStr.split('-')[0]);
    
//     // If the financial year starts in the future
//     return startYear > currentYear;
//   };

//   // Check if returns are pending (for past years with no returns data)
//   const areReturnsPending = (investment) => {
//     const year = getYear(investment.yearSummaryId);
//     if (!year) return false;
    
//     const today = new Date();
//     const currentYear = today.getFullYear();
//     const startYear = parseInt(year.split('-')[0]);
    
//     // If it's a past year (before current year) and returns are zero
//     return startYear < currentYear && shouldShowScheduledMessage(investment);
//   };

//   // Get investment start date from database or calculate from investment date
//   const getInvestmentStartDate = (investment) => {
//     if (investment.date) return new Date(investment.date);
//     return new Date(); // Fallback to today
//   };

//   // Generate all financial years in lock-in period
//   const generateAllLockinYears = (latestInvestment, existingYears) => {
//     const lockinYears = parseInt(latestInvestment?.lockinYears) || 1;
//     const startDate = getInvestmentStartDate(latestInvestment);
//     const startYear = startDate.getFullYear();
//     const startMonth = startDate.getMonth() + 1;
    
//     // Adjust for Indian financial year (April-March)
//     let financialStartYear = startMonth >= 4 ? startYear : startYear - 1;
    
//     const allYears = [];
    
//     // Add existing years from database
//     existingYears.forEach(year => {
//       if (year && !allYears.includes(year)) {
//         allYears.push(year);
//       }
//     });
    
//     // Generate placeholder years for remaining lock-in period
//     for (let i = 0; i < lockinYears; i++) {
//       const yearStr = `${financialStartYear + i}-${financialStartYear + i + 1}`;
//       if (!allYears.includes(yearStr)) {
//         allYears.push(yearStr);
//       }
//     }
    
//     // Sort years
//     return allYears.sort((a, b) => {
//       const startYearA = parseInt(a.split('-')[0]);
//       const startYearB = parseInt(b.split('-')[0]);
//       return startYearA - startYearB;
//     });
//   };

//   // Check if a year is a placeholder (not in database)
//   const isPlaceholderYear = (year, existingYears) => {
//     if (!year) return false;
//     // Check if this year exists in the database years
//     return !existingYears.includes(year);
//   };

//   // -----------------------
//   //  LOAD USER INVESTMENTS
//   // -----------------------
//   useEffect(() => {
//     const all = individualSummaryContext.filter(
//       (i) => i.investorId._id === id
//     );

//     setFullList(all);

//     // Safely get years
//     const years = [...new Set(all
//       .map((x) => getYear(x.yearSummaryId))
//       .filter(year => year !== undefined && year !== null)
//     )].sort();
    
//     setFinancialYears(years);

//     if (!selectedFY) setSelectedFY("ALL");

//     if (all.length > 0) {
//       setInvestorInfo(all[0].investorId);
//     }
//   }, [individualSummaryContext]);

//   // Calculate stats
//   useEffect(() => {
//     if (!selectedFY || !individualSummaryContext) return;

//     const investorData = individualSummaryContext.filter(
//       (i) => i.investorId._id === id
//     );

//     if (selectedFY === "ALL") {
//       setFilteredList(investorData);

//       const originalInvestments = Object.values(
//         investorData.reduce((acc, inv) => {
//           const isReinvestment = getIsReinvested(inv);
//           const investId = inv.investId;
          
//           if (!acc[investId]) {
//             acc[investId] = { 
//               amount: inv.amount || 0,
//               maturityDate: inv.maturityDate,
//               isReinvestment: isReinvestment,
//               reinvestedAmount: isReinvestment ? (inv.reinvestedAmount || 0) : 0
//             };
//           }
//           return acc;
//         }, {})
//       );

//       const originalInvestmentAmount = originalInvestments
//         .filter(inv => !inv.isReinvestment)
//         .reduce((t, x) => t + x.amount, 0);

//       const totalReturns = investorData.reduce(
//         (t, x) => t + (x.consolidatedProfit || 0),
//         0
//       );

//       const activeCount = originalInvestments.filter(inv => 
//         !checkIfMatured(inv.maturityDate) && !inv.isReinvestment
//       ).length;
      
//       const maturedCount = originalInvestments.filter(inv => 
//         checkIfMatured(inv.maturityDate) && !inv.isReinvestment
//       ).length;
      
//       const reinvestmentIds = [...new Set(
//         investorData
//           .filter(inv => getIsReinvested(inv))
//           .map(inv => inv.investId)
//       )];
      
//       const reinvestedCount = reinvestmentIds.length;
      
//       const totalReinvestedAmount = investorData
//         .filter(inv => getIsReinvested(inv))
//         .reduce((sum, inv) => sum + (inv.reinvestedAmount || 0), 0);

//       setStats({
//         totalInvestment: originalInvestmentAmount,
//         totalReturns,
//         total: originalInvestmentAmount + totalReturns,
//         activeInvestments: activeCount,
//         maturedInvestments: maturedCount,
//         reinvestedInvestments: reinvestedCount,
//         totalReinvestedAmount,
//         reinvestedInvestmentIds: reinvestmentIds
//       });

//       return;
//     }

//     const list = investorData.filter(
//       (i) => {
//         const year = getYear(i.yearSummaryId);
//         return year === selectedFY;
//       }
//     );

//     setFilteredList(list);

//     const investmentMap = Object.values(
//       list.reduce((acc, inv) => {
//         const isReinvestment = getIsReinvested(inv);
//         const investId = inv.investId;
        
//         if (!acc[investId]) {
//           acc[investId] = {
//             amount: inv.amount || 0,
//             consolidatedProfit: inv.consolidatedProfit || 0,
//             maturityDate: inv.maturityDate,
//             isReinvestment: isReinvestment,
//             reinvestedAmount: isReinvestment ? (inv.reinvestedAmount || 0) : 0
//           };
//         }
//         return acc;
//       }, {})
//     );

//     const totalInvestment = investmentMap
//       .filter(inv => !inv.isReinvestment)
//       .reduce((t, x) => t + x.amount, 0);

//     const totalReturns = investmentMap.reduce((t, x) => t + x.consolidatedProfit, 0);
    
//     const activeCount = investmentMap.filter(inv => 
//       !checkIfMatured(inv.maturityDate) && !inv.isReinvestment
//     ).length;
    
//     const maturedCount = investmentMap.filter(inv => 
//       checkIfMatured(inv.maturityDate) && !inv.isReinvestment
//     ).length;
    
//     const reinvestmentIds = [...new Set(
//       list
//         .filter(inv => getIsReinvested(inv))
//         .map(inv => inv.investId)
//     )];
    
//     const reinvestedCount = reinvestmentIds.length;
    
//     const totalReinvestedAmount = list
//       .filter(inv => getIsReinvested(inv))
//       .reduce((sum, inv) => sum + (inv.reinvestedAmount || 0), 0);

//     setStats({
//       totalInvestment,
//       totalReturns,
//       total: totalInvestment + totalReturns,
//       activeInvestments: activeCount,
//       maturedInvestments: maturedCount,
//       reinvestedInvestments: reinvestedCount,
//       totalReinvestedAmount,
//       reinvestedInvestmentIds: reinvestmentIds
//     });
//   }, [selectedFY, individualSummaryContext, id]);

//   // Group investments by investId
//   const investmentGroups = fullList.reduce((acc, item) => {
//     if (!acc[item.investId]) acc[item.investId] = [];
//     acc[item.investId].push(item);
//     return acc;
//   }, {});

//   // Get unique investment groups based on selected FY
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
//             columns={[
//               { header: "Investment Id", key: "investId" },
//               { header: "Financial Year", key: "yearSummaryId.year" },
//               { header: "Investor Id", key: "investorId.customId" },
//               { header: "Investor Name", key: "investorId.name" },
//               { header: "Date of Investment", key: "date", type: "date" },
//               { header: "Investment Amount", key: "amount" },
//               { header: "Reinvested", key: "reinvested" },
//               { header: "Reinvested Amount", key: "reinvestedAmount" },
//               { header: "Reinvestment Description", key: "reinvestedDescription" },
//               { header: "Date of Agreement", key: "agreementDate", type: "date" },
//               { header: "Lockin Years", key: "lockinYears"},
//               { header: "Maturity Date", key: "maturityDate", type: "date"},
//               { header: "Share Ratio", key: "shareRatio" },
//               { header: "Current Year Returns", key: "currentYearReturns" },
//               { header: "Previous Year Due Returns", key: "previousYearDueProfit" },
//               { header: "Consolidated Investment Profit", key: "consolidatedProfit" },
//               { header: "Returns On Investment Ratio", key: "returnsOnInvestment" },
//               { header: "Description", key: "description" },
//               { header: "Payment Status", key: "paymentStatus" },
//               { header: "Action Required", key: "action" },
//             ]} 
//           />
//           <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
//         </div>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
//         <StatsCard
//           title={`Total Investment ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.totalInvestment)}
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Original capital only"
//         />
//         <StatsCard
//           title={`Total Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.totalReturns)}
//           icon={<TrendingUp className="w-5 h-5" />}
//           description="Realized returns"
//         />
//         <StatsCard
//           title={`Portfolio Value ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
//           value={formatCurrency(stats.total)}
//           icon={<ReceiptIndianRupee className="w-5 h-5" />}
//           description="Capital + Returns"
//         />
//         <StatsCard
//           title="Active"
//           value={stats.activeInvestments}
//           icon={<CheckCircle className="w-5 h-5 text-green-600" />}
//           description="Original investments"
//         />
//         <StatsCard
//           title="Matured"
//           value={stats.maturedInvestments}
//           icon={<XCircle className="w-5 h-5 text-red-600" />}
//           description="Completed"
//         />
//         <StatsCard
//           title="Reinvested"
//           value={stats.reinvestedInvestments}
//           icon={<RefreshCw className="w-5 h-5 text-blue-600" />}
//          description={`${stats.reinvestedInvestmentIds.join(", ") || "None"}`}
//         />
//       </div>

//       {/* Investment Details */}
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
              
//               const totalInvestment = latestInvestment.amount || 0;
//               const totalReturns = sortedInvestments.reduce((sum, inv) => sum + (inv.consolidatedProfit || 0), 0);
//               const totalValue = totalInvestment + totalReturns;
//               const totalROI = totalInvestment > 0 ? ((totalReturns / totalInvestment) * 100).toFixed(2) : 0;
              
//               // Get existing years from database
//               const existingYears = sortedInvestments
//                 .map(inv => getYear(inv.yearSummaryId))
//                 .filter(year => year !== null);
              
//               // Generate all years including placeholders for lock-in period
//               const allYears = generateAllLockinYears(latestInvestment, existingYears);
              
//               const yearsList = allYears.join(", ");
              
//               return (
//                 <Card key={investId} className={`border-muted-foreground/20 hover:shadow-elevated transition-smooth group ${
//                   isMatured ? 'bg-gray-50 dark:bg-gray-900' : ''
//                 }`}>
//                   <CardHeader className="pb-3">
//                     <div className="flex items-start justify-between">
//                       <div className="flex-1">
//                         <div className="flex flex-wrap items-center gap-2 mb-2">
//                           <CardTitle className="text-lg font-semibold group-hover:text-primary transition-smooth">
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
//                               <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                                 <RotateCcw className="w-3 h-3" />
//                                 <span>REINVESTED</span>
//                               </div>
//                             )}
//                           </div>
//                         </div>
                        
//                         <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
//                           <span className="flex items-center gap-1">
//                             <Tags className="w-3 h-3" />
//                             Years: {yearsList || "N/A"}
//                           </span>
//                           <span className="flex items-center gap-1">
//                             <Calendar className="w-3 h-3" />
//                             {allYears.length} Year{allYears.length > 1 ? 's' : ''}
//                             <span className="text-xs text-muted-foreground ml-1">
//                               ({existingYears.length} actual, {allYears.length - existingYears.length} future)
//                             </span>
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </CardHeader>
              
//                   <CardContent className="space-y-4">
//                     <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
//                       <div className="grid grid-cols-2 gap-3">
//                         <div>
//                           <p className="text-sm text-muted-foreground">Total Investment</p>
//                           <p className="font-bold text-lg">{formatCurrency(totalInvestment)}</p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Total Returns</p>
//                           <p className="font-bold text-lg text-green-600">{formatCurrency(totalReturns)}</p>
//                           <p className="text-xs text-muted-foreground">ROI: {totalROI}%</p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Current Value</p>
//                           <p className="font-bold text-lg">{formatCurrency(totalValue)}</p>
//                         </div>
//                         <div>
//                           <p className="text-sm text-muted-foreground">Share Ratio</p>
//                           <p className="font-bold text-lg">{latestInvestment.shareRatio}%</p>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="space-y-3">
//                       {/* Show all years including placeholders */}
//                       {allYears.map((year, index) => {
//                         // Find the investment data for this year if it exists
//                         const existingInvestment = sortedInvestments.find(
//                           inv => getYear(inv.yearSummaryId) === year
//                         );
                        
//                         const isPlaceholder = !existingInvestment;
//                         const yearReinvested = existingInvestment ? getIsReinvested(existingInvestment) : false;
//                         const isCurrentFYYear = isCurrentFinancialYear(year);
//                         const showScheduledMessage = existingInvestment ? shouldShowScheduledMessage(existingInvestment) : true;
//                         const futureYear = isFutureYear(year) || isPlaceholder;
                        
//                         return (
//                           <div key={`${investId}-${year}-${index}`} 
//                                className={`p-3 border rounded-lg ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'} ${
//                                  yearReinvested ? 'border-blue-200 dark:border-blue-800' : ''
//                                } ${isCurrentFYYear ? 'border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-900/10' : ''}
//                                ${futureYear ? 'border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-800/50' : ''}
//                                ${isPlaceholder ? 'border-dashed border-gray-400 dark:border-gray-600 bg-gray-50/50 dark:bg-gray-800/30' : ''}`}>
//                             <div className="flex justify-between items-center mb-2">
//                               <div className="flex items-center gap-2">
//                                 <h5 className="font-medium text-sm">FY: {year || "N/A"}</h5>
//                                 {isPlaceholder && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-dashed border-gray-300">
//                                     <CalendarDays className="w-2.5 h-2.5" />
//                                     <span>Upcoming</span>
//                                   </span>
//                                 )}
//                                 {isCurrentFYYear && !isPlaceholder && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                                     <Clock className="w-2.5 h-2.5" />
//                                     <span>Current</span>
//                                   </span>
//                                 )}
//                                 {futureYear && !isPlaceholder && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
//                                     <Calendar className="w-2.5 h-2.5" />
//                                     <span>Future</span>
//                                   </span>
//                                 )}
//                                 {yearReinvested && (
//                                   <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                                     <RotateCcw className="w-2.5 h-2.5" />
//                                     <span>Reinvested</span>
//                                   </span>
//                                 )}
//                               </div>
//                               <span className="text-xs text-muted-foreground">
//                                 {existingInvestment ? 
//                                   formatDate(existingInvestment.updatedAt || existingInvestment.createdAt) :
//                                   "Will be created"
//                                 }
//                               </span>
//                             </div>
                            
//                             <div className="space-y-1 text-sm">
//                               <div className="grid grid-cols-2 gap-2">
//                                 <div>
//                                   <span className="text-muted-foreground">Current Returns:</span>
//                                   <div className="mt-1">
//                                     {isPlaceholder ? (
//                                       <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will be created in future 
//                                         </span>
//                                       </div>
//                                     ) : showScheduledMessage ? (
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
//                                     {isPlaceholder ? (
//                                       <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           N/A
//                                         </span>
//                                       </div>
//                                     ) : showScheduledMessage && existingInvestment.previousYearDueProfit === 0 ? (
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
//                                     {isPlaceholder ? (
//                                       <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will accumulate
//                                         </span>
//                                       </div>
//                                     ) : showScheduledMessage ? (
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
//                                     {isPlaceholder ? (
//                                       <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
//                                         <CalendarClock className="w-3 h-3" />
//                                         <span className="text-xs font-medium">
//                                           Will be calculated
//                                         </span>
//                                       </div>
//                                     ) : showScheduledMessage ? (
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
//                                     yearReinvested ? 'text-blue-600' : ''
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

//                     <div className="space-y-2 text-sm">
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Date of Investment:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.date)}</span>
//                       </div>
                    
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <ReceiptIndianRupee className="w-4 h-4" />
//                         <span>Investment Amount:</span>
//                         <span className="font-medium text-foreground"> {formatCurrency(latestInvestment?.amount)} </span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Date of Agreement:</span>
//                         <span className="font-medium text-foreground"> {formatDate(latestInvestment?.agreementDate)}</span>
//                       </div>
                      
//                       <div className="flex items-center gap-2 text-muted-foreground">
//                         <Tags className="w-4 h-4" />
//                         <span>Lockin Years:</span>
//                         <span className="font-medium text-foreground"> {latestInvestment?.lockinYears}</span>
//                         <span className="text-xs text-muted-foreground ml-1">
//                           ({allYears.length - existingYears.length} more year(s) to be created)
//                         </span>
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
//                           <span className="text-sm">{daysRemaining} days remaining until maturity</span>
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
      
//       {/* Per Investment Chart */}
//       <div className="space-y-10 mt-8">
//         {Object.keys(investmentGroups).map((investId) => {
//           const validInvestments = investmentGroups[investId].filter(
//             x => getYear(x.yearSummaryId) !== null
//           );
          
//           if (validInvestments.length === 0) return null;
          
//           const chartData = validInvestments.map((x) => ({
//             year: getYear(x.yearSummaryId),
//             investment: x.amount || 0,
//             consolidatedProfit: x.consolidatedProfit || 0,
//             reinvestedAmount: x.reinvestedAmount || 0,
//           })).sort((a, b) => {
//             const yearA = a.year?.split('-')[0];
//             const yearB = b.year?.split('-')[0];
            
//             const numA = parseInt(yearA);
//             const numB = parseInt(yearB);
            
//             if (isNaN(numA) && isNaN(numB)) return 0;
//             if (isNaN(numA)) return 1;
//             if (isNaN(numB)) return -1;
            
//             return numA - numB;
//           });

//           const latestInvestment = validInvestments[validInvestments.length - 1];
//           if (!latestInvestment) return null;
          
//           const isMatured = checkIfMatured(latestInvestment.maturityDate);
//           const hasAnyReinvestment = validInvestments.some(inv => getIsReinvested(inv));

//           return (
//             <Card key={investId} className="p-6">
//               <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
//                 <div className="flex items-center gap-3">
//                   <h3 className="text-xl font-semibold">Performance - {investId}</h3>
//                   {hasAnyReinvestment && (
//                     <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
//                       <RotateCcw className="w-3 h-3" />
//                       <span>REINVESTED</span>
//                     </div>
//                   )}
//                 </div>
//                 <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
//                   isMatured 
//                     ? 'bg-red-100 text-red-800 border border-red-200' 
//                     : 'bg-green-100 text-green-800 border border-green-200'
//                 }`}>
//                   {isMatured ? (
//                     <>
//                       <XCircle className="w-4 h-4" />
//                       <span>MATURED</span>
//                     </>
//                   ) : (
//                     <>
//                       <CheckCircle className="w-4 h-4" />
//                       <span>ACTIVE</span>
//                     </>
//                   )}
//                 </div>
//               </div>
//               <BarChartOverview
//                 title=""
//                 data={chartData}
//                 xAxisKey="year"
//                 barKeys={[
//                   { key: "investment", color: "#16a34a", name: "Investment" },
//                   {
//                     key: "consolidatedProfit",
//                     color: "#a39316ff",
//                     name: "Returns",
//                   },
//                 ]}
//                 extraTooltipFields={[
//                   { key: "reinvestedAmount", name: "Reinvested", formatter: formatCurrency }
//                 ]}
//               />
//               {hasAnyReinvestment && (
//                 <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
//                   <div className="flex items-center gap-2">
//                     <RotateCcw className="w-4 h-4 text-blue-600" />
//                     <div>
//                       <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Reinvestment Status</p>
//                       <p className="text-xs text-blue-600 dark:text-blue-400">
//                         {latestInvestment.reinvestedAmount > 0 
//                           ? `Reinvested amount: ${formatCurrency(latestInvestment.reinvestedAmount)}` 
//                           : `Principal amount continues to earn returns`}
//                       </p>
//                       {latestInvestment.reinvestedDescription && (
//                         <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
//                           {latestInvestment.reinvestedDescription}
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </Card>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default InvestorDetail;
import React, { useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import ReportDownloader from "@/components/Report/ReportDownloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReceiptIndianRupee, Tags, User, Calendar, TrendingUp, Clock, CheckCircle, XCircle, RefreshCw, RotateCcw, CreditCard, DollarSign, FileText, Repeat, IndianRupee, CalendarClock, Minus } from "lucide-react";
import { useData } from "@/context/DataContext";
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
    { 
      accessorKey: "lockinYears", 
      header: "Lockin Years",
      cell: (info) => {
        const lockinYears = info.getValue();
        if (lockinYears === null || lockinYears === undefined) return "N/A";
        return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
      }
    },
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
      accessorKey: "reinvested",
      header: "Reinvested",
      cell: (info) => {
        const value = info.getValue();
        if (value === true || value === "true") return "Yes";
        if (value === false || value === "false") return "No";
        return "N/A";
      },
    },
    {
      accessorKey: "reinvestedAmount",
      header: "Reinvested Amount",
      cell: (info) => {
        const amount = info.getValue();
        return formatCurrency(amount) || "N/A";
      },
    },
    {
      accessorKey: "reinvestedDescription",
      header: "Reinvestment Description",
      cell: (info) => info.getValue()?.toString().slice(0, 50) || "-",
    },
    {
      accessorKey: "status",
      header: "Payment Status",
      cell: (info) => {
        const status = info.getValue();
        return status === true || status === "true" ? (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3" />
            PAID
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <XCircle className="w-3 h-3" />
            UNPAID
          </span>
        );
      },
    },
    {
      accessorKey: "paidInvestmentAmount",
      header: "Paid Investment",
      cell: (info) => {
        const amount = info.getValue();
        return formatCurrency(amount) || "-";
      },
    },
    {
      accessorKey: "paidReturnsAmount",
      header: "Paid Returns",
      cell: (info) => {
        const amount = info.getValue();
        return formatCurrency(amount) || "-";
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
      id: "investmentStatus",
      header: "Investment Status",
      cell: (info) => {
        const investment = info.row.original;
        const isMatured = checkIfMatured(investment.maturityDate);
        const isReinvested = getIsReinvested(investment);
        
        return (
          <div className="flex flex-col gap-1">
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
            {isReinvested && (
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                <RotateCcw className="w-3 h-3" />
                <span>REINVESTED</span>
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
    // Original amounts (from database)
    totalOriginalInvestment: 0,
    totalOriginalReturns: 0,
    
    // Paid amounts
    totalInvestmentPaid: 0,
    totalReturnsPaid: 0,
    
    // Net amounts (Original - Paid)
    netInvestmentDue: 0,
    netReturnsDue: 0,
    netTotalDue: 0,
    
    // Totals for display
    totalPortfolioValue: 0,
    totalPaidAmount: 0,
    
    // Counts
    activeInvestments: 0,
    maturedInvestments: 0,
    reinvestedInvestments: 0,
    paidInvestments: 0,
    unpaidInvestments: 0,
    
    // Reinvestment
    totalReinvestedAmount: 0,
    reinvestedInvestmentIds: []
  });
  const [investorInfo, setInvestorInfo] = useState(null);
  
  const handleToggle = (newView) => setView(newView);
  
  // Helper function to safely extract year
  const getYear = (yearSummaryId) => {
    if (!yearSummaryId) return null;
    return yearSummaryId.year || null;
  };

  // Helper function to safely sort by financial year
  const sortInvestmentsByYear = (investments) => {
    return [...investments].sort((a, b) => {
      const yearA = getYear(a.yearSummaryId);
      const yearB = getYear(b.yearSummaryId);
      
      if (!yearA && !yearB) return 0;
      if (!yearA) return 1;
      if (!yearB) return -1;
      
      const startYearA = parseInt(yearA.split('-')[0]);
      const startYearB = parseInt(yearB.split('-')[0]);
      
      if (isNaN(startYearA) && isNaN(startYearB)) return 0;
      if (isNaN(startYearA)) return 1;
      if (isNaN(startYearB)) return -1;
      
      return startYearA - startYearB;
    });
  };

  // Check if investment is matured
  const checkIfMatured = (maturityDate) => {
    if (!maturityDate) return false;
    const today = new Date();
    const maturity = new Date(maturityDate);
    return maturity < today;
  };

  // Check if investment is reinvested
  const getIsReinvested = (investment) => {
    return investment.reinvested === true || investment.reinvested === "true";
  };

  // Check if payment status is paid
  const getIsPaid = (investment) => {
    return investment.status === true || investment.status === "true";
  };

  // Calculate days remaining
  const calculateDaysRemaining = (maturityDate) => {
    if (!maturityDate) return 0;
    const today = new Date();
    const maturity = new Date(maturityDate);
    const diffTime = maturity - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Get current financial year
  const getCurrentFinancialYear = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth() + 1; // January is 0
    
    // Indian Financial Year: April to March
    if (month >= 4) {
      return `${year}-${year + 1}`;
    } else {
      return `${year - 1}-${year}`;
    }
  };

  // FIXED: Proper stats calculation
  const calculateNetAmounts = (investments) => {
    let totalOriginalInvestment = 0;
    let totalOriginalReturns = 0;
    let totalInvestmentPaid = 0;
    let totalReturnsPaid = 0;
    let activeCount = 0;
    let maturedCount = 0;
    let reinvestedCount = 0;
    let paidInvestmentsCount = 0;
    let unpaidInvestmentsCount = 0;
    let totalReinvestedAmount = 0;
    const reinvestmentIds = new Set();
    const investmentMap = {};

    // First pass: Group by investId to get unique investments
    investments.forEach(inv => {
      const investId = inv.investId;
      
      if (!investmentMap[investId]) {
        investmentMap[investId] = {
          amount: 0,
          consolidatedProfit: 0,
          investmentPaid: 0,
          returnsPaid: 0,
          maturityDate: inv.maturityDate,
          reinvested: getIsReinvested(inv),
          hasPaidYear: false,
          years: new Set(),
          investId: investId
        };
      }
      
      // Track the maximum investment amount (original capital)
      // Only count original investment, not reinvestment amounts
      if (!investmentMap[investId].reinvested && inv.amount) {
        investmentMap[investId].amount = Math.max(inv.amount, investmentMap[investId].amount);
      }
      
      // Accumulate returns from all years
      if (inv.consolidatedProfit) {
        investmentMap[investId].consolidatedProfit += inv.consolidatedProfit;
      }
      
      // Accumulate paid amounts
      if (inv.paidInvestmentAmount) {
        investmentMap[investId].investmentPaid += inv.paidInvestmentAmount;
      }
      
      if (inv.paidReturnsAmount) {
        investmentMap[investId].returnsPaid += inv.paidReturnsAmount;
      }
      
      // Track paid status
      if (getIsPaid(inv)) {
        investmentMap[investId].hasPaidYear = true;
      }
      
      // Track reinvestment
      if (getIsReinvested(inv)) {
        reinvestmentIds.add(investId);
        if (inv.reinvestedAmount) {
          totalReinvestedAmount += inv.reinvestedAmount;
        }
      }
      
      // Track year
      const year = getYear(inv.yearSummaryId);
      if (year) {
        investmentMap[investId].years.add(year);
      }
    });

    // Second pass: Calculate totals from unique investments
    Object.values(investmentMap).forEach(inv => {
      // Add to totals
      totalOriginalInvestment += inv.amount;
      totalOriginalReturns += inv.consolidatedProfit;
      totalInvestmentPaid += inv.investmentPaid;
      totalReturnsPaid += inv.returnsPaid;
      
      // Count investment statuses
      const isMatured = checkIfMatured(inv.maturityDate);
      const isReinvested = inv.reinvested;
      
      if (isReinvested) {
        reinvestedCount++;
        if (!isMatured) {
          activeCount++;
        }
      } else {
        if (isMatured) {
          maturedCount++;
        } else {
          activeCount++;
        }
      }
      
      // Count paid/unpaid
      if (inv.hasPaidYear) {
        paidInvestmentsCount++;
      } else {
        unpaidInvestmentsCount++;
      }
    });

    // Calculate net amounts
    const netInvestmentDue = Math.max(0, totalOriginalInvestment - totalInvestmentPaid);
    const netReturnsDue = Math.max(0, totalOriginalReturns - totalReturnsPaid);
    const netTotalDue = netInvestmentDue + netReturnsDue;
    const totalPaidAmount = totalInvestmentPaid + totalReturnsPaid;
    const totalPortfolioValue = totalOriginalInvestment + totalOriginalReturns;

    return {
      totalOriginalInvestment,
      totalOriginalReturns,
      totalInvestmentPaid,
      totalReturnsPaid,
      netInvestmentDue,
      netReturnsDue,
      netTotalDue,
      totalPortfolioValue,
      totalPaidAmount,
      activeInvestments: activeCount,
      maturedInvestments: maturedCount,
      reinvestedInvestments: reinvestedCount,
      paidInvestments: paidInvestmentsCount,
      unpaidInvestments: unpaidInvestmentsCount,
      totalReinvestedAmount,
      reinvestedInvestmentIds: Array.from(reinvestmentIds)
    };
  };

  // Check if a financial year is current
  const isCurrentFinancialYear = (yearStr) => {
    if (!yearStr) return false;
    return yearStr === getCurrentFinancialYear();
  };

  // Check if returns should be shown as scheduled
  const shouldShowScheduledMessage = (investment) => {
    const currentReturns = investment.currentYearReturns || 0;
    const consolidatedProfit = investment.consolidatedProfit || 0;
    const returnsOnInvestment = investment.returnsOnInvestment || 0;
    
    return currentReturns === 0 && consolidatedProfit === 0 && returnsOnInvestment === 0;
  };

  // Check if a year is in the future
  const isFutureYear = (yearStr) => {
    if (!yearStr) return false;
    const today = new Date();
    const currentYear = today.getFullYear();
    const startYear = parseInt(yearStr.split('-')[0]);
    
    return startYear > currentYear;
  };

  // -----------------------
  //  LOAD USER INVESTMENTS
  // -----------------------
  useEffect(() => {
    const all = individualSummaryContext.filter(
      (i) => i.investorId._id === id
    );

    setFullList(all);

    // Safely get years
    const years = [...new Set(all
      .map((x) => getYear(x.yearSummaryId))
      .filter(year => year !== undefined && year !== null)
    )].sort();
    
    setFinancialYears(years);

    if (all.length > 0) {
      setInvestorInfo(all[0].investorId);
    }
  }, [individualSummaryContext, id]);

  // Calculate stats based on selected FY
  useEffect(() => {
    if (!individualSummaryContext) return;

    const investorData = individualSummaryContext.filter(
      (i) => i.investorId._id === id
    );

    if (selectedFY === "ALL") {
      setFilteredList(investorData);
      const calculatedStats = calculateNetAmounts(investorData);
      setStats(calculatedStats);
      return;
    }

    // For specific financial year
    const list = investorData.filter(
      (i) => {
        const year = getYear(i.yearSummaryId);
        return year === selectedFY;
      }
    );

    setFilteredList(list);
    const calculatedStats = calculateNetAmounts(list);
    setStats(calculatedStats);
  }, [selectedFY, individualSummaryContext, id]);

  // Group investments by investId for card view
  const investmentGroups = fullList.reduce((acc, item) => {
    if (!acc[item.investId]) acc[item.investId] = [];
    acc[item.investId].push(item);
    return acc;
  }, {});

  // Get unique investment groups based on selected FY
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

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount || 0);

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

  // Format lock-in years display
  const formatLockinYears = (lockinYears) => {
    if (lockinYears === null || lockinYears === undefined) return "N/A";
    
    if (lockinYears % 1 !== 0) {
      return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
    } else {
      return `${lockinYears} Year${lockinYears !== 1 ? 's' : ''}`;
    }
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
          <ReportDownloader 
            data={filteredList}
            title={`Investment Report - ${selectedFY}`}
            columns={[
              { header: "Investment Id", key: "investId" },
              { header: "Financial Year", key: "yearSummaryId.year" },
              { header: "Investor Id", key: "investorId.customId" },
              { header: "Investor Name", key: "investorId.name" },
              { header: "Date of Investment", key: "date", type: "date" },
              { header: "Investment Amount", key: "amount" },
              { header: "Reinvested", key: "reinvested" },
              { header: "Reinvested Amount", key: "reinvestedAmount" },
              { header: "Reinvestment Description", key: "reinvestedDescription" },
              { header: "Payment Status", key: "status" },
              { header: "Paid Investment Amount", key: "paidInvestmentAmount" },
              { header: "Paid Returns Amount", key: "paidReturnsAmount" },
              { header: "Date of Agreement", key: "agreementDate", type: "date" },
              { header: "Lockin Years", key: "lockinYears"},
              { header: "Maturity Date", key: "maturityDate", type: "date"},
              { header: "Share Ratio", key: "shareRatio" },
              { header: "Current Year Returns", key: "currentYearReturns" },
              { header: "Previous Year Due Returns", key: "previousYearDueProfit" },
              { header: "Consolidated Investment Profit", key: "consolidatedProfit" },
              { header: "Returns On Investment Ratio", key: "returnsOnInvestment" },
              { header: "Description", key: "description" },
              { header: "Payment Status Note", key: "paymentStatus" },
              { header: "Action Required", key: "action" },
            ]} 
          />
          <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
        </div>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <StatsCard
          title={`Total Investment ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          // value={formatCurrency(stats.totalOriginalInvestment)}
           value={formatCurrency(stats.netInvestmentDue)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
          description="Total capital invested"
        />
        <StatsCard
          title={`Total Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          // value={formatCurrency(stats.totalOriginalReturns)}
            value={formatCurrency(stats.netReturnsDue)}
          icon={<TrendingUp className="w-5 h-5" />}
          description="Returns earned"
        />
        <StatsCard
          title={`Portfolio Value ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
               value={formatCurrency(stats.netTotalDue)}
          // value={formatCurrency(stats.totalPortfolioValue)}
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
        {/* <StatsCard
          title="Paid Investments"
          value={stats.paidInvestments}
          icon={<CheckCircle className="w-5 h-5 text-green-600" />}
          description="Investments with paid status"
        />
        <StatsCard
          title="Unpaid Investments"
          value={stats.unpaidInvestments}
          icon={<XCircle className="w-5 h-5 text-red-600" />}
          description="Investments with unpaid status"
        /> */}
        <StatsCard
                 title=" Total Investment Returned"
                 value={formatCurrency(stats.totalInvestmentPaid)}
                 icon={<ReceiptIndianRupee className="w-5 h-5" />}
                 description="Investment amount returned to investor"
               />
               <StatsCard
                 title=" Total Returns Paid"
                 value={formatCurrency(stats.totalReturnsPaid)}
                 icon={<ReceiptIndianRupee className="w-5 h-5" />}
                 description="Returns paid to investor"
               />
           
               <StatsCard
                 title="Total Amount Paid"
                 value={formatCurrency(stats.totalPaidAmount)}
                 icon={<IndianRupee className="w-5 h-5 text-green-600" />}
                description={investorInfo?.customId ==="IN00013"?"Paid to returns on 21 may 2024":"Total amount paid to investor"}
               />
               <StatsCard
                 title=" Remaining Investment "
                 value={formatCurrency(stats.netInvestmentDue)}
                 icon={<Minus className="w-5 h-5 text-amber-600" />}
                 description="Investment amount pending"
               />{}
               <StatsCard
                 title=" Remaining Returns "
                 value={formatCurrency(stats.netReturnsDue)}
                 icon={<Minus className="w-5 h-5 text-amber-600" />}
                 description="Returns amount pending"
               />
        {/* <StatsCard
          title="Total Due"
          value={formatCurrency(stats.netTotalDue)}
          icon={<Minus className="w-5 h-5 text-red-600" />}
          description="Total amount due"
        /> */}
      </div>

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
            {Object.entries(getFilteredInvestmentGroups()).map(([investId, investments]) => {
              const sortedInvestments = sortInvestmentsByYear(investments);
              const latestInvestment = sortedInvestments[sortedInvestments.length - 1];
              if (!latestInvestment) return null;
              
              const isMatured = checkIfMatured(latestInvestment.maturityDate);
              const daysRemaining = calculateDaysRemaining(latestInvestment.maturityDate);
              const hasAnyReinvestment = sortedInvestments.some(inv => getIsReinvested(inv));
              
              // Calculate totals for this investment
              const totalInvestment = latestInvestment.amount || 0;
              const totalReturns = sortedInvestments.reduce((sum, inv) => sum + (inv.consolidatedProfit || 0), 0);
              const totalPaidInvestment = sortedInvestments.reduce((sum, inv) => sum + (inv.paidInvestmentAmount || 0), 0);
              const totalPaidReturns = sortedInvestments.reduce((sum, inv) => sum + (inv.paidReturnsAmount || 0), 0);
              const hasPaidYear = sortedInvestments.some(inv => getIsPaid(inv));
              
              const netInvestment = Math.max(0, totalInvestment - totalPaidInvestment);
              const netReturns = Math.max(0, totalReturns - totalPaidReturns);
              const netTotal = netInvestment + netReturns;
              const totalCashGiven = totalPaidInvestment + totalPaidReturns;
              const totalROI = totalInvestment > 0 ? ((totalReturns / totalInvestment) * 100).toFixed(2) : 0;
              
              const allYears = sortedInvestments
                .map(inv => getYear(inv.yearSummaryId))
                .filter(year => year !== null)
                .sort((a, b) => {
                  const startYearA = parseInt(a.split('-')[0]);
                  const startYearB = parseInt(b.split('-')[0]);
                  return startYearA - startYearB;
                });
              
              const yearsList = allYears.join(", ");
              
              return (
                <Card key={investId} className="border-muted-foreground/20 hover:shadow-md transition-shadow">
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
                            
                            {/* <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              hasPaidYear 
                                ? 'bg-green-100 text-green-800 border border-green-200' 
                                : 'bg-red-100 text-red-800 border border-red-200'
                            }`}>
                              {hasPaidYear ? (

                                <>
                                  <CheckCircle className="w-3 h-3" />
                                  <span> PAID </span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3 h-3" />
                                  <span>UNPAID</span>
                                </>
                              )}
                            </div> */}
                            
                            {hasAnyReinvestment && (
                              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                                <RotateCcw className="w-3 h-3" />
                                <span>REINVESTED</span>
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
                    </div>
                  </CardHeader>
              
                  <CardContent className="space-y-4">
                    {/* Investment Summary */}
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Investment</p>
                          <p className="font-bold text-lg">{formatCurrency(totalInvestment)}</p>
                          {totalPaidInvestment > 0 && (
                            <p className="text-xs text-muted-foreground">
                              Paid: {formatCurrency(totalPaidInvestment)}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Total Returns</p>
                          <p className="font-bold text-lg text-green-600">{formatCurrency(totalReturns)}</p>
                          <p className="text-xs text-muted-foreground">ROI: {totalROI}%</p>
                          {totalPaidReturns > 0 && (
                            <p className="text-xs text-muted-foreground">
                              Paid: {formatCurrency(totalPaidReturns)}
                            </p>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Current Value</p>
                          <p className="font-bold text-lg">{formatCurrency(totalInvestment + totalReturns)}</p>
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
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="space-y-2">
                            <div>
                              <p className="text-muted-foreground mb-1">Investment Amount</p>
                              <div className="space-y-1">
                                <div className="flex justify-between items-center">
                                  <span className="text-xs">Original:</span>
                                  <span className="font-medium">{formatCurrency(totalInvestment)}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-xs text-green-600">Paid:</span>
                                  <span className="font-medium text-green-600">{formatCurrency(totalPaidInvestment)}</span>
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
                                  <span className="font-medium text-green-600">{formatCurrency(totalPaidReturns)}</span>
                                </div>
                                <div className="flex justify-between items-center border-t pt-1">
                                  <span className="text-xs font-medium">Due:</span>
                                  <span className="font-medium">{formatCurrency(netReturns)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-3 pt-3 border-t">
                          <p className="text-sm text-muted-foreground mb-2">Summary</p>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <span className="text-sm">Total Portfolio:</span>
                              <span className="font-medium">{formatCurrency(totalInvestment + totalReturns)}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-green-600">Total Paid:</span>
                              <span className="font-medium text-green-600">{formatCurrency(totalCashGiven)}</span>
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
                        const isCurrentFYYear = isCurrentFinancialYear(year);
                        const showScheduledMessage = shouldShowScheduledMessage(existingInvestment);
                        const futureYear = isFutureYear(year);
                        const yearPaid = getIsPaid(existingInvestment);
                        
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
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    <RotateCcw className="w-2.5 h-2.5" />
                                    <span>Reinvested</span>
                                  </span>
                                )}
                                {yearPaid && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                    <CheckCircle className="w-2.5 h-2.5" />
                                    <span>Paid</span>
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
                              
                              {/* Year Payment Status */}
                              {yearPaid && existingInvestment && (
                                <div className="mt-2 pt-2 border-t border-green-100">
                                  <div className="flex items-center gap-2 mb-1">
                                    <CreditCard className="w-3 h-3 text-green-600" />
                                    <p className="text-xs text-green-700 dark:text-green-300 font-medium">Payment for this year</p>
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
                                    <p className="text-xs text-blue-600 dark:text-blue-400 truncate">
                                      {existingInvestment.reinvestedDescription}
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
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Investment Date:</span>
                        <span className="font-medium text-foreground"> {formatDate(latestInvestment?.date)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Agreement Date:</span>
                        <span className="font-medium text-foreground"> {formatDate(latestInvestment?.agreementDate)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Lock-in Period:</span>
                        <span className="font-medium text-foreground"> {formatLockinYears(latestInvestment?.lockinYears)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Maturity Date:</span>
                        <span className="font-medium text-foreground"> {formatDate(latestInvestment?.maturityDate)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Share Ratio:</span>
                        <span className="font-medium text-foreground"> {latestInvestment.shareRatio} % </span>
                      </div>
                      
                      {!isMatured && latestInvestment?.maturityDate && (
                        <div className="flex items-center gap-2 text-green-600">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{daysRemaining} days remaining</span>
                        </div>
                      )}
                      
                      <div className="flex items-start gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4 mt-1" />
                        <div className="flex-1">
                          <span>Action Required:</span>
                          <div className="mt-1 text-sm font-medium text-foreground">
                            {latestInvestment.action || "No action specified"}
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
            
            const chartData = validInvestments.map((x) => ({
              year: getYear(x.yearSummaryId),
              investment: x.amount || 0,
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