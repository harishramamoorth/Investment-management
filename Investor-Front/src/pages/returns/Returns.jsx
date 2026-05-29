// import React, { useState, useMemo, useEffect } from "react";
// import { useData } from "@/context/DataContext";
// import DataTable from "@/components/Table/DataTable";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
// import {
//   Search, Calendar, TrendingUp, IndianRupee, BarChart3,
//   Info, ChevronDown, ChevronUp, Users, ArrowUpDown, CheckCircle, XCircle,
//   RefreshCw
// } from "lucide-react";
// import { StatsCard } from "@/components/dashboard/StatsCard";
// import { useNavigate } from "react-router-dom";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
// } from "@/components/ui/dialog";
// import API from "@/axios";

// // ---------- Helpers ----------
// const formatCurrency = (amount) =>
//   new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 }).format(amount || 0);
// const formatDate = (date) => date ? new Date(date).toLocaleDateString() : "N/A";
// const getYear = (summary) => summary?.year || "Unknown";
// const checkBoolean = (val) => val === true || val === "true" || val === "Yes" || val === 1;
// const checkIfMatured = (maturityDate) => maturityDate && new Date(maturityDate) < new Date();

// // calculateNetAmounts – uses currentYearReturns (auto cumulative)
// const calculateNetAmounts = (investments) => {
//   const investmentMap = {};
//   investments.forEach(inv => {
//     const investId = inv.investId;
//     if (!investmentMap[investId]) {
//       investmentMap[investId] = {
//         initialInvestment: 0,
//         reinvestedToPrincipal: 0,
//         reinvestedNotAdded: 0,
//         totalProfit: 0,
//         paidInv: 0,
//         paidRet: 0,
//         paidRetActual: 0,
//         maturityDate: inv.maturityDate,
//         reinvested: false,
//         hasPaid: false
//       };
//     }
//     const isReinvested = checkBoolean(inv.reinvested);
//     const currentAmount = Number(inv.amount) || 0;
//     if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
//       investmentMap[investId].initialInvestment = currentAmount;
//     }
//   });
//   investments.forEach(inv => {
//     const investId = inv.investId;
//     const isReinvested = checkBoolean(inv.reinvested);
//     const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
//     const rAmount = Number(inv.reinvestedAmount) || 0;
//     if (isReinvested) {
//       investmentMap[investId].reinvested = true;
//       if (shouldAddToPrincipal) investmentMap[investId].reinvestedToPrincipal += rAmount;
//       else investmentMap[investId].reinvestedNotAdded += rAmount;
//     }
//     investmentMap[investId].totalProfit += (Number(inv.currentYearReturns) || 0);
//     const isPaid = checkBoolean(inv.status);
//     const shouldDeduct = checkBoolean(inv.deductFromTotal);
//     const showReturnsOnDashboard = inv.showOnDashboard !== false;
//     if (isPaid && (shouldDeduct === true || inv.deductFromTotal === undefined)) {
//       investmentMap[investId].paidInv += (Number(inv.paidInvestmentAmount) || 0);
//       const pRet = (Number(inv.paidReturnsAmount) || 0);
//       investmentMap[investId].paidRetActual += pRet;
//       if (showReturnsOnDashboard) investmentMap[investId].paidRet += pRet;
//     }
//     if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
//       investmentMap[investId].maturityDate = inv.maturityDate;
//     }
//   });
//   let tInv = 0, tRet = 0, tPInv = 0, tPRet = 0, tPRetActual = 0;
//   let active = 0, matured = 0, reinvestedCount = 0;
//   for (const item of Object.values(investmentMap)) {
//     tInv += (item.initialInvestment + item.reinvestedToPrincipal);
//     tRet += item.totalProfit;
//     tPInv += item.paidInv;
//     tPRet += item.paidRet;
//     tPRetActual += item.paidRetActual;
//     if (item.reinvested) reinvestedCount++;
//     if (checkIfMatured(item.maturityDate)) matured++;
//     else active++;
//   }
//   return {
//     totalOriginalInvestment: tInv,
//     totalOriginalReturns: tRet,
//     totalInvestmentPaid: tPInv,
//     totalReturnsPaid: tPRet,
//     netInvestmentDue: Math.max(0, tInv - tPInv),
//     netReturnsDue: Math.max(0, tRet - tPRetActual),
//     netTotalDue: Math.max(0, tInv - tPInv) + Math.max(0, tRet - tPRetActual),
//     totalPortfolioValue: tInv + tRet,
//     totalPaidAmount: tPInv + tPRet,
//     activeInvestments: active,
//     maturedInvestments: matured,
//     reinvestedInvestments: reinvestedCount,
//   };
// };

// const useDebounce = (value, delay) => {
//   const [debouncedValue, setDebouncedValue] = useState(value);
//   useEffect(() => {
//     const handler = setTimeout(() => setDebouncedValue(value), delay);
//     return () => clearTimeout(handler);
//   }, [value, delay]);
//   return debouncedValue;
// };

// function Returns() {
//   const { individualSummaryContext, summaryContext } = useData();
//   const navigate = useNavigate();
//   const [view, setView] = useState("card");
//   const [searchInput, setSearchInput] = useState("");
//   const [selectedYear, setSelectedYear] = useState("ALL");
//   const [expandedInvestor, setExpandedInvestor] = useState(null);
//   const [showFormulaDialog, setShowFormulaDialog] = useState(false);
//   const [showCalcModal, setShowCalcModal] = useState(false);
//   const [selectedCalc, setSelectedCalc] = useState(null);
//   const [sortBy, setSortBy] = useState("name");
//   const [sortOrder, setSortOrder] = useState("asc");
//   const [refreshing, setRefreshing] = useState(false);
//   const debouncedSearch = useDebounce(searchInput, 300);

//   // Years with profit OR investments
//   const fiscalYears = useMemo(() => {
//     const years = summaryContext
//       .filter(s => (s.netProfitAfterTax || 0) > 0 || individualSummaryContext.some(item => getYear(item.yearSummaryId) === s.year))
//       .map(s => s.year)
//       .filter(Boolean);
//     return [...new Set(years)].sort((a, b) => {
//       const sa = a.split('-')[0] || '0';
//       const sb = b.split('-')[0] || '0';
//       return parseInt(sb) - parseInt(sa);
//     });
//   }, [summaryContext, individualSummaryContext]);

//   const computeDaysActive = (inv, fyDates) => {
//     const fyStart = fyDates.start, fyEnd = fyDates.end;
//     const start = inv.agreementDate || inv.date;
//     if (!start) return 0;
//     const effectiveStart = new Date(Math.max(start, fyStart));
//     const effectiveEnd = inv.maturityDate ? new Date(Math.min(inv.maturityDate, fyEnd)) : fyEnd;
//     if (effectiveEnd <= effectiveStart) return 0;
//     return Math.ceil((effectiveEnd - effectiveStart) / (1000 * 60 * 60 * 24));
//   };

//   // Group by investor – using auto returns only
//   const groupedByInvestor = useMemo(() => {
//     const investorMap = new Map();
//     individualSummaryContext.forEach((item) => {
//       const investor = item.investorId;
//       if (!investor) return;
//       const id = investor._id;
//       if (!investorMap.has(id)) {
//         investorMap.set(id, {
//           investorId: id,
//           name: investor.name,
//           customId: investor.customId,
//           email: investor.email,
//           phone: investor.phone,
//           allRecords: [],
//         });
//       }
//       investorMap.get(id).allRecords.push(item);
//     });

//     const result = [];
//     for (const investor of investorMap.values()) {
//       const net = calculateNetAmounts(investor.allRecords);
//       const totalInvested = net.totalOriginalInvestment;
//       let totalAutoReturns = investor.allRecords.reduce((sum, r) => sum + (r.currentYearReturns || 0), 0);

//       let filteredRecords = investor.allRecords;
//       if (selectedYear !== "ALL") {
//         filteredRecords = investor.allRecords.filter(r => getYear(r.yearSummaryId) === selectedYear);
//         totalAutoReturns = filteredRecords.reduce((sum, r) => sum + (r.currentYearReturns || 0), 0);
//       }

//       const byInvestId = new Map();
//       for (const rec of filteredRecords) {
//         const invId = rec.investId || rec._id;
//         if (!byInvestId.has(invId)) byInvestId.set(invId, []);
//         byInvestId.get(invId).push(rec);
//       }

//       const investmentsList = [];
//       let activeCount = 0, maturedCount = 0;
//       for (const [invId, records] of byInvestId.entries()) {
//         const sorted = [...records].sort((a, b) => {
//           const ya = getYear(a.yearSummaryId);
//           const yb = getYear(b.yearSummaryId);
//           const sa = ya.split('-')[0] || '0';
//           const sb = yb.split('-')[0] || '0';
//           return parseInt(sa) - parseInt(sb);
//         });
//         let initialInvestment = 0;
//         let reinvestedToPrincipal = 0;
//         let totalAuto = 0;
//         const nonReinvested = sorted.find(r => !checkBoolean(r.reinvested));
//         if (nonReinvested) initialInvestment = nonReinvested.amount || 0;
//         else initialInvestment = Math.min(...sorted.map(r => r.amount || 0).filter(a => a > 0), 0);
//         for (const rec of sorted) {
//           if (checkBoolean(rec.reinvested) && checkBoolean(rec.addToPrincipal)) reinvestedToPrincipal += rec.reinvestedAmount || 0;
//           totalAuto += rec.currentYearReturns || 0;
//         }
//         const totalInvForCard = initialInvestment + reinvestedToPrincipal;
//         const roiCard = initialInvestment ? ((totalAuto / initialInvestment) * 100).toFixed(2) : 0;
//         const latest = sorted[sorted.length - 1];
//         const isMatured = checkIfMatured(latest.maturityDate);
//         if (isMatured) maturedCount++;
//         else activeCount++;
//         investmentsList.push({
//           investId: invId,
//           totalInvested: totalInvForCard,
//           totalAutoReturns: totalAuto,
//           roi: roiCard,
//           isMatured,
//           fiscalYears: sorted.map(r => {
//             const summary = summaryContext.find(s => s._id === r.yearSummaryId);
//             const fyStart = summary?.fyStartDate ? new Date(summary.fyStartDate) : null;
//             const fyEnd = summary?.fyEndDate ? new Date(summary.fyEndDate) : null;
//             let daysActive = 0;
//             let totalDaysFY = 365;
//             if (fyStart && fyEnd) {
//               daysActive = computeDaysActive(r, { start: fyStart, end: fyEnd });
//               totalDaysFY = Math.round((fyEnd - fyStart) / (1000*60*60*24));
//             }
//             const annualRate = summary?.annualProfitRate || 0;
//             return {
//               year: getYear(r.yearSummaryId),
//               amount: r.amount,
//               autoReturn: r.currentYearReturns,
//               shareRatio: r.shareRatio,
//               agreementDate: r.agreementDate,
//               maturityDate: r.maturityDate,
//               reinvested: checkBoolean(r.reinvested),
//               addToPrincipal: checkBoolean(r.addToPrincipal),
//               reinvestedAmount: r.reinvestedAmount,
//               daysActive,
//               totalDays: totalDaysFY,
//               annualRate,
//             };
//           }),
//         });
//       }

//       result.push({
//         ...investor,
//         totalInvested,
//         totalAutoReturns,
//         roi: totalInvested ? ((totalAutoReturns / totalInvested) * 100).toFixed(2) : 0,
//         activeCount,
//         maturedCount,
//         investments: investmentsList,
//         allRecords: filteredRecords,
//       });
//     }
//     return result;
//   }, [individualSummaryContext, summaryContext, selectedYear]);

//   const filteredInvestors = useMemo(() => {
//     if (!debouncedSearch) return groupedByInvestor;
//     const search = debouncedSearch.toLowerCase();
//     return groupedByInvestor.filter((investor) => {
//       if (investor.name.toLowerCase().includes(search)) return true;
//       return investor.investments.some(inv =>
//         inv.investId.toLowerCase().includes(search) ||
//         inv.fiscalYears.some(fy => fy.year.toLowerCase().includes(search))
//       );
//     });
//   }, [groupedByInvestor, debouncedSearch]);

//   const sortedInvestors = useMemo(() => {
//     const sorted = [...filteredInvestors];
//     sorted.sort((a, b) => {
//       let va = 0, vb = 0;
//       switch (sortBy) {
//         case "name": va = a.name.toLowerCase(); vb = b.name.toLowerCase(); break;
//         case "invested": va = a.totalInvested; vb = b.totalInvested; break;
//         case "roi": va = parseFloat(a.roi); vb = parseFloat(b.roi); break;
//         default: va = a.name; vb = b.name;
//       }
//       if (va < vb) return sortOrder === "asc" ? -1 : 1;
//       if (va > vb) return sortOrder === "asc" ? 1 : -1;
//       return 0;
//     });
//     return sorted;
//   }, [filteredInvestors, sortBy, sortOrder]);

//   const stats = useMemo(() => {
//     let tInv = 0, tAuto = 0, tActive = 0, tMatured = 0;
//     for (const inv of filteredInvestors) {
//       tInv += inv.totalInvested;
//       tAuto += inv.totalAutoReturns;
//       tActive += inv.activeCount;
//       tMatured += inv.maturedCount;
//     }
//     return {
//       totalInvested: tInv,
//       totalAutoReturns: tAuto,
//       portfolioValue: tInv + tAuto,
//       roi: tInv ? ((tAuto / tInv) * 100).toFixed(2) : 0,
//       investorCount: filteredInvestors.length,
//       activeCount: tActive,
//       maturedCount: tMatured,
//     };
//   }, [filteredInvestors]);

//   const flatData = useMemo(() => {
//     const rows = [];
//     for (const inv of filteredInvestors) {
//       for (const invDetail of inv.investments) {
//         for (const fy of invDetail.fiscalYears) {
//           rows.push({
//             investorName: inv.name,
//             investmentId: invDetail.investId,
//             fiscalYear: fy.year,
//             amount: fy.amount,
//             autoReturn: fy.autoReturn,
//             shareRatio: fy.shareRatio,
//             agreementDate: fy.agreementDate,
//             maturityDate: fy.maturityDate,
//             breakdown: fy,
//           });
//         }
//       }
//     }
//     return rows;
//   }, [filteredInvestors]);

//   const columns = [
//     { accessorKey: "investorName", header: "Investor" },
//     { accessorKey: "investmentId", header: "Investment ID" },
//     { accessorKey: "fiscalYear", header: "Fiscal Year" },
//     { accessorKey: "amount", header: "Principal (₹)", cell: ({ getValue }) => formatCurrency(getValue()) },
//     { accessorKey: "autoReturn", header: "Return (₹)", cell: ({ getValue, row }) => (
//       <span className="cursor-pointer text-blue-600 hover:underline" onClick={() => {
//         const rowData = row.original;
//         setSelectedCalc({
//           investorName: rowData.investorName,
//           investId: rowData.investmentId,
//           fiscalYear: rowData.fiscalYear,
//           breakdown: rowData.breakdown,
//         });
//         setShowCalcModal(true);
//       }}>
//         {formatCurrency(getValue())}
//       </span>
//     ) },
//     { accessorKey: "shareRatio", header: "Share %", cell: ({ getValue }) => `${getValue()}%` },
//   ];

//   const getInitials = (name) => name.split(" ").map(n => n[0]).join("").toUpperCase();
//   const toggleSort = (field) => {
//     if (sortBy === field) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
//     else { setSortBy(field); setSortOrder("asc"); }
//   };
//   const expandAll = () => setExpandedInvestor(expandedInvestor === "ALL" ? null : "ALL");
//   const isExpanded = (id) => expandedInvestor === "ALL" || expandedInvestor === id;

//   const handleRefreshAll = async () => {
//     setRefreshing(true);
//     try {
//       const res = await API.post('/api/returns/recalc-all');
//       if (res.data.success) {
//         alert('✅ Auto returns recalculated (cumulative)');
//         window.location.reload();
//       } else {
//         alert('❌ Failed: ' + (res.data.error || 'Unknown error'));
//       }
//     } catch (err) {
//       console.error(err);
//       alert('❌ Error recalculating returns');
//     } finally {
//       setRefreshing(false);
//     }
//   };

//   return (
//     <div className="space-y-6 px-4 md:px-6">
//       <div className="sticky top-12 z-50 flex flex-wrap justify-between items-center border-b bg-card/80 backdrop-blur-sm p-4 gap-3 rounded-t-xl">
//         <div className="flex flex-wrap gap-3 flex-1">
//           <div className="relative w-full md:w-80">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input placeholder="Search by investor, ID, year..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} className="pl-9" />
//           </div>
//           <select
//             className="border rounded-md px-3 py-2 bg-background text-sm"
//             value={selectedYear}
//             onChange={(e) => setSelectedYear(e.target.value)}
//           >
//             <option value="ALL">📅 All Years</option>
//             {fiscalYears.map(year => (
//               <option key={year} value={year}>{year}</option>
//             ))}
//           </select>
//         </div>
//         <div className="flex items-center gap-2">
//           <Button variant="outline" size="sm" onClick={handleRefreshAll} disabled={refreshing}>
//             <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
//             {refreshing ? 'Recalculating...' : 'Refresh Auto'}
//           </Button>
//           <Button variant="outline" size="sm" onClick={() => setShowFormulaDialog(true)}>
//             <Info className="h-4 w-4 mr-1" /> Formula
//           </Button>
//           <ViewToggleSwitch currentView={view} onToggle={setView} />
//         </div>
//       </div>

//       <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 pt-16">
//         <StatsCard title="Total Invested" value={formatCurrency(stats.totalInvested)} icon={<IndianRupee />} />
//         <StatsCard title="Auto Returns (cumulative)" value={formatCurrency(stats.totalAutoReturns)} icon={<TrendingUp />} />
//         <StatsCard title="Portfolio Value" value={formatCurrency(stats.portfolioValue)} icon={<IndianRupee />} />
//         <StatsCard title="ROI" value={`${stats.roi}%`} icon={<BarChart3 />} />
//         <StatsCard title="Investors" value={stats.investorCount} icon={<Users />} />
//         <StatsCard title="Active" value={stats.activeCount} icon={<CheckCircle className="text-green-500" />} />
//         <StatsCard title="Matured" value={stats.maturedCount} icon={<XCircle className="text-red-500" />} />
//       </div>

//       {view === "card" && (
//         <div className="flex items-center gap-4 flex-wrap mb-2">
//           <span className="text-sm font-medium">Sort by:</span>
//           <Button variant="ghost" size="sm" onClick={() => toggleSort("name")}>Name {sortBy === "name" && <ArrowUpDown size={14} />}</Button>
//           <Button variant="ghost" size="sm" onClick={() => toggleSort("invested")}>Invested {sortBy === "invested" && <ArrowUpDown size={14} />}</Button>
//           <Button variant="ghost" size="sm" onClick={() => toggleSort("roi")}>ROI {sortBy === "roi" && <ArrowUpDown size={14} />}</Button>
//         </div>
//       )}

//       {view === "table" && <DataTable data={flatData} columns={columns} globalFilter={searchInput} onGlobalFilterChange={setSearchInput} />}

//       {view === "card" && (
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//           {sortedInvestors.map((investor) => (
//             <Card key={investor.investorId} className="transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col overflow-hidden">
//               <CardHeader className="pb-2 bg-gradient-to-r from-muted/20 to-background">
//                 <div className="flex items-start gap-4">
//                   <Avatar className="h-12 w-12 border-2 border-primary/20">
//                     <AvatarImage src="AnonymousImage.jpg" alt={investor.name} />
//                     <AvatarFallback className="bg-primary text-primary-foreground">{getInitials(investor.name)}</AvatarFallback>
//                   </Avatar>
//                   <div className="flex-1 min-w-0">
//                     <CardTitle className="text-lg truncate">{investor.name}</CardTitle>
//                     <p className="text-xs text-muted-foreground">{investor.customId}</p>
//                   </div>
//                   <Button variant="ghost" size="sm" onClick={() => setExpandedInvestor(isExpanded(investor.investorId) ? null : investor.investorId)}>
//                     {isExpanded(investor.investorId) ? <ChevronUp /> : <ChevronDown />}
//                   </Button>
//                 </div>
//               </CardHeader>
//               <CardContent className="space-y-3 pt-4 flex-1">
//                 <div className="grid grid-cols-3 gap-2 text-sm p-2 bg-muted/30 rounded-lg">
//                   <div><span className="text-muted-foreground text-xs">Invested</span><br/><span className="font-bold">{formatCurrency(investor.totalInvested)}</span></div>
//                   <div><span className="text-muted-foreground text-xs">Auto Returns</span><br/><span className="font-bold text-green-600">{formatCurrency(investor.totalAutoReturns)}</span></div>
//                   <div><span className="text-muted-foreground text-xs">ROI</span><br/><span className="font-bold">{investor.roi}%</span></div>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-1.5"><div className="bg-green-600 h-1.5 rounded-full" style={{ width: `${Math.min(parseFloat(investor.roi), 100)}%` }} /></div>
//                 <div className="flex gap-3 text-xs">
//                   <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-green-500" /> {investor.activeCount} Active</span>
//                   <span className="flex items-center gap-1"><XCircle className="w-3 h-3 text-red-500" /> {investor.maturedCount} Matured</span>
//                 </div>
//                 {isExpanded(investor.investorId) && (
//                   <div className="mt-2 space-y-2 max-h-96 overflow-y-auto pr-1">
//                     <h4 className="text-sm font-semibold sticky top-0 bg-background py-1">Investments</h4>
//                     {investor.investments.map((inv, idx) => (
//                       <div key={idx} className="border rounded-lg p-3 bg-card shadow-sm">
//                         <div className="flex justify-between items-center">
//                           <span className="font-mono text-sm font-bold">{inv.investId}</span>
//                           <span className="text-green-600 font-semibold">{formatCurrency(inv.totalAutoReturns)}</span>
//                         </div>
//                         <div className="text-xs text-muted-foreground grid grid-cols-2 gap-1 mt-1">
//                           <span>Total Inv: {formatCurrency(inv.totalInvested)}</span>
//                           <span>ROI: {inv.roi}%</span>
//                           <span>{inv.isMatured ? "Matured" : "Active"}</span>
//                         </div>
//                         <div className="mt-2 space-y-1">
//                           {inv.fiscalYears.map((fy, i) => (
//                             <div key={i} className="border-t pt-1 text-xs">
//                               <div className="flex justify-between">
//                                 <span className="font-mono">{fy.year}</span>
//                                 <span
//                                   className="text-green-600 cursor-pointer hover:underline"
//                                   onClick={() => {
//                                     setSelectedCalc({
//                                       investorName: investor.name,
//                                       investId: inv.investId,
//                                       fiscalYear: fy.year,
//                                       breakdown: fy,
//                                     });
//                                     setShowCalcModal(true);
//                                   }}
//                                 >
//                                   {formatCurrency(fy.autoReturn)}
//                                 </span>
//                               </div>
//                               <div className="flex justify-between text-muted-foreground">
//                                 <span>Principal: {formatCurrency(fy.amount)}</span>
//                                 <span>Share: {fy.shareRatio}%</span>
//                               </div>
//                               {fy.reinvested && fy.addToPrincipal && <div className="text-blue-500 text-[10px]">+{formatCurrency(fy.reinvestedAmount)} to principal</div>}
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     ))}
//                     <Button variant="outline" size="sm" className="w-full mt-2" onClick={() => navigate(`/returns/investor/${investor.investorId}`)}>View Full Details</Button>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}

//       {/* Calculation Modal */}
//       <Dialog open={showCalcModal} onOpenChange={setShowCalcModal}>
//         <DialogContent className="max-w-2xl">
//           <DialogHeader>
//             <DialogTitle>Return Calculation Breakdown</DialogTitle>
//             <DialogDescription>Simple ROI formula – cumulative over years</DialogDescription>
//           </DialogHeader>
//           {selectedCalc && (
//             <div className="space-y-4 text-sm">
//               <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
//                 <div><strong>Investor:</strong> {selectedCalc.investorName}</div>
//                 <div><strong>Investment ID:</strong> {selectedCalc.investId}</div>
//                 <div><strong>Fiscal Year:</strong> {selectedCalc.fiscalYear}</div>
//                 <div><strong>Principal (this FY):</strong> {formatCurrency(selectedCalc.breakdown.amount)}</div>
//                 <div><strong>Annual Profit Rate:</strong> {selectedCalc.breakdown.annualRate}%</div>
//                 <div><strong>Days Active:</strong> {selectedCalc.breakdown.daysActive} / {selectedCalc.breakdown.totalDays}</div>
//               </div>
//               <div className="bg-blue-50 p-4 rounded-lg space-y-2">
//                 <h4 className="font-semibold">Formula</h4>
//                 <p>Return = Principal × (AnnualRate / 100) × (DaysActive / TotalDays)</p>
//                 <p><strong>Displayed return (cumulative)</strong> = {formatCurrency(selectedCalc.breakdown.autoReturn)}</p>
//               </div>
//             </div>
//           )}
//           <Button onClick={() => setShowCalcModal(false)}>Close</Button>
//         </DialogContent>
//       </Dialog>

//       <Dialog open={showFormulaDialog} onOpenChange={setShowFormulaDialog}>
//         <DialogContent className="max-w-2xl">
//           <DialogHeader><DialogTitle>Simple ROI Cumulative Formula</DialogTitle></DialogHeader>
//           <div className="space-y-3 text-sm bg-gray-50 p-4 rounded-lg">
//             <p><strong>Yearly Return = Principal × (AnnualProfitRate / 100) × (DaysActive / 365)</strong></p>
//             <p><strong>Auto Return (cumulative) = sum of yearly returns over all fiscal years</strong></p>
//             <p className="text-xs text-muted-foreground">AnnualProfitRate is set per fiscal year (e.g., 19.22% for 2024‑2025).</p>
//           </div>
//           <Button onClick={() => setShowFormulaDialog(false)}>Close</Button>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

// export default Returns;
// import React, { useState, useMemo, useEffect } from "react";
// import { useData } from "@/context/DataContext";
// import DataTable from "@/components/Table/DataTable";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
// import {
//   Search, TrendingUp, IndianRupee, BarChart3,
//   Info, ChevronDown, ChevronUp, Users, ArrowUpDown, CheckCircle, XCircle,
//   RefreshCw
// } from "lucide-react";
// import { StatsCard } from "@/components/dashboard/StatsCard";
// import { useNavigate } from "react-router-dom";
// import {
//   Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
// } from "@/components/ui/dialog";
// import API from "@/axios";

// // ---------- Helpers ----------
// const formatCurrency = (amount) =>
//   new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 }).format(amount || 0);
// const formatDate = (date) => date ? new Date(date).toLocaleDateString() : "N/A";
// const getYear = (summary) => summary?.year || "Unknown";
// const checkBoolean = (val) => val === true || val === "true" || val === "Yes" || val === 1;
// const checkIfMatured = (maturityDate) => maturityDate && new Date(maturityDate) < new Date();

// // calculateNetAmounts – keeps manual returns for net calculation if needed
// const calculateNetAmounts = (investments) => {
//   const investmentMap = {};
//   investments.forEach(inv => {
//     const investId = inv.investId;
//     if (!investmentMap[investId]) {
//       investmentMap[investId] = {
//         initialInvestment: 0,
//         reinvestedToPrincipal: 0,
//         reinvestedNotAdded: 0,
//         totalProfit: 0,
//         paidInv: 0,
//         paidRet: 0,
//         paidRetActual: 0,
//         maturityDate: inv.maturityDate,
//         reinvested: false,
//         hasPaid: false
//       };
//     }
//     const isReinvested = checkBoolean(inv.reinvested);
//     const currentAmount = Number(inv.amount) || 0;
//     if (!isReinvested && currentAmount > investmentMap[investId].initialInvestment) {
//       investmentMap[investId].initialInvestment = currentAmount;
//     }
//   });
//   investments.forEach(inv => {
//     const investId = inv.investId;
//     const isReinvested = checkBoolean(inv.reinvested);
//     const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
//     const rAmount = Number(inv.reinvestedAmount) || 0;
//     if (isReinvested) {
//       investmentMap[investId].reinvested = true;
//       if (shouldAddToPrincipal) investmentMap[investId].reinvestedToPrincipal += rAmount;
//       else investmentMap[investId].reinvestedNotAdded += rAmount;
//     }
    
//     // We can use manual here for original functionality
//     investmentMap[investId].totalProfit += (Number(inv.currentYearReturns) || 0);
    
//     const isPaid = checkBoolean(inv.status);
//     const shouldDeduct = checkBoolean(inv.deductFromTotal);
//     const showReturnsOnDashboard = inv.showOnDashboard !== false;
    
//     if (isPaid && (shouldDeduct === true || inv.deductFromTotal === undefined)) {
//       investmentMap[investId].paidInv += (Number(inv.paidInvestmentAmount) || 0);
//       const pRet = (Number(inv.paidReturnsAmount) || 0);
//       investmentMap[investId].paidRetActual += pRet;
//       if (showReturnsOnDashboard) investmentMap[investId].paidRet += pRet;
//     }
    
//     if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
//       investmentMap[investId].maturityDate = inv.maturityDate;
//     }
//   });
//   let tInv = 0, tRet = 0, tPInv = 0, tPRet = 0, tPRetActual = 0;
//   let active = 0, matured = 0, reinvestedCount = 0;
//   for (const item of Object.values(investmentMap)) {
//     tInv += (item.initialInvestment + item.reinvestedToPrincipal);
//     tRet += item.totalProfit;
//     tPInv += item.paidInv;
//     tPRet += item.paidRet;
//     tPRetActual += item.paidRetActual;
//     if (item.reinvested) reinvestedCount++;
//     if (checkIfMatured(item.maturityDate)) matured++;
//     else active++;
//   }
//   return {
//     totalOriginalInvestment: tInv,
//     totalOriginalReturns: tRet,
//     totalInvestmentPaid: tPInv,
//     totalReturnsPaid: tPRet,
//     netInvestmentDue: Math.max(0, tInv - tPInv),
//     netReturnsDue: Math.max(0, tRet - tPRetActual),
//     netTotalDue: Math.max(0, tInv - tPInv) + Math.max(0, tRet - tPRetActual),
//     totalPortfolioValue: tInv + tRet,
//     totalPaidAmount: tPInv + tPRet,
//     activeInvestments: active,
//     maturedInvestments: matured,
//     reinvestedInvestments: reinvestedCount,
//   };
// };

// const useDebounce = (value, delay) => {
//   const [debouncedValue, setDebouncedValue] = useState(value);
//   useEffect(() => {
//     const handler = setTimeout(() => setDebouncedValue(value), delay);
//     return () => clearTimeout(handler);
//   }, [value, delay]);
//   return debouncedValue;
// };

// function Returns() {
//   const { individualSummaryContext, summaryContext } = useData();
//   const navigate = useNavigate();
//   const [view, setView] = useState("card");
//   const [searchInput, setSearchInput] = useState("");
//   const [selectedYear, setSelectedYear] = useState("ALL");
//   const [expandedInvestor, setExpandedInvestor] = useState(null);
//   const [showFormulaDialog, setShowFormulaDialog] = useState(false);
//   const [showCalcModal, setShowCalcModal] = useState(false);
//   const [selectedCalc, setSelectedCalc] = useState(null);
//   const [sortBy, setSortBy] = useState("name");
//   const [sortOrder, setSortOrder] = useState("asc");
//   const [refreshing, setRefreshing] = useState(false);
//   const debouncedSearch = useDebounce(searchInput, 300);

//   const fiscalYears = useMemo(() => {
//     const years = summaryContext
//       .filter(s => (s.netProfitAfterTax || 0) > 0 || individualSummaryContext.some(item => getYear(item.yearSummaryId) === s.year))
//       .map(s => s.year)
//       .filter(Boolean);
//     return [...new Set(years)].sort((a, b) => {
//       const sa = a.split('-')[0] || '0';
//       const sb = b.split('-')[0] || '0';
//       return parseInt(sb) - parseInt(sa);
//     });
//   }, [summaryContext, individualSummaryContext]);

//   const computeDaysActive = (inv, fyDates) => {
//     const fyStart = fyDates.start, fyEnd = fyDates.end;
//     const start = inv.agreementDate || inv.date;
//     if (!start) return 0;
//     const effectiveStart = new Date(Math.max(new Date(start).getTime(), fyStart.getTime()));
//     const effectiveEnd = inv.maturityDate ? new Date(Math.min(new Date(inv.maturityDate).getTime(), fyEnd.getTime())) : fyEnd;
//     if (effectiveEnd <= effectiveStart) return 0;
//     return Math.ceil((effectiveEnd - effectiveStart) / (1000 * 60 * 60 * 24));
//   };

//   const groupedByInvestor = useMemo(() => {
//     const investorMap = new Map();
//     individualSummaryContext.forEach((item) => {
//       const investor = item.investorId;
//       if (!investor) return;
//       const id = investor._id;
//       if (!investorMap.has(id)) {
//         investorMap.set(id, {
//           investorId: id,
//           name: investor.name,
//           customId: investor.customId,
//           email: investor.email,
//           phone: investor.phone,
//           allRecords: [],
//         });
//       }
//       investorMap.get(id).allRecords.push(item);
//     });

//     const result = [];
//     for (const investor of investorMap.values()) {
//       const net = calculateNetAmounts(investor.allRecords);
//       const totalInvested = net.totalOriginalInvestment;
//       let totalAutoReturns = investor.allRecords.reduce((sum, r) => sum + (Number(r.autoCalculatedReturn) || 0), 0);

//       let filteredRecords = investor.allRecords;
//       if (selectedYear !== "ALL") {
//         filteredRecords = investor.allRecords.filter(r => getYear(r.yearSummaryId) === selectedYear);
//         totalAutoReturns = filteredRecords.reduce((sum, r) => sum + (Number(r.autoCalculatedReturn) || 0), 0);
//       }

//       const byInvestId = new Map();
//       for (const rec of filteredRecords) {
//         const invId = rec.investId || rec._id;
//         if (!byInvestId.has(invId)) byInvestId.set(invId, []);
//         byInvestId.get(invId).push(rec);
//       }

//       const investmentsList = [];
//       let activeCount = 0, maturedCount = 0;
//       for (const [invId, records] of byInvestId.entries()) {
//         const sorted = [...records].sort((a, b) => {
//           const ya = getYear(a.yearSummaryId);
//           const yb = getYear(b.yearSummaryId);
//           const sa = ya.split('-')[0] || '0';
//           const sb = yb.split('-')[0] || '0';
//           return parseInt(sa) - parseInt(sb);
//         });
        
//         let initialInvestment = 0;
//         let reinvestedToPrincipal = 0;
//         let totalAuto = 0;
        
//         // ✅ BUG FIX: Prevent Math.min from returning 0 erroneously
//         const nonReinvested = sorted.find(r => !checkBoolean(r.reinvested));
//         if (nonReinvested) {
//           initialInvestment = Number(nonReinvested.amount) || 0;
//         } else if (sorted.length > 0) {
//           const validAmounts = sorted.map(r => Number(r.amount) || 0).filter(a => a > 0);
//           initialInvestment = validAmounts.length > 0 ? Math.min(...validAmounts) : 0;
//         }

//         for (const rec of sorted) {
//           if (checkBoolean(rec.reinvested) && checkBoolean(rec.addToPrincipal)) {
//              reinvestedToPrincipal += Number(rec.reinvestedAmount) || 0;
//           }
//           totalAuto += Number(rec.autoCalculatedReturn) || 0;
//         }
        
//         const totalInvForCard = initialInvestment + reinvestedToPrincipal;
//         const roiCard = totalInvForCard > 0 ? ((totalAuto / totalInvForCard) * 100).toFixed(2) : 0;
//         const latest = sorted[sorted.length - 1];
//         const isMatured = checkIfMatured(latest.maturityDate);
        
//         if (isMatured) maturedCount++;
//         else activeCount++;
        
//         investmentsList.push({
//           investId: invId,
//           totalInvested: totalInvForCard,
//           totalAutoReturns: totalAuto,
//           roi: roiCard,
//           isMatured,
//           fiscalYears: sorted.map(r => {
//             const summary = summaryContext.find(s => s._id === r.yearSummaryId);
//             const fyStart = summary?.fyStartDate ? new Date(summary.fyStartDate) : null;
//             const fyEnd = summary?.fyEndDate ? new Date(summary.fyEndDate) : null;
//             let daysActive = 0;
//             let totalDaysFY = 365;
//             if (fyStart && fyEnd) {
//               daysActive = computeDaysActive(r, { start: fyStart, end: fyEnd });
//               totalDaysFY = Math.round((fyEnd - fyStart) / (1000*60*60*24));
//             }
//             return {
//               year: getYear(r.yearSummaryId),
//               amount: r.amount,
//               autoReturn: r.autoCalculatedReturn || 0,
//               manualReturn: r.currentYearReturns || 0,
//               shareRatio: r.shareRatio,
//               agreementDate: r.agreementDate,
//               maturityDate: r.maturityDate,
//               reinvested: checkBoolean(r.reinvested),
//               addToPrincipal: checkBoolean(r.addToPrincipal),
//               reinvestedAmount: r.reinvestedAmount,
//               daysActive,
//               totalDays: totalDaysFY,
//               companyProfit: summary?.netProfitAfterTax || 0,
//             };
//           }),
//         });
//       }

//       result.push({
//         ...investor,
//         totalInvested,
//         totalAutoReturns,
//         roi: totalInvested > 0 ? ((totalAutoReturns / totalInvested) * 100).toFixed(2) : 0,
//         activeCount,
//         maturedCount,
//         investments: investmentsList,
//         allRecords: filteredRecords,
//       });
//     }
//     return result;
//   }, [individualSummaryContext, summaryContext, selectedYear]);

//   const filteredInvestors = useMemo(() => {
//     if (!debouncedSearch) return groupedByInvestor;
//     const search = debouncedSearch.toLowerCase();
//     return groupedByInvestor.filter((investor) => {
//       if (investor.name.toLowerCase().includes(search)) return true;
//       return investor.investments.some(inv =>
//         inv.investId.toLowerCase().includes(search) ||
//         inv.fiscalYears.some(fy => fy.year.toLowerCase().includes(search))
//       );
//     });
//   }, [groupedByInvestor, debouncedSearch]);

//   const sortedInvestors = useMemo(() => {
//     const sorted = [...filteredInvestors];
//     sorted.sort((a, b) => {
//       let va = 0, vb = 0;
//       switch (sortBy) {
//         case "name": va = a.name.toLowerCase(); vb = b.name.toLowerCase(); break;
//         case "invested": va = a.totalInvested; vb = b.totalInvested; break;
//         case "roi": va = parseFloat(a.roi); vb = parseFloat(b.roi); break;
//         default: va = a.name; vb = b.name;
//       }
//       if (va < vb) return sortOrder === "asc" ? -1 : 1;
//       if (va > vb) return sortOrder === "asc" ? 1 : -1;
//       return 0;
//     });
//     return sorted;
//   }, [filteredInvestors, sortBy, sortOrder]);

//   const stats = useMemo(() => {
//     let tInv = 0, tAuto = 0, tActive = 0, tMatured = 0;
//     for (const inv of filteredInvestors) {
//       tInv += inv.totalInvested;
//       tAuto += inv.totalAutoReturns;
//       tActive += inv.activeCount;
//       tMatured += inv.maturedCount;
//     }
//     return {
//       totalInvested: tInv,
//       totalAutoReturns: tAuto,
//       portfolioValue: tInv + tAuto,
//       roi: tInv > 0 ? ((tAuto / tInv) * 100).toFixed(2) : 0,
//       investorCount: filteredInvestors.length,
//       activeCount: tActive,
//       maturedCount: tMatured,
//     };
//   }, [filteredInvestors]);

//   const flatData = useMemo(() => {
//     const rows = [];
//     for (const inv of filteredInvestors) {
//       for (const invDetail of inv.investments) {
//         for (const fy of invDetail.fiscalYears) {
//           rows.push({
//             investorName: inv.name,
//             investmentId: invDetail.investId,
//             fiscalYear: fy.year,
//             amount: fy.amount,
//             autoReturn: fy.autoReturn,
//             manualReturn: fy.manualReturn,
//             shareRatio: fy.shareRatio,
//             agreementDate: fy.agreementDate,
//             maturityDate: fy.maturityDate,
//             breakdown: fy,
//           });
//         }
//       }
//     }
//     return rows;
//   }, [filteredInvestors]);

//   const columns = [
//     { accessorKey: "investorName", header: "Investor" },
//     { accessorKey: "investmentId", header: "Investment ID" },
//     { accessorKey: "fiscalYear", header: "Fiscal Year" },
//     { accessorKey: "amount", header: "Principal (₹)", cell: ({ getValue }) => formatCurrency(getValue()) },
//     { accessorKey: "autoReturn", header: "Auto Return (₹)", cell: ({ getValue, row }) => (
//       <span className="cursor-pointer text-blue-600 hover:underline" onClick={() => {
//         const rowData = row.original;
//         setSelectedCalc({
//           investorName: rowData.investorName,
//           investId: rowData.investmentId,
//           fiscalYear: rowData.fiscalYear,
//           breakdown: rowData.breakdown,
//         });
//         setShowCalcModal(true);
//       }}>
//         {formatCurrency(getValue())}
//       </span>
//     ) },
//     { accessorKey: "shareRatio", header: "Share %", cell: ({ getValue }) => `${getValue()}%` },
//   ];

//   const getInitials = (name) => name.split(" ").map(n => n[0]).join("").toUpperCase();
//   const toggleSort = (field) => {
//     if (sortBy === field) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
//     else { setSortBy(field); setSortOrder("asc"); }
//   };
//   const isExpanded = (id) => expandedInvestor === "ALL" || expandedInvestor === id;

//   const handleRefreshAll = async () => {
//     setRefreshing(true);
//     try {
//       const res = await API.post('/api/returns/recalc-all');
//       if (res.data.success) {
//         alert('✅ Auto returns recalculated (cumulative)');
//         window.location.reload();
//       } else {
//         alert('❌ Failed: ' + (res.data.error || 'Unknown error'));
//       }
//     } catch (err) {
//       console.error(err);
//       alert('❌ Error recalculating returns');
//     } finally {
//       setRefreshing(false);
//     }
//   };

//   return (
//     <div className="space-y-6 px-4 md:px-6">
//       <div className="sticky top-12 z-50 flex flex-wrap justify-between items-center border-b bg-card/80 backdrop-blur-sm p-4 gap-3 rounded-t-xl">
//         <div className="flex flex-wrap gap-3 flex-1">
//           <div className="relative w-full md:w-80">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//             <Input placeholder="Search by investor, ID, year..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} className="pl-9" />
//           </div>
//           <select
//             className="border rounded-md px-3 py-2 bg-background text-sm"
//             value={selectedYear}
//             onChange={(e) => setSelectedYear(e.target.value)}
//           >
//             <option value="ALL">📅 All Years</option>
//             {fiscalYears.map(year => (
//               <option key={year} value={year}>{year}</option>
//             ))}
//           </select>
//         </div>
//         <div className="flex items-center gap-2">
//           <Button variant="outline" size="sm" onClick={handleRefreshAll} disabled={refreshing}>
//             <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
//             {refreshing ? 'Recalculating...' : 'Refresh Auto'}
//           </Button>
//           <Button variant="outline" size="sm" onClick={() => setShowFormulaDialog(true)}>
//             <Info className="h-4 w-4 mr-1" /> Formula
//           </Button>
//           <ViewToggleSwitch currentView={view} onToggle={setView} />
//         </div>
//       </div>

//       <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 pt-16">
//         <StatsCard title="Total Invested" value={formatCurrency(stats.totalInvested)} icon={<IndianRupee />} />
//         <StatsCard title="Auto Returns (cumulative)" value={formatCurrency(stats.totalAutoReturns)} icon={<TrendingUp />} />
//         <StatsCard title="Portfolio Value" value={formatCurrency(stats.portfolioValue)} icon={<IndianRupee />} />
//         <StatsCard title="ROI" value={`${stats.roi}%`} icon={<BarChart3 />} />
//         <StatsCard title="Investors" value={stats.investorCount} icon={<Users />} />
//         <StatsCard title="Active" value={stats.activeCount} icon={<CheckCircle className="text-green-500" />} />
//         <StatsCard title="Matured" value={stats.maturedCount} icon={<XCircle className="text-red-500" />} />
//       </div>

//       {view === "card" && (
//         <div className="flex items-center gap-4 flex-wrap mb-2">
//           <span className="text-sm font-medium">Sort by:</span>
//           <Button variant="ghost" size="sm" onClick={() => toggleSort("name")}>Name {sortBy === "name" && <ArrowUpDown size={14} />}</Button>
//           <Button variant="ghost" size="sm" onClick={() => toggleSort("invested")}>Invested {sortBy === "invested" && <ArrowUpDown size={14} />}</Button>
//           <Button variant="ghost" size="sm" onClick={() => toggleSort("roi")}>ROI {sortBy === "roi" && <ArrowUpDown size={14} />}</Button>
//         </div>
//       )}

//       {view === "table" && <DataTable data={flatData} columns={columns} globalFilter={searchInput} onGlobalFilterChange={setSearchInput} />}

//       {view === "card" && (
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//           {sortedInvestors.map((investor) => (
//             <Card key={investor.investorId} className="transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col overflow-hidden">
//               <CardHeader className="pb-2 bg-gradient-to-r from-muted/20 to-background">
//                 <div className="flex items-start gap-4">
//                   <Avatar className="h-12 w-12 border-2 border-primary/20">
//                     <AvatarImage src="AnonymousImage.jpg" alt={investor.name} />
//                     <AvatarFallback className="bg-primary text-primary-foreground">{getInitials(investor.name)}</AvatarFallback>
//                   </Avatar>
//                   <div className="flex-1 min-w-0">
//                     <CardTitle className="text-lg truncate">{investor.name}</CardTitle>
//                     <p className="text-xs text-muted-foreground">{investor.customId}</p>
//                   </div>
//                   <Button variant="ghost" size="sm" onClick={() => setExpandedInvestor(isExpanded(investor.investorId) ? null : investor.investorId)}>
//                     {isExpanded(investor.investorId) ? <ChevronUp /> : <ChevronDown />}
//                   </Button>
//                 </div>
//               </CardHeader>
//               <CardContent className="space-y-3 pt-4 flex-1">
//                 <div className="grid grid-cols-3 gap-2 text-sm p-2 bg-muted/30 rounded-lg">
//                   <div><span className="text-muted-foreground text-xs">Invested</span><br/><span className="font-bold">{formatCurrency(investor.totalInvested)}</span></div>
//                   <div><span className="text-muted-foreground text-xs">Auto Returns</span><br/><span className="font-bold text-green-600">{formatCurrency(investor.totalAutoReturns)}</span></div>
//                   <div><span className="text-muted-foreground text-xs">ROI</span><br/><span className="font-bold">{investor.roi}%</span></div>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-1.5"><div className="bg-green-600 h-1.5 rounded-full" style={{ width: `${Math.min(parseFloat(investor.roi), 100)}%` }} /></div>
//                 <div className="flex gap-3 text-xs">
//                   <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-green-500" /> {investor.activeCount} Active</span>
//                   <span className="flex items-center gap-1"><XCircle className="w-3 h-3 text-red-500" /> {investor.maturedCount} Matured</span>
//                 </div>
//                 {isExpanded(investor.investorId) && (
//                   <div className="mt-2 space-y-2 max-h-96 overflow-y-auto pr-1">
//                     <h4 className="text-sm font-semibold sticky top-0 bg-background py-1">Investments</h4>
//                     {investor.investments.map((inv, idx) => (
//                       <div key={idx} className="border rounded-lg p-3 bg-card shadow-sm">
//                         <div className="flex justify-between items-center">
//                           <span className="font-mono text-sm font-bold">{inv.investId}</span>
//                           <span className="text-green-600 font-semibold">{formatCurrency(inv.totalAutoReturns)}</span>
//                         </div>
//                         <div className="text-xs text-muted-foreground grid grid-cols-2 gap-1 mt-1">
//                           <span>Total Inv: {formatCurrency(inv.totalInvested)}</span>
//                           <span>ROI: {inv.roi}%</span>
//                           <span>{inv.isMatured ? "Matured" : "Active"}</span>
//                         </div>
//                         <div className="mt-2 space-y-1">
//                           {inv.fiscalYears.map((fy, i) => (
//                             <div key={i} className="border-t pt-1 text-xs">
//                               <div className="flex justify-between">
//                                 <span className="font-mono">{fy.year}</span>
//                                 <span
//                                   className="text-green-600 cursor-pointer hover:underline"
//                                   onClick={() => {
//                                     setSelectedCalc({
//                                       investorName: investor.name,
//                                       investId: inv.investId,
//                                       fiscalYear: fy.year,
//                                       breakdown: fy,
//                                     });
//                                     setShowCalcModal(true);
//                                   }}
//                                 >
//                                   {formatCurrency(fy.autoReturn)}
//                                 </span>
//                               </div>
//                               <div className="flex justify-between text-muted-foreground">
//                                 <span>Principal: {formatCurrency(fy.amount)}</span>
//                                 <span>Share: {fy.shareRatio}%</span>
//                               </div>
//                               {fy.reinvested && fy.addToPrincipal && <div className="text-blue-500 text-[10px]">+{formatCurrency(fy.reinvestedAmount)} to principal</div>}
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     ))}
//                     <Button variant="outline" size="sm" className="w-full mt-2" onClick={() => navigate(`/returns/investor/${investor.investorId}`)}>View Full Details</Button>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       )}

//       {/* Calculation Modal – 6-Step Formula */}
//       <Dialog open={showCalcModal} onOpenChange={setShowCalcModal}>
//         <DialogContent className="max-w-2xl">
//           <DialogHeader>
//             <DialogTitle>Auto Return – 6‑Step Profit‑Share Calculation</DialogTitle>
//             <DialogDescription>How the auto return is derived from company profit</DialogDescription>
//           </DialogHeader>
//           {selectedCalc && (
//             <div className="space-y-4 text-sm">
//               <div className="grid grid-cols-2 gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
//                 <div><strong>Investor:</strong> {selectedCalc.investorName}</div>
//                 <div><strong>Investment ID:</strong> {selectedCalc.investId}</div>
//                 <div><strong>Fiscal Year:</strong> {selectedCalc.fiscalYear}</div>
//                 <div><strong>Principal (this FY):</strong> {formatCurrency(selectedCalc.breakdown.amount)}</div>
//                 <div><strong>Share Ratio:</strong> {selectedCalc.breakdown.shareRatio}%</div>
//                 <div><strong>Agreement Date:</strong> {formatDate(selectedCalc.breakdown.agreementDate)}</div>
//                 <div><strong>Maturity Date:</strong> {formatDate(selectedCalc.breakdown.maturityDate)}</div>
//                 <div><strong>Company Profit (FY):</strong> {formatCurrency(selectedCalc.breakdown.companyProfit)}</div>
//                 <div><strong>Days Active in FY:</strong> {selectedCalc.breakdown.daysActive} / {selectedCalc.breakdown.totalDays}</div>
//               </div>
//               <div className="bg-blue-50 p-4 rounded-lg space-y-2">
//                 <h4 className="font-semibold">6‑Step Profit‑Share Formula</h4>
//                 <p><strong>Step 1 – Days in FY:</strong> {selectedCalc.breakdown.daysActive} days</p>
//                 <p><strong>Step 2 – Duration %:</strong> ({selectedCalc.breakdown.daysActive} / {selectedCalc.breakdown.totalDays}) × 100 = {((selectedCalc.breakdown.daysActive / selectedCalc.breakdown.totalDays) * 100).toFixed(2)}%</p>
//                 <p><strong>Step 3 – Principal %:</strong> (Investment / Total Company Principal) × 100 → depends on all investments in this FY</p>
//                 <p><strong>Step 4 – Raw Share:</strong> Principal% × Duration%</p>
//                 <p><strong>Step 5 – Normalized Share %:</strong> (Raw Share / Sum of all Raw Shares) × 100</p>
//                 <p><strong>Step 6 – Actual Return:</strong> Company Profit × (Normalized% / 100) = <strong className="text-green-600">{formatCurrency(selectedCalc.breakdown.autoReturn)}</strong></p>
//               </div>
//               <p className="text-xs text-muted-foreground">📘 Manual return for this year (if any): {formatCurrency(selectedCalc.breakdown.manualReturn)}</p>
//             </div>
//           )}
//           <Button onClick={() => setShowCalcModal(false)}>Close</Button>
//         </DialogContent>
//       </Dialog>

//       <Dialog open={showFormulaDialog} onOpenChange={setShowFormulaDialog}>
//         <DialogContent className="max-w-2xl">
//           <DialogHeader><DialogTitle>Auto Calculation – 6‑Step Profit‑Share Model</DialogTitle></DialogHeader>
//           <div className="space-y-3 text-sm bg-gray-50 p-4 rounded-lg">
//             <p><strong>1. Days in FY</strong> = overlap between investment period and fiscal year</p>
//             <p><strong>2. Duration%</strong> = (Days in FY / Total FY days) × 100</p>
//             <p><strong>3. Principal%</strong> = (Investment / Total Company Principal) × 100</p>
//             <p><strong>4. Raw Share</strong> = Principal% × Duration%</p>
//             <p><strong>5. Normalized%</strong> = (Raw Share / Sum of all Raw Shares) × 100</p>
//             <p><strong>6. Actual Return</strong> = Company Profit × (Normalized% / 100)</p>
//             <p className="text-xs text-muted-foreground">Click any <strong>Auto Return</strong> to see the step‑by‑step calculation.</p>
//           </div>
//           <Button onClick={() => setShowFormulaDialog(false)}>Close</Button>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

// export default Returns;
import React, { useState, useMemo, useEffect } from "react";
import { useData } from "@/context/DataContext";
import DataTable from "@/components/Table/DataTable";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Search, TrendingUp, IndianRupee, BarChart3,
  Info, ChevronDown, ChevronUp, Users, ArrowUpDown, CheckCircle, XCircle,
  RefreshCw, FileSpreadsheet
} from "lucide-react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { useNavigate } from "react-router-dom";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import API from "@/axios";
import * as XLSX from "xlsx";

// ---------- Helpers ----------
const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 }).format(amount || 0);
const formatDate = (date) => date ? new Date(date).toLocaleDateString() : "N/A";
const getYear = (summary) => summary?.year || "Unknown";
const checkBoolean = (val) => val === true || val === "true" || val === "Yes" || val === 1;
const checkIfMatured = (maturityDate) => maturityDate && new Date(maturityDate) < new Date();

// calculateNetAmounts – keeps manual returns for net calculation if needed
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
        paidRet: 0,
        paidRetActual: 0,
        maturityDate: inv.maturityDate,
        reinvested: false,
        hasPaid: false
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
      if (shouldAddToPrincipal) investmentMap[investId].reinvestedToPrincipal += rAmount;
      else investmentMap[investId].reinvestedNotAdded += rAmount;
    }
    
    // We can use manual here for original functionality
    investmentMap[investId].totalProfit += (Number(inv.currentYearReturns) || 0);
    
    const isPaid = checkBoolean(inv.status);
    const shouldDeduct = checkBoolean(inv.deductFromTotal);
    const showReturnsOnDashboard = inv.showOnDashboard !== false;
    
    if (isPaid && (shouldDeduct === true || inv.deductFromTotal === undefined)) {
      investmentMap[investId].paidInv += (Number(inv.paidInvestmentAmount) || 0);
      const pRet = (Number(inv.paidReturnsAmount) || 0);
      investmentMap[investId].paidRetActual += pRet;
      if (showReturnsOnDashboard) investmentMap[investId].paidRet += pRet;
    }
    
    if (inv.maturityDate && new Date(inv.maturityDate) > new Date(investmentMap[investId].maturityDate)) {
      investmentMap[investId].maturityDate = inv.maturityDate;
    }
  });
  let tInv = 0, tRet = 0, tPInv = 0, tPRet = 0, tPRetActual = 0;
  let active = 0, matured = 0, reinvestedCount = 0;
  for (const item of Object.values(investmentMap)) {
    tInv += (item.initialInvestment + item.reinvestedToPrincipal);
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

const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

function Returns() {
  const { individualSummaryContext, summaryContext } = useData();
  const navigate = useNavigate();
  const [view, setView] = useState("card");
  const [searchInput, setSearchInput] = useState("");
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [expandedInvestor, setExpandedInvestor] = useState(null);
  const [showFormulaDialog, setShowFormulaDialog] = useState(false);
  const [showCalcModal, setShowCalcModal] = useState(false);
  const [selectedCalc, setSelectedCalc] = useState(null);
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [refreshing, setRefreshing] = useState(false);
  const debouncedSearch = useDebounce(searchInput, 300);

  const fiscalYears = useMemo(() => {
    const years = summaryContext
      .filter(s => (s.netProfitAfterTax || 0) > 0 || individualSummaryContext.some(item => getYear(item.yearSummaryId) === s.year))
      .map(s => s.year)
      .filter(Boolean);
    return [...new Set(years)].sort((a, b) => {
      const sa = a.split('-')[0] || '0';
      const sb = b.split('-')[0] || '0';
      return parseInt(sb) - parseInt(sa);
    });
  }, [summaryContext, individualSummaryContext]);

  const computeDaysActive = (inv, fyDates) => {
    const fyStart = fyDates.start, fyEnd = fyDates.end;
    const start = inv.agreementDate || inv.date;
    if (!start) return 0;
    const effectiveStart = new Date(Math.max(new Date(start).getTime(), fyStart.getTime()));
    const effectiveEnd = inv.maturityDate ? new Date(Math.min(new Date(inv.maturityDate).getTime(), fyEnd.getTime())) : fyEnd;
    if (effectiveEnd <= effectiveStart) return 0;
    return Math.ceil((effectiveEnd - effectiveStart) / (1000 * 60 * 60 * 24));
  };

  const groupedByInvestor = useMemo(() => {
    const investorMap = new Map();
    individualSummaryContext.forEach((item) => {
      const investor = item.investorId;
      if (!investor) return;
      const id = investor._id;
      if (!investorMap.has(id)) {
        investorMap.set(id, {
          investorId: id,
          name: investor.name,
          customId: investor.customId,
          email: investor.email,
          phone: investor.phone,
          allRecords: [],
        });
      }
      investorMap.get(id).allRecords.push(item);
    });

    const result = [];
    for (const investor of investorMap.values()) {
      const net = calculateNetAmounts(investor.allRecords);
      const totalInvested = net.totalOriginalInvestment;
      let totalAutoReturns = investor.allRecords.reduce((sum, r) => sum + (Number(r.autoCalculatedReturn) || 0), 0);

      let filteredRecords = investor.allRecords;
      if (selectedYear !== "ALL") {
        filteredRecords = investor.allRecords.filter(r => getYear(r.yearSummaryId) === selectedYear);
        totalAutoReturns = filteredRecords.reduce((sum, r) => sum + (Number(r.autoCalculatedReturn) || 0), 0);
      }

      const byInvestId = new Map();
      for (const rec of filteredRecords) {
        const invId = rec.investId || rec._id;
        if (!byInvestId.has(invId)) byInvestId.set(invId, []);
        byInvestId.get(invId).push(rec);
      }

      const investmentsList = [];
      let activeCount = 0, maturedCount = 0;
      for (const [invId, records] of byInvestId.entries()) {
        const sorted = [...records].sort((a, b) => {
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

        for (const rec of sorted) {
          if (checkBoolean(rec.reinvested) && checkBoolean(rec.addToPrincipal)) {
             reinvestedToPrincipal += Number(rec.reinvestedAmount) || 0;
          }
          totalAuto += Number(rec.autoCalculatedReturn) || 0;
        }
        
        const totalInvForCard = initialInvestment + reinvestedToPrincipal;
        const roiCard = totalInvForCard > 0 ? ((totalAuto / totalInvForCard) * 100).toFixed(2) : 0;
        const latest = sorted[sorted.length - 1];
        const isMatured = checkIfMatured(latest.maturityDate);
        
        if (isMatured) maturedCount++;
        else activeCount++;
        
        investmentsList.push({
          investId: invId,
          totalInvested: totalInvForCard,
          totalAutoReturns: totalAuto,
          roi: roiCard,
          isMatured,
          fiscalYears: sorted.map(r => {
            const summary = summaryContext.find(s => s._id === r.yearSummaryId);
            const fyStart = summary?.fyStartDate ? new Date(summary.fyStartDate) : null;
            const fyEnd = summary?.fyEndDate ? new Date(summary.fyEndDate) : null;
            let daysActive = 0;
            let totalDaysFY = 365;
            if (fyStart && fyEnd) {
              daysActive = computeDaysActive(r, { start: fyStart, end: fyEnd });
              totalDaysFY = Math.round((fyEnd - fyStart) / (1000*60*60*24));
            }
            return {
              year: getYear(r.yearSummaryId),
              amount: r.amount,
              autoReturn: r.autoCalculatedReturn || 0,
              manualReturn: r.currentYearReturns || 0,
              shareRatio: r.shareRatio,
              agreementDate: r.agreementDate,
              maturityDate: r.maturityDate,
              reinvested: checkBoolean(r.reinvested),
              addToPrincipal: checkBoolean(r.addToPrincipal),
              reinvestedAmount: r.reinvestedAmount,
              daysActive,
              totalDays: totalDaysFY,
              companyProfit: summary?.netProfitAfterTax || 0,
            };
          }),
        });
      }

      result.push({
        ...investor,
        totalInvested,
        totalAutoReturns,
        roi: totalInvested > 0 ? ((totalAutoReturns / totalInvested) * 100).toFixed(2) : 0,
        activeCount,
        maturedCount,
        investments: investmentsList,
        allRecords: filteredRecords,
      });
    }
    return result;
  }, [individualSummaryContext, summaryContext, selectedYear]);

  const filteredInvestors = useMemo(() => {
    if (!debouncedSearch) return groupedByInvestor;
    const search = debouncedSearch.toLowerCase();
    return groupedByInvestor.filter((investor) => {
      if (investor.name.toLowerCase().includes(search)) return true;
      return investor.investments.some(inv =>
        inv.investId.toLowerCase().includes(search) ||
        inv.fiscalYears.some(fy => fy.year.toLowerCase().includes(search))
      );
    });
  }, [groupedByInvestor, debouncedSearch]);

  const sortedInvestors = useMemo(() => {
    const sorted = [...filteredInvestors];
    sorted.sort((a, b) => {
      let va = 0, vb = 0;
      switch (sortBy) {
        case "name": va = a.name.toLowerCase(); vb = b.name.toLowerCase(); break;
        case "invested": va = a.totalInvested; vb = b.totalInvested; break;
        case "roi": va = parseFloat(a.roi); vb = parseFloat(b.roi); break;
        default: va = a.name; vb = b.name;
      }
      if (va < vb) return sortOrder === "asc" ? -1 : 1;
      if (va > vb) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
    return sorted;
  }, [filteredInvestors, sortBy, sortOrder]);

  const stats = useMemo(() => {
    let tInv = 0, tAuto = 0, tActive = 0, tMatured = 0;
    for (const inv of filteredInvestors) {
      tInv += inv.totalInvested;
      tAuto += inv.totalAutoReturns;
      tActive += inv.activeCount;
      tMatured += inv.maturedCount;
    }
    return {
      totalInvested: tInv,
      totalAutoReturns: tAuto,
      portfolioValue: tInv + tAuto,
      roi: tInv > 0 ? ((tAuto / tInv) * 100).toFixed(2) : 0,
      investorCount: filteredInvestors.length,
      activeCount: tActive,
      maturedCount: tMatured,
    };
  }, [filteredInvestors]);

  const flatData = useMemo(() => {
    const rows = [];
    for (const inv of filteredInvestors) {
      for (const invDetail of inv.investments) {
        for (const fy of invDetail.fiscalYears) {
          rows.push({
            investorName: inv.name,
            investmentId: invDetail.investId,
            fiscalYear: fy.year,
            amount: fy.amount,
            autoReturn: fy.autoReturn,
            manualReturn: fy.manualReturn,
            shareRatio: fy.shareRatio,
            agreementDate: fy.agreementDate,
            maturityDate: fy.maturityDate,
            breakdown: fy,
          });
        }
      }
    }
    return rows;
  }, [filteredInvestors]);

  const columns = [
    { accessorKey: "investorName", header: "Investor" },
    { accessorKey: "investmentId", header: "Investment ID" },
    { accessorKey: "fiscalYear", header: "Fiscal Year" },
    { accessorKey: "amount", header: "Principal (₹)", cell: ({ getValue }) => formatCurrency(getValue()) },
    { accessorKey: "autoReturn", header: "Auto Return (₹)", cell: ({ getValue, row }) => (
      <span className="cursor-pointer text-blue-600 hover:underline" onClick={() => {
        const rowData = row.original;
        setSelectedCalc({
          investorName: rowData.investorName,
          investId: rowData.investmentId,
          fiscalYear: rowData.fiscalYear,
          breakdown: rowData.breakdown,
        });
        setShowCalcModal(true);
      }}>
        {formatCurrency(getValue())}
      </span>
    ) },
    { accessorKey: "shareRatio", header: "Share %", cell: ({ getValue }) => `${getValue()}%` },
  ];

  const getInitials = (name) => name.split(" ").map(n => n[0]).join("").toUpperCase();
  const toggleSort = (field) => {
    if (sortBy === field) setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    else { setSortBy(field); setSortOrder("asc"); }
  };
  const isExpanded = (id) => expandedInvestor === "ALL" || expandedInvestor === id;

  const handleRefreshAll = async () => {
    setRefreshing(true);
    try {
      const res = await API.post('/api/returns/recalc-all');
      if (res.data.success) {
        alert('✅ Auto returns recalculated (cumulative)');
        window.location.reload();
      } else {
        alert('❌ Failed: ' + (res.data.error || 'Unknown error'));
      }
    } catch (err) {
      console.error(err);
      alert('❌ Error recalculating returns');
    } finally {
      setRefreshing(false);
    }
  };

  // ---------- Export to Excel ----------
  const exportToExcel = () => {
    const exportRows = flatData.map(row => ({
      "Investor Name": row.investorName,
      "Investment ID": row.investmentId,
      "Fiscal Year": row.fiscalYear,
      "Principal (₹)": row.amount,
      "Auto Return (₹)": row.autoReturn,
      "Share %": `${row.shareRatio}%`,
      "Agreement Date": row.agreementDate ? formatDate(row.agreementDate) : "",
      "Maturity Date": row.maturityDate ? formatDate(row.maturityDate) : ""
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Returns");
    XLSX.writeFile(workbook, `Auto_Returns_${new Date().toISOString().slice(0,19)}.xlsx`);
  };
  // ------------------------------------

  return (
    <div className="space-y-6 px-4 md:px-6">
      <div className="sticky top-12 z-50 flex flex-wrap justify-between items-center border-b bg-card/80 backdrop-blur-sm p-4 gap-3 rounded-t-xl">
        <div className="flex flex-wrap gap-3 flex-1">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by investor, ID, year..." value={searchInput} onChange={(e) => setSearchInput(e.target.value)} className="pl-9" />
          </div>
          <select
            className="border rounded-md px-3 py-2 bg-background text-sm"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="ALL">📅 All Years</option>
            {fiscalYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={exportToExcel}>
            <FileSpreadsheet className="h-4 w-4 mr-1" /> Export Excel
          </Button>
          <Button variant="outline" size="sm" onClick={handleRefreshAll} disabled={refreshing}>
            <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Recalculating...' : 'Refresh Auto'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowFormulaDialog(true)}>
            <Info className="h-4 w-4 mr-1" /> Formula
          </Button>
          <ViewToggleSwitch currentView={view} onToggle={setView} />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 pt-16">
        <StatsCard title="Total Invested" value={formatCurrency(stats.totalInvested)} icon={<IndianRupee />} />
        <StatsCard title="Auto Returns (cumulative)" value={formatCurrency(stats.totalAutoReturns)} icon={<TrendingUp />} />
        <StatsCard title="Portfolio Value" value={formatCurrency(stats.portfolioValue)} icon={<IndianRupee />} />
        <StatsCard title="ROI" value={`${stats.roi}%`} icon={<BarChart3 />} />
        <StatsCard title="Investors" value={stats.investorCount} icon={<Users />} />
        <StatsCard title="Active" value={stats.activeCount} icon={<CheckCircle className="text-green-500" />} />
        <StatsCard title="Matured" value={stats.maturedCount} icon={<XCircle className="text-red-500" />} />
      </div>

      {view === "card" && (
        <div className="flex items-center gap-4 flex-wrap mb-2">
          <span className="text-sm font-medium">Sort by:</span>
          <Button variant="ghost" size="sm" onClick={() => toggleSort("name")}>Name {sortBy === "name" && <ArrowUpDown size={14} />}</Button>
          <Button variant="ghost" size="sm" onClick={() => toggleSort("invested")}>Invested {sortBy === "invested" && <ArrowUpDown size={14} />}</Button>
          <Button variant="ghost" size="sm" onClick={() => toggleSort("roi")}>ROI {sortBy === "roi" && <ArrowUpDown size={14} />}</Button>
        </div>
      )}

      {view === "table" && <DataTable data={flatData} columns={columns} globalFilter={searchInput} onGlobalFilterChange={setSearchInput} />}

      {view === "card" && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {sortedInvestors.map((investor) => (
            <Card key={investor.investorId} className="transition-all hover:shadow-xl hover:-translate-y-1 flex flex-col overflow-hidden">
              <CardHeader className="pb-2 bg-gradient-to-r from-muted/20 to-background">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarImage src="AnonymousImage.jpg" alt={investor.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">{getInitials(investor.name)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-lg truncate">{investor.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{investor.customId}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setExpandedInvestor(isExpanded(investor.investorId) ? null : investor.investorId)}>
                    {isExpanded(investor.investorId) ? <ChevronUp /> : <ChevronDown />}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-4 flex-1">
                <div className="grid grid-cols-3 gap-2 text-sm p-2 bg-muted/30 rounded-lg">
                  <div><span className="text-muted-foreground text-xs">Invested</span><br/><span className="font-bold">{formatCurrency(investor.totalInvested)}</span></div>
                  <div><span className="text-muted-foreground text-xs">Auto Returns</span><br/><span className="font-bold text-green-600">{formatCurrency(investor.totalAutoReturns)}</span></div>
                  <div><span className="text-muted-foreground text-xs">ROI</span><br/><span className="font-bold">{investor.roi}%</span></div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5"><div className="bg-green-600 h-1.5 rounded-full" style={{ width: `${Math.min(parseFloat(investor.roi), 100)}%` }} /></div>
                <div className="flex gap-3 text-xs">
                  <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-green-500" /> {investor.activeCount} Active</span>
                  <span className="flex items-center gap-1"><XCircle className="w-3 h-3 text-red-500" /> {investor.maturedCount} Matured</span>
                </div>
                {isExpanded(investor.investorId) && (
                  <div className="mt-2 space-y-2 max-h-96 overflow-y-auto pr-1">
                    <h4 className="text-sm font-semibold sticky top-0 bg-background py-1">Investments</h4>
                    {investor.investments.map((inv, idx) => (
                      <div key={idx} className="border rounded-lg p-3 bg-card shadow-sm">
                        <div className="flex justify-between items-center">
                          <span className="font-mono text-sm font-bold">{inv.investId}</span>
                          <span className="text-green-600 font-semibold">{formatCurrency(inv.totalAutoReturns)}</span>
                        </div>
                        <div className="text-xs text-muted-foreground grid grid-cols-2 gap-1 mt-1">
                          <span>Total Inv: {formatCurrency(inv.totalInvested)}</span>
                          <span>ROI: {inv.roi}%</span>
                          <span>{inv.isMatured ? "Matured" : "Active"}</span>
                        </div>
                        <div className="mt-2 space-y-1">
                          {inv.fiscalYears.map((fy, i) => (
                            <div key={i} className="border-t pt-1 text-xs">
                              <div className="flex justify-between">
                                <span className="font-mono">{fy.year}</span>
                                <span
                                  className="text-green-600 cursor-pointer hover:underline"
                                  onClick={() => {
                                    setSelectedCalc({
                                      investorName: investor.name,
                                      investId: inv.investId,
                                      fiscalYear: fy.year,
                                      breakdown: fy,
                                    });
                                    setShowCalcModal(true);
                                  }}
                                >
                                  {formatCurrency(fy.autoReturn)}
                                </span>
                              </div>
                              <div className="flex justify-between text-muted-foreground">
                                <span>Principal: {formatCurrency(fy.amount)}</span>
                                <span>Share: {fy.shareRatio}%</span>
                              </div>
                              {fy.reinvested && fy.addToPrincipal && <div className="text-blue-500 text-[10px]">+{formatCurrency(fy.reinvestedAmount)} to principal</div>}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" size="sm" className="w-full mt-2" onClick={() => navigate(`/returns/investor/${investor.investorId}`)}>View Full Details</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Calculation Modal – 6-Step Formula */}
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
              <p className="text-xs text-muted-foreground">📘 Manual return for this year (if any): {formatCurrency(selectedCalc.breakdown.manualReturn)}</p>
            </div>
          )}
          <Button onClick={() => setShowCalcModal(false)}>Close</Button>
        </DialogContent>
      </Dialog>

      <Dialog open={showFormulaDialog} onOpenChange={setShowFormulaDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader><DialogTitle>Auto Calculation – 6‑Step Profit‑Share Model</DialogTitle></DialogHeader>
          <div className="space-y-3 text-sm bg-gray-50 p-4 rounded-lg">
            <p><strong>1. Days in FY</strong> = overlap between investment period and fiscal year</p>
            <p><strong>2. Duration%</strong> = (Days in FY / Total FY days) × 100</p>
            <p><strong>3. Principal%</strong> = (Investment / Total Company Principal) × 100</p>
            <p><strong>4. Raw Share</strong> = Principal% × Duration%</p>
            <p><strong>5. Normalized%</strong> = (Raw Share / Sum of all Raw Shares) × 100</p>
            <p><strong>6. Actual Return</strong> = Company Profit × (Normalized% / 100)</p>
            <p className="text-xs text-muted-foreground">Click any <strong>Auto Return</strong> to see the step‑by‑step calculation.</p>
          </div>
          <Button onClick={() => setShowFormulaDialog(false)}>Close</Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Returns;