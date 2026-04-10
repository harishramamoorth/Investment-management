// import React, { useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { 
//   Calendar, LayoutGrid, Table as TableIcon, Filter, User, 
//   Banknote, Clock, ArrowRight, History, AlertCircle, Download, FileSpreadsheet, Search, CheckCircle2
// } from "lucide-react";

// // Make sure these imports match your folder structure
// import API from '../../axios';
// import { useData } from '../../context/DataContext';
// import { processInvestmentData } from '../../utils/financialUtils';
// import { useInvestmentFilter } from '../../hooks/useInvestmentFilter';

// // --- HELPER TO DEFINE PERIOD LABELS ---
// const PERIOD_LABELS = {
//     overdue: "Past Due Date",
//     due_soon: "0 - 3 Months",
//     upcoming: "3 - 6 Months",
//     one_year: "6 - 12 Months",
//     future: "More than 1 Year"
// };

// const MONTH_NAMES = [
//     "January", "February", "March", "April", "May", "June", 
//     "July", "August", "September", "October", "November", "December"
// ];

// const MaturityNotification = ({ investments = [] }) => {
//   const { individualSummaryContext } = useData();

//   const [viewMode, setViewMode] = useState("cards"); 
//   const [searchTerm, setSearchTerm] = useState("");
//   const [activeTab, setActiveTab] = useState("all"); 
//   const [selectedInvestor, setSelectedInvestor] = useState("");
  
//   const [showMobileFilters, setShowMobileFilters] = useState(false);
  
//   const [selectedYear, setSelectedYear] = useState("");
//   const [selectedMonth, setSelectedMonth] = useState("");
  
//   const [sessionPaidIds, setSessionPaidIds] = useState(new Set());
//   const navigate = useNavigate();

//   const [paymentModal, setPaymentModal] = useState({ isOpen: false, item: null });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [payData, setPayData] = useState({ 
//       amount: '', 
//       date: new Date().toISOString().split('T')[0], 
//      paidTransactionId: '', // Changed from transactionId
//     paidAccountNumber: '',
//       notes: '' ,
//       status: false,          // ADDED
//       deductFromTotal: true
//   });

//   const { processedData, summaryStats } = useMemo(() => {
//       return processInvestmentData(investments, sessionPaidIds);
//   }, [investments, sessionPaidIds]);

//   const baseDisplayList = useInvestmentFilter(processedData, { searchTerm, activeTab, selectedInvestor });

//   const displayList = useMemo(() => {
//       if (!baseDisplayList) return [];
//       return baseDisplayList.filter(item => {
//           const matchYear = !selectedYear || item.mDate.getFullYear().toString() === selectedYear;
//           const matchMonth = !selectedMonth || item.mDate.getMonth().toString() === selectedMonth;
//           return matchYear && matchMonth;
//       });
//   }, [baseDisplayList, selectedYear, selectedMonth]);

//   const availableInvestors = useMemo(() => {
//       const filteredForDropdown = processedData.filter(item => {
//           const matchesTab = activeTab === 'all' || item.category === activeTab;
//           const matchesSearch = !searchTerm || 
//               item.investorName.toLowerCase().includes(searchTerm.toLowerCase()) || 
//               item.displayId.toLowerCase().includes(searchTerm.toLowerCase());
          
//           const matchYear = !selectedYear || item.mDate.getFullYear().toString() === selectedYear;
//           const matchMonth = !selectedMonth || item.mDate.getMonth().toString() === selectedMonth;

//           return matchesTab && matchesSearch && matchYear && matchMonth;
//       });

//       const names = filteredForDropdown.map(item => item.investorName);
//       return [...new Set(names)].sort();
//   }, [processedData, activeTab, searchTerm, selectedYear, selectedMonth]);

// // --- SMART YEAR & MONTH CALCULATOR ---
//   const availableYears = useMemo(() => {
//       const years = new Set();
//       // Look strictly at the processed, unpaid data filtered by activeTab
//       processedData.forEach(item => {
//           if (item.mDate && !isNaN(item.mDate.getTime())) {
//               if (activeTab !== 'all' && item.category !== activeTab) return;
//               years.add(item.mDate.getFullYear());
//           }
//       });
//       return Array.from(years).sort((a,b) => a - b); // Ascending (e.g. 2024, 2025, 2026)
//   }, [processedData, activeTab]);

//   const availableMonths = useMemo(() => {
//       const months = new Set();
//       processedData.forEach(item => {
//           if (item.mDate && !isNaN(item.mDate.getTime())) {
//               if (activeTab !== 'all' && item.category !== activeTab) return;
//               // Smart Filter: If a year is selected, ONLY show months that have dues in that specific year!
//               if (selectedYear && item.mDate.getFullYear().toString() !== selectedYear.toString()) return;
//               months.add(item.mDate.getMonth());
//           }
//       });
//       // Sorts months chronologically (0 to 11 / Jan to Dec)
//       return Array.from(months).sort((a, b) => a - b); 
//   }, [processedData, activeTab, selectedYear]);

//   const handleViewDetails = (item) => navigate(`/investor/${item.investorId?._id || item.investorId}`);
//   const handleReinvest = (item) => navigate('/individualSummaries', { state: { reinvestData: item } });
  
//   const openPaymentModal = (item) => {
//       setPaymentModal({ isOpen: true, item });
//       setPayData({ ...payData, amount: Math.max(0, item.balanceDue) });
//   };
//   const handlePaymentSubmit = async (e) => {
//     e.preventDefault();
//     if (!paymentModal.item || !individualSummaryContext) return;
    
//     setIsSubmitting(true);
//     const targetInvestId = paymentModal.item.displayId;
//     let remainingPayment = Number(payData.amount);
//     const totalPaidInput = remainingPayment; 

//     try {
//         // Find all records for this Investment ID that are unpaid
//         const relatedRecords = individualSummaryContext
//             .filter(record => record.investId === targetInvestId && record.status !== true)
//             .sort((a, b) => new Date(a.date) - new Date(b.date));

//         if (relatedRecords.length === 0) {
//             alert("No unpaid records found for this investment.");
//             setIsSubmitting(false);
//             return;
//         }

//         for (let record of relatedRecords) {
//             if (remainingPayment <= 0) break; 

//             // 1. BULLETPROOF CALCULATION: Catch all profit fields even if some are blank in CSV
//             const recordPrincipal = parseFloat(record.amount) || 0;
//             const recordReturns = (parseFloat(record.consolidatedProfit) || 0) + 
//                                   (parseFloat(record.currentYearReturns) || 0) + 
//                                   (parseFloat(record.previousYearDueProfit) || 0);

//             // 2. Find exact dues
//             const currentPrincipalDue = Math.max(0, recordPrincipal - (parseFloat(record.paidInvestmentAmount) || 0));
//             const currentReturnsDue = Math.max(0, recordReturns - (parseFloat(record.paidReturnsAmount) || 0));
//             const totalDueForRecord = currentPrincipalDue + currentReturnsDue;

//             if (totalDueForRecord <= 0) {
//                 // Failsafe: if it owes nothing, force it to paid
//                 await API.put(`/individualSummary/${record._id}`, { status: true });
//                 continue; 
//             }

//             const paymentForThisRecord = Math.min(totalDueForRecord, remainingPayment);
            
//             let newPaidReturns = parseFloat(record.paidReturnsAmount) || 0;
//             let newPaidPrincipal = parseFloat(record.paidInvestmentAmount) || 0;
//             let tempPayment = paymentForThisRecord;

//             // Pay Returns First
//             if (currentReturnsDue > 0) {
//                 const appliedToReturns = Math.min(currentReturnsDue, tempPayment);
//                 newPaidReturns += appliedToReturns;
//                 tempPayment -= appliedToReturns;
//             }

//             // Pay Principal Second
//             if (tempPayment > 0 && currentPrincipalDue > 0) {
//                 const appliedToPrincipal = Math.min(currentPrincipalDue, tempPayment);
//                 newPaidPrincipal += appliedToPrincipal;
//             }

//             // 3. STATUS TOGGLE CHECK
//             const totalExpected = recordPrincipal + recordReturns;
//       // Change this section inside handlePaymentSubmit
// const isFullyPaid = Number(payData.amount) >= (totalExpected - 0.01) ? true : payData.status;

// await API.put(`/individualSummary/${record._id}`, {
//     ...record,
//     paidReturnsAmount: newPaidReturns,
//     paidInvestmentAmount: newPaidPrincipal,
//     paidReturnsDate: payData.date,
//     paidInvestmentDate: payData.date,
//     status: isFullyPaid,               // Ties directly to your dropdown / math
//     paymentStatus: payData.notes,
//    paidTransactionId: payData.paidTransactionId, 
//     paidAccountNumber: payData.paidAccountNumber,
//     deductFromTotal: payData.deductFromTotal // Ties directly to your dropdown
// });
//             remainingPayment -= paymentForThisRecord;
//         }

//         setPaymentModal({ isOpen: false, item: null });
//         alert(`Payment of ₹${totalPaidInput.toLocaleString('en-IN')} successfully processed!`);
        
//         // 5. FORCE REFRESH to update the UI badges and tables instantly
//         window.location.reload();
        
//     } catch (error) {
//         console.error("Error distributing payment:", error);
//         alert("There was an issue processing the payment. Check the console.");
//         setIsSubmitting(false);
//     }
// };

//   const downloadCSV = (dataToExport, filename) => {
//       if (!dataToExport || dataToExport.length === 0) return alert("No data to export.");

//       const headers = ['Investor Name', 'Investment ID', 'Version', 'Maturity Date', 'Timeline', 'Period Category', 'Expected Principal', 'Expected Returns', 'Balance Due'];
      
//       const rows = dataToExport.map(item => [
//           `"${item.investorName}"`,
//           `"${item.displayId}"`,
//           item.version || 0,
//           `"${item.mDate.toLocaleDateString('en-GB')}"`,
//           item.category === 'overdue' ? `${Math.abs(item.daysDiff)} Days Overdue` : `${item.daysDiff} Days Left`,
//           `"${PERIOD_LABELS[item.category] || 'Unknown'}"`,
//           item.principal,
//           item.returns,
//           item.balanceDue
//       ]);

//       const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
//       const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
//       const link = document.createElement('a');
//       const url = URL.createObjectURL(blob);
      
//       link.setAttribute('href', url);
//       link.setAttribute('download', filename);
//       link.style.visibility = 'hidden';
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//   };

//   const StatCard = ({ title, category, amount, color, active, onClick }) => (
//       <button onClick={onClick} className={`shrink-0 snap-start w-[130px] md:w-auto md:flex-1 p-3.5 rounded-xl border transition-all text-left flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-200 ${active ? `bg-${color}-50 border-${color}-500 ring-1 ring-${color}-200` : 'bg-white border-gray-100'}`}>
//          <div>
//              <span className={`text-[10px] md:text-[11px] font-bold uppercase tracking-wider ${active ? `text-${color}-700` : 'text-gray-700'}`}>{title}</span>
//              <p className={`text-[9px] font-semibold mt-0.5 whitespace-nowrap ${active ? `text-${color}-600/80` : 'text-gray-400'}`}>{PERIOD_LABELS[category]}</p>
//          </div>
//          <div className="flex items-baseline gap-1 mt-3">
//             <span className="text-xs text-gray-400 font-medium">₹</span>
//             <span className={`text-lg md:text-xl font-black ${active ? `text-${color}-900` : 'text-gray-900'}`}>{amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
//         </div>
//       </button>
//   );

//   const ActionCard = ({ item }) => {
//     const theme = {
//         overdue:  { border: "bg-red-500", badge: "bg-red-50 text-red-700 border-red-200" },
//         due_soon: { border: "bg-orange-500", badge: "bg-orange-50 text-orange-700 border-orange-200" },
//         upcoming: { border: "bg-blue-500", badge: "bg-blue-50 text-blue-700 border-blue-200" },
//         one_year: { border: "bg-purple-500", badge: "bg-purple-50 text-purple-700 border-purple-200" },
//         future:   { border: "bg-gray-400", badge: "bg-gray-50 text-gray-700 border-gray-200" }
//     }[item.category] || { border: "bg-gray-300", badge: "bg-gray-100 text-gray-700" };

//     return (
//       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden hover:shadow-xl transition-all h-full relative group duration-300">
//          <div className={`h-1.5 w-full ${theme.border}`}></div>
         
//          <div className="p-4 md:p-6 flex flex-col flex-1">
//            {/* Header */}
//            <div className="flex justify-between items-start mb-5 relative">
//               <div className="w-[85%]">
//                   <h3 className="font-extrabold text-gray-900 text-lg md:text-xl leading-tight truncate">{item.investorName}</h3>
//                   <div className="mt-2.5 flex flex-wrap items-center gap-2">
//                       {/* IMPROVED ID BADGE: Larger, Bolder, Better Contrast */}
//                       <span className="text-xs md:text-sm font-black text-indigo-800 bg-indigo-100 px-3 py-1 rounded-md border border-indigo-200 tracking-wide shadow-sm">
//                           {item.investId || item.displayId}
//                       </span>
//                   </div>
//               </div>
              
//               <button 
//                   onClick={() => downloadCSV([item], `Pending_${item.displayId}.csv`)} 
//                   className="absolute top-0 right-0 p-2 rounded-lg text-gray-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors border border-transparent hover:border-emerald-200"
//                   title="Export this record to Excel/CSV"
//               >
//                   <FileSpreadsheet className="w-4 h-4 md:w-5 md:h-5" />
//               </button>
//            </div>

//            {/* Central Financial Data */}
//            <div className="mb-5 md:mb-6 mt-1 md:mt-2 bg-slate-50/80 rounded-2xl p-4 md:p-5 border border-slate-100 relative overflow-hidden">
//                <div className={`absolute top-0 right-0 px-2.5 py-1 rounded-bl-xl border-l border-b text-[9px] font-black uppercase tracking-wider flex items-center gap-1 ${theme.badge}`}>
//                    <Clock className="w-3 h-3" />
//                    <span className="hidden sm:inline">{PERIOD_LABELS[item.category]}</span>
//                </div>

//                <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 mt-1">BALANCE DUE</p>
//                <h2 className={`text-3xl md:text-4xl font-black tracking-tight ${item.category === 'overdue' ? 'text-red-600' : 'text-gray-900'}`}>
//                    ₹ {item.balanceDue.toLocaleString('en-IN')}
//                </h2>
               
//                <div className="flex items-center mt-4 md:mt-5 border-t border-slate-200/80 pt-4">
//                    <div className="flex-1">
//                        <p className="text-[10px] md:text-xs text-gray-400 font-semibold uppercase">Principal</p>
//                        <p className="text-sm md:text-base font-bold text-gray-700 mt-1">₹ {item.principal.toLocaleString('en-IN')}</p>
//                    </div>
//                    <div className="w-px h-8 md:h-10 bg-slate-200 mx-3 md:mx-5"></div>
//                    <div className="flex-1 text-right">
//                        <p className="text-[10px] md:text-xs text-gray-400 font-semibold uppercase">Returns</p>
//                        <p className="text-sm md:text-base font-bold text-gray-700 mt-1">₹ {item.returns.toLocaleString('en-IN')}</p>
//                    </div>
//                </div>
//            </div>

//            {/* Footer & Actions */}
//            <div className="mt-auto pt-2">
//                <div className="flex items-center justify-between text-xs md:text-sm text-gray-500 mb-4 md:mb-5 bg-white px-3 py-2.5 rounded-xl border border-gray-200 shadow-sm">
//                    <div className="flex items-center gap-2">
//                        <Calendar className="w-4 h-4 text-gray-400" />
//                        <span className="font-medium text-xs">Matures: <strong className="text-gray-800">{item.mDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</strong></span>
//                    </div>
//                    <span className={`text-[10px] md:text-xs font-black ${item.category === 'overdue' ? 'text-red-500' : 'text-blue-500'}`}>
//                        {item.category === 'overdue' ? `${Math.abs(item.daysDiff)} Days Over` : `${item.daysDiff} Days Left`}
//                    </span>
//                </div>
               
//                <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
//                    <button onClick={() => handleViewDetails(item)} className="col-span-1 border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 text-[11px] md:text-xs font-bold py-2.5 md:py-3 rounded-xl transition-all shadow-sm">Details</button>
//                    <button onClick={() => handleReinvest(item)} className="col-span-1 border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 text-[11px] md:text-xs font-bold py-2.5 md:py-3 rounded-xl transition-all shadow-sm">Re-invest</button>
//                    <button onClick={() => openPaymentModal(item)} className="col-span-2 md:col-span-1 bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-bold py-2.5 md:py-3 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5">Pay</button>
//                </div>
//            </div>
//          </div>
//       </div>
//     );
//   };

//   const ActionRow = ({ item }) => {
//       const themeColor = item.category === 'overdue' ? 'red' : item.category === 'due_soon' ? 'orange' : item.category === 'upcoming' ? 'blue' : item.category === 'one_year' ? 'purple' : 'gray';

//       return (
//         <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
//             <td className="p-4 md:p-5 whitespace-nowrap">
//                 <div className="flex flex-col">
//                     <span className="font-bold text-gray-900 text-sm md:text-base">{item.investorName}</span>
//                     {/* IMPROVED ID BADGE IN TABLE */}
//                     <span className="font-mono text-xs md:text-sm font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100 mt-1.5 inline-block w-max tracking-wide">
//                         {item.investId || item.displayId}
//                     </span>
//                 </div>
//             </td>
//             <td className="p-4 md:p-5 whitespace-nowrap">
//                 <div className="flex flex-col">
//                     <span className="text-sm text-gray-800 font-medium">{item.mDate.toLocaleDateString('en-GB')}</span>
//                     <span className={`text-[11px] font-bold mt-1 ${item.category === 'overdue' ? 'text-red-500' : 'text-gray-500'}`}>
//                        {item.category === 'overdue' ? `${Math.abs(item.daysDiff)} Days Over` : `${item.daysDiff} Days Left`}
//                     </span>
//                 </div>
//             </td>
//             <td className="p-4 md:p-5 whitespace-nowrap">
//                 <div className="flex flex-col">
//                     <span className={`font-black text-lg ${item.category === 'overdue' ? 'text-red-600' : 'text-gray-900'}`}>
//                         ₹ {item.balanceDue.toLocaleString('en-IN')}
//                     </span>
//                     <span className="text-[11px] text-gray-500 mt-0.5 font-medium">Prin: {item.principal.toLocaleString()} {item.returns > 0 && `+ Ret: ${item.returns.toLocaleString()}`}</span>
//                 </div>
//             </td>
//             <td className="p-4 md:p-5 whitespace-nowrap">
//                 <div className="flex flex-col gap-1 items-start">
//                     <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border bg-${themeColor}-50 text-${themeColor}-700 border-${themeColor}-200 flex items-center gap-1 shadow-sm`}>
//                         <Clock className="w-3 h-3" /> {item.category.replace('_', ' ')}
//                     </span>
//                     <span className="text-[10px] font-semibold text-gray-400 mt-0.5">{PERIOD_LABELS[item.category]}</span>
//                 </div>
//             </td>
//             <td className="p-4 md:p-5 text-right whitespace-nowrap">
//                 <div className="flex justify-end gap-2.5 items-center">
//                     <button onClick={() => downloadCSV([item], `Pending_${item.displayId}.csv`)} className="text-gray-400 hover:text-emerald-600 border border-transparent hover:border-emerald-200 hover:bg-emerald-50 rounded-lg px-2.5 py-2 transition-all" title="Export Row">
//                         <Download className="w-4 h-4" />
//                     </button>
//                     <button onClick={() => handleViewDetails(item)} className="text-xs font-bold text-gray-600 border border-gray-200 rounded-lg px-3.5 py-2 hover:bg-gray-50 transition-colors shadow-sm">View</button>
//                     <button onClick={() => handleReinvest(item)} className="text-xs font-bold text-gray-600 border border-gray-200 rounded-lg px-3.5 py-2 hover:bg-gray-50 transition-colors shadow-sm">Re-invest</button>
//                     <button onClick={() => openPaymentModal(item)} className={`text-xs font-bold text-white bg-${themeColor}-600 hover:bg-${themeColor}-700 rounded-lg px-4 py-2 flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all`}>
//                         <Banknote className="w-4 h-4"/> Pay
//                     </button>
//                 </div>
//             </td>
//         </tr>
//       );
//   };

//   return (
//     <div className="flex flex-col h-[100dvh] md:h-screen bg-[#F8F9FB] space-y-4 md:space-y-6 p-4 md:p-6 relative">
      
//       {/* 1. TOP SUMMARY METRICS */}
//       <div className="flex gap-3 md:gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x flex-nowrap shrink-0">
//           <StatCard title="Overdue" category="overdue" amount={summaryStats.overdue} color="red" active={activeTab === 'overdue'} onClick={() => {setActiveTab('overdue'); setSelectedYear(""); setSelectedMonth("");}} />
//           <StatCard title="Due Soon" category="due_soon" amount={summaryStats.due_soon} color="orange" active={activeTab === 'due_soon'} onClick={() => {setActiveTab('due_soon'); setSelectedYear(""); setSelectedMonth("");}} />
//           <StatCard title="Upcoming" category="upcoming" amount={summaryStats.upcoming} color="blue" active={activeTab === 'upcoming'} onClick={() => {setActiveTab('upcoming'); setSelectedYear(""); setSelectedMonth("");}} />
//           <StatCard title="1 Year" category="one_year" amount={summaryStats.one_year} color="purple" active={activeTab === 'one_year'} onClick={() => {setActiveTab('one_year'); setSelectedYear(""); setSelectedMonth("");}} />
//           <StatCard title="Future" category="future" amount={summaryStats.future} color="gray" active={activeTab === 'future'} onClick={() => {setActiveTab('future'); setSelectedYear(""); setSelectedMonth("");}} />
          
//           <button onClick={() => {setActiveTab('all'); setSelectedYear(""); setSelectedMonth("");}} className={`shrink-0 snap-start w-[130px] md:w-auto md:flex-1 p-3.5 rounded-xl border transition-all text-left flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-200 ${activeTab === 'all' ? 'bg-gray-900 text-white border-gray-800' : 'bg-white text-gray-900 border-gray-200'}`}>
//              <div>
//                  <span className={`text-[10px] md:text-[11px] font-bold uppercase ${activeTab === 'all' ? 'text-gray-300' : 'text-gray-400'}`}>Total Pending</span>
//                  <p className={`text-[9px] font-semibold mt-0.5 ${activeTab === 'all' ? 'text-gray-400' : 'text-gray-500'}`}>All Accounts</p>
//              </div>
//              <div><span className="text-lg md:text-xl font-black mt-3 block">₹ {(summaryStats.all).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></div>
//           </button>

//           <button onClick={() => navigate('/paid-history')} className="shrink-0 snap-start w-[130px] md:min-w-[160px] md:w-auto md:flex-1 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-all text-left flex flex-col justify-between shadow-sm group hover:-translate-y-0.5 duration-200">
//              <div className="flex items-center gap-1.5">
//                  <History className="w-4 h-4 text-emerald-600" />
//                  <span className="text-[10px] md:text-[11px] font-bold uppercase text-emerald-700">Settled</span>
//              </div>
//              <div className="flex items-center justify-between mt-3">
//                  <span className="text-sm md:text-base font-black text-emerald-800">History</span>
//                  <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
//              </div>
//           </button>
//       </div>

//       {/* 2. MAIN LIST AND FILTERS */}
//       <div className="bg-white rounded-2xl shadow-sm border border-gray-200 flex flex-col flex-1 overflow-hidden">
        
//         {/* Header and Mobile Filter Toggle */}
//         <div className="p-4 md:p-5 border-b border-gray-100 flex flex-col md:flex-row md:justify-between gap-4 bg-gray-50/50">
            
//             <div className="flex justify-between items-center w-full md:w-auto">
//                 <div className="flex items-center gap-2">
//                     <Filter className="w-4 h-4 text-gray-500"/>
//                     <span className="font-extrabold text-sm text-gray-800 tracking-wide">ACTIVE DUES</span>
//                 </div>
                
//                 <div className="flex gap-2 items-center md:hidden">
//                     <div className="flex bg-gray-100 rounded-lg p-1 border border-gray-200 shadow-inner">
//                         <button onClick={() => setViewMode("cards")} className={`p-1.5 rounded-md transition-all ${viewMode==="cards"?"bg-white shadow-sm text-indigo-600":"text-gray-400"}`}><LayoutGrid className="w-4 h-4"/></button>
//                         <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-md transition-all ${viewMode==="table"?"bg-white shadow-sm text-indigo-600":"text-gray-400"}`}><TableIcon className="w-4 h-4"/></button>
//                     </div>
//                     <button 
//                         onClick={() => setShowMobileFilters(!showMobileFilters)} 
//                         className={`p-2 rounded-lg border transition-colors ${showMobileFilters ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-200 text-gray-600'}`}
//                     >
//                         <Filter className="w-4 h-4" />
//                     </button>
//                 </div>
//             </div>
            
//             <div className={`${showMobileFilters ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-3 w-full md:w-auto items-stretch md:items-center`}>
                
//                 <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm px-1 overflow-hidden w-full md:w-auto">
//                     <select 
//                         value={selectedYear} 
//                         onChange={e => setSelectedYear(e.target.value)} 
//                         className="flex-1 md:flex-none text-xs md:text-sm text-gray-700 bg-transparent outline-none px-3 py-2 cursor-pointer hover:text-indigo-600 font-medium"
//                     >
//                         <option value="">Year</option>
//                         {availableYears.map(y => <option key={y} value={y}>{y}</option>)}
//                     </select>
//                     <div className="w-px h-5 bg-gray-200 mx-1"></div>
//                   <select 
//                         value={selectedMonth} 
//                         onChange={e => setSelectedMonth(e.target.value)} 
//                         className="flex-1 md:flex-none text-xs md:text-sm text-gray-700 bg-transparent outline-none px-3 py-2 cursor-pointer hover:text-indigo-600 font-medium"
//                     >
//                         <option value="">Month</option>
//                         {availableMonths.map(monthIndex => (
//                             <option key={monthIndex} value={monthIndex}>
//                                 {MONTH_NAMES[monthIndex]}
//                             </option>
//                         ))}
//                     </select>
//                 </div>

//                 <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
//                     <select 
//                         className="w-full md:w-auto md:min-w-[160px] border border-gray-200 rounded-xl px-3 py-2 text-xs md:text-sm bg-white shadow-sm text-gray-700 outline-none font-medium hover:border-gray-300 transition-colors" 
//                         value={selectedInvestor} 
//                         onChange={(e) => setSelectedInvestor(e.target.value)}
//                     >
//                         <option value="">All Filtered Investors</option>
//                         {availableInvestors.map(name => (
//                             <option key={name} value={name}>{name}</option>
//                         ))}
//                     </select>

//                     <div className="relative w-full md:w-auto">
//                         <input 
//                           type="text" 
//                           placeholder="Search..." 
//                           className="w-full md:w-[180px] border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs md:text-sm bg-white shadow-sm outline-none hover:border-gray-300 transition-colors" 
//                           onChange={e => setSearchTerm(e.target.value)} 
//                         />
//                         <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
//                     </div>
//                 </div>

//                 <div className="hidden md:flex gap-3 items-center">
//                     <div className="flex bg-gray-100 rounded-xl p-1 border border-gray-200 shadow-inner">
//                         <button onClick={() => setViewMode("cards")} className={`p-1.5 rounded-lg transition-all ${viewMode==="cards"?"bg-white shadow-sm text-indigo-600":"text-gray-500 hover:text-gray-700"}`}><LayoutGrid className="w-4 h-4"/></button>
//                         <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-lg transition-all ${viewMode==="table"?"bg-white shadow-sm text-indigo-600":"text-gray-500 hover:text-gray-700"}`}><TableIcon className="w-4 h-4"/></button>
//                     </div>
//                     <button 
//                         onClick={() => downloadCSV(displayList, `Pending_Dues_Export.csv`)}
//                         className="flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow"
//                     >
//                         <Download className="w-4 h-4" /> Export
//                     </button>
//                 </div>

//                 <button 
//                     onClick={() => downloadCSV(displayList, `Pending_Dues_Export.csv`)}
//                     className="md:hidden flex items-center justify-center gap-1.5 px-3 py-2.5 w-full bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold shadow-sm mt-1"
//                 >
//                     <Download className="w-4 h-4" /> Export Filtered Data
//                 </button>
//             </div>
//         </div>

//         <div className="flex-1 overflow-y-auto bg-[#F8F9FB] p-4 md:p-6 custom-scrollbar">
//             <div className="max-w-[1600px] mx-auto">
//                 {displayList.length === 0 ? (
//                     <div className="text-center p-10 md:p-16 bg-white rounded-2xl border border-dashed border-gray-200 shadow-sm">
//                         <AlertCircle className="w-12 h-12 md:w-16 md:h-16 text-gray-300 mx-auto mb-4" />
//                         <h3 className="text-lg md:text-xl font-extrabold text-gray-900">No Pending Dues Found</h3>
//                         <p className="text-gray-500 text-sm md:text-base mt-2 font-medium">Everything is settled or doesn't match your timeline filters.</p>
//                     </div>
//                 ) : viewMode === 'cards' ? (
//                     <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 pt-1">
//                         {displayList.map((item, i) => <ActionCard key={`${item.uniqueKey}_${i}`} item={item} />)}
//                     </div>
//                 ) : (
//                     <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-200">
//                         <table className="w-full min-w-[900px] text-left">
//                             <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider"><tr className="border-b border-gray-200"><th className="p-4 md:p-5">Investment ID</th><th className="p-4 md:p-5">Timeline</th><th className="p-4 md:p-5">Balance Due</th><th className="p-4 md:p-5">Category</th><th className="p-4 md:p-5 text-right">Action</th></tr></thead>
//                             <tbody>{displayList.map((item, i) => <ActionRow key={`${item.uniqueKey}_${i}`} item={item} />)}</tbody>
//                         </table>
//                     </div>
//                 )}
//             </div>
//         </div>
//       </div>
      
//       {/* 3. PAYMENT MODAL */}
//       {paymentModal.isOpen && (
//           <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//               <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
//                   <div className="mb-6 md:mb-8">
//                       <h3 className="font-black text-2xl md:text-3xl text-gray-900 flex items-center gap-2">
//                           <Banknote className="w-7 h-7 md:w-8 md:h-8 text-emerald-600" /> Settle Payment
//                       </h3>
//                       <p className="text-gray-500 text-sm md:text-base font-medium mt-1.5 flex gap-2 items-center">
//                         <span className="font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">{paymentModal.item?.investId || paymentModal.item?.displayId}</span> 
//                         • {paymentModal.item?.investorName}
//                       </p>
//                   </div>
                  
//              {/* Inside the Payment Modal, replace the emerald-50 div */}
// <div className="bg-emerald-50 p-5 md:p-6 rounded-2xl border border-emerald-100 mb-6 md:mb-8 shadow-sm">
//     <div className="flex justify-between items-start mb-4">
//         <div>
//             <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Total Balance Due</p>
//             <h2 className="text-4xl md:text-5xl font-black text-emerald-700 tracking-tight">
//                 ₹{paymentModal.item?.balanceDue?.toLocaleString('en-IN')}
//             </h2>
//         </div>
        
//         {/* --- LIVE STATUS BADGE --- */}
//       {/* --- LIVE STATUS BADGE --- */}
//         <div className={`px-3 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 transition-colors ${
//             Number(payData.amount) >= 1
//                 ? 'bg-green-100 text-green-800 border-green-200'
//                 : 'bg-red-100 text-red-800 border-red-200'
//         }`}>
//             {Number(payData.amount) >= 1 ? (
//                 <>
//                     <CheckCircle2 className="w-3.5 h-3.5" /> PAID
//                 </>
//             ) : (
//                 <>
//                     <AlertCircle className="w-3.5 h-3.5" /> UNPAID
//                 </>
//             )}
//         </div>
       
//     </div>
    
//     <div className="grid grid-cols-2 gap-4 pt-4 border-t border-emerald-200/50">
//         <div>
//             <p className="text-[10px] font-bold text-emerald-600/70 uppercase">Principal Pending</p>
//             <p className="text-lg font-bold text-emerald-800">₹{paymentModal.item?.principal?.toLocaleString('en-IN')}</p>
//         </div>
//         <div className="text-right">
//             <p className="text-[10px] font-bold text-emerald-600/70 uppercase">Returns Pending</p>
//             <p className="text-lg font-bold text-emerald-800">₹{paymentModal.item?.returns?.toLocaleString('en-IN')}</p>
//         </div>
//     </div>
// </div>
// <form onSubmit={handlePaymentSubmit} className="space-y-5 md:space-y-6">
    
//     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//         <div className="space-y-2">
//             <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Has Payment Been Made?</label>
//             <select 
//                 className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base transition-all hover:border-gray-300 cursor-pointer"
//                 value={Number(payData.amount) >= 1 ? true : payData.status} 
//                 onChange={(e) => setPayData({...payData, status: e.target.value === "true"})}
//             >
//                 <option value={true}>Paid</option>
//                 <option value={false}>Unpaid</option>
//             </select>
//         </div>
        
//         <div className="space-y-2">
//             <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Deduct from Total?</label>
//             <select 
//                 className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base transition-all hover:border-gray-300 cursor-pointer"
//                 value={payData.deductFromTotal} 
//                 onChange={(e) => setPayData({...payData, deductFromTotal: e.target.value === "true"})}
//             >
//                 <option value={true}>Yes</option>
//                 <option value={false}>No</option>
//             </select>
//         </div>
//     </div>

//     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//         <div className="space-y-2">
//             <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Initial Amount Paid</label>
//             <input 
//                 type="number" 
//                 required 
//                 value={payData.amount} 
//                 onChange={(e) => {
//                     const newAmount = e.target.value;
//                     // Auto-flip status to true if they type a number > 0
//                     setPayData({
//                         ...payData, 
//                         amount: newAmount, 
//                         status: Number(newAmount) > 0 ? true : false 
//                     });
//                 }} 
//                 disabled={isSubmitting} 
//                 className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
//             />
//         </div>
//         <div className="space-y-2">
//             <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Paid Date</label>
//             <input 
//                 type="date" 
//                 required 
//                 value={payData.date} 
//                 onChange={(e) => setPayData({...payData, date: e.target.value})} 
//                 disabled={isSubmitting} 
//                 className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
//             />
//         </div>
//     </div>

//     <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//         <div className="space-y-2">
//             <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Paid Transaction ID</label>
//             <input 
//                 type="text" 
//                 minLength="12" 
//                 maxLength="22" 
//                 title="If provided, Transaction ID must be between 12 and 22 characters"
//                 placeholder="e.g. UTR123456789" 
//                 value={payData.paidTransactionId} 
//                 onChange={(e) => setPayData({...payData, paidTransactionId: e.target.value})} 
//                 disabled={isSubmitting} 
//                 className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
//             />
//         </div>
//         <div className="space-y-2">
//             <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Paid Account Number</label>
//             <input 
//                 type="text" 
//                 minLength="4"  
//                 maxLength="18" 
//                 title="If provided, Account Number must be between 9 and 18 digits"
//                 placeholder="e.g. 1234567890" 
//                 value={payData.paidAccountNumber} 
//                 onChange={(e) => setPayData({...payData, paidAccountNumber: e.target.value})} 
//                 disabled={isSubmitting} 
//                 className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
//             />
//         </div>
//     </div>

//     <div className="space-y-2">
//         <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Payment Status Note</label>
//         <input 
//             type="text" 
//             required 
//             placeholder="eg. paid to investor via UTR..." 
//             value={payData.notes} 
//             onChange={(e) => setPayData({...payData, notes: e.target.value})} 
//             disabled={isSubmitting} 
//             className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
//         />
//     </div>

//     <div className="flex flex-col sm:flex-row gap-3 pt-4 md:pt-6">
//         <button type="button" onClick={() => setPaymentModal({isOpen:false, item:null})} disabled={isSubmitting} className="order-last sm:order-first flex-1 text-gray-500 py-3.5 md:py-4 font-bold hover:bg-gray-100 rounded-2xl transition-colors text-sm md:text-base disabled:opacity-50">Cancel</button>
//         <button type="submit" disabled={isSubmitting} className="flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 md:py-4 rounded-2xl font-bold shadow-lg shadow-emerald-600/20 flex justify-center items-center gap-2 text-base md:text-lg transition-all disabled:opacity-75 disabled:cursor-not-allowed active:scale-[0.98]">
//             {isSubmitting ? "Processing..." : "Submit & Mark Paid"}
//         </button>
//     </div>
// </form>
//               </div>
//           </div>
//       )}
//     </div>
//   );
// };

// export default MaturityNotification;
import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, LayoutGrid, Table as TableIcon, Filter, User, 
  Banknote, Clock, ArrowRight, History, AlertCircle, Download, FileSpreadsheet, Search, CheckCircle2
} from "lucide-react";

// Make sure these imports match your folder structure
import API from '../../axios';
import { useData } from '../../context/DataContext';
import { processInvestmentData } from '../../utils/financialUtils';
import { useInvestmentFilter } from '../../hooks/useInvestmentFilter';

// --- HELPER TO DEFINE PERIOD LABELS ---
const PERIOD_LABELS = {
    overdue: "Past Due Date",
    due_soon: "0 - 3 Months",
    upcoming: "3 - 6 Months",
    one_year: "6 - 12 Months",
    future: "More than 1 Year"
};

const MONTH_NAMES = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
];

const MaturityNotification = ({ investments = [] }) => {
  const { individualSummaryContext } = useData();

  const [viewMode, setViewMode] = useState("cards"); 
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all"); 
  const [selectedInvestor, setSelectedInvestor] = useState("");
  
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");
  
  const [sessionPaidIds, setSessionPaidIds] = useState(new Set());
  const navigate = useNavigate();

  const [paymentModal, setPaymentModal] = useState({ isOpen: false, item: null });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [payData, setPayData] = useState({ 
      amount: '', 
      date: new Date().toISOString().split('T')[0], 
     paidTransactionId: '', // Changed from transactionId
    paidAccountNumber: '',
      notes: '' ,
      status: false,          // ADDED
      deductFromTotal: true
  });

  const { processedData, summaryStats } = useMemo(() => {
      return processInvestmentData(investments, sessionPaidIds);
  }, [investments, sessionPaidIds]);

  const baseDisplayList = useInvestmentFilter(processedData, { searchTerm, activeTab, selectedInvestor });
  const selectedMonthIndex = selectedMonth === "" ? null : Number(selectedMonth);

  const displayList = useMemo(() => {
      if (!baseDisplayList) return [];
      return baseDisplayList.filter(item => {
          const matchYear = !selectedYear || item.mDate.getFullYear().toString() === selectedYear;
          const matchMonth = selectedMonthIndex === null || item.mDate.getMonth() === selectedMonthIndex;
          return matchYear && matchMonth;
      });
  }, [baseDisplayList, selectedYear, selectedMonthIndex]);

  const availableInvestors = useMemo(() => {
      const filteredForDropdown = processedData.filter(item => {
          const matchesTab = activeTab === 'all' || item.category === activeTab;
          const matchesSearch = !searchTerm || 
              item.investorName.toLowerCase().includes(searchTerm.toLowerCase()) || 
              item.displayId.toLowerCase().includes(searchTerm.toLowerCase());
          
          const matchYear = !selectedYear || item.mDate.getFullYear().toString() === selectedYear;
          const matchMonth = selectedMonthIndex === null || item.mDate.getMonth() === selectedMonthIndex;

          return matchesTab && matchesSearch && matchYear && matchMonth;
      });

      const names = filteredForDropdown.map(item => item.investorName);
      return [...new Set(names)].sort();
  }, [processedData, activeTab, searchTerm, selectedYear, selectedMonth]);

  const summaryFilteredList = useMemo(() => {
      return processedData.filter(item => {
          if (!item.mDate || isNaN(item.mDate.getTime())) return false;

          const itemCategory = String(item.category || '').trim().toLowerCase();
          const normalizedTab = String(activeTab || '').trim().toLowerCase();
          if (normalizedTab === 'all' && itemCategory === 'paid') return false;
          if (normalizedTab !== 'all' && itemCategory !== normalizedTab) return false;

          const matchesInvestor = !selectedInvestor || item.investorName === selectedInvestor;
          const matchesSearch = !searchTerm ||
              item.investorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
              item.displayId.toLowerCase().includes(searchTerm.toLowerCase());
          const matchesYear = !selectedYear || item.mDate.getFullYear().toString() === selectedYear;
          const selectedMonthIndex = selectedMonth === "" ? null : Number(selectedMonth);
          const matchesMonth = selectedMonthIndex === null || item.mDate.getMonth() === selectedMonthIndex;

          return matchesInvestor && matchesSearch && matchesYear && matchesMonth;
      });
  }, [processedData, selectedInvestor, searchTerm, selectedYear, selectedMonth, activeTab]);

  const filteredSummaryStats = useMemo(() => {
      const stats = {
          overdue: 0,
          due_soon: 0,
          upcoming: 0,
          one_year: 0,
          future: 0,
          all: 0
      };

      summaryFilteredList.forEach(item => {
          stats[item.category] += item.balanceDue;
          stats.all += item.balanceDue;
      });

      return stats;
  }, [summaryFilteredList]);

// --- SMART YEAR & MONTH CALCULATOR ---
  const availableYears = useMemo(() => {
      const years = new Set();
      // Look strictly at the processed, unpaid data filtered by activeTab
      processedData.forEach(item => {
          if (item.mDate && !isNaN(item.mDate.getTime())) {
              if (activeTab !== 'all' && item.category !== activeTab) return;
              years.add(item.mDate.getFullYear());
          }
      });
      return Array.from(years).sort((a,b) => a - b); // Ascending (e.g. 2024, 2025, 2026)
  }, [processedData, activeTab]);

  const availableMonths = useMemo(() => {
      const months = new Set();
      processedData.forEach(item => {
          if (item.mDate && !isNaN(item.mDate.getTime())) {
              if (activeTab !== 'all' && item.category !== activeTab) return;
              // Smart Filter: If a year is selected, ONLY show months that have dues in that specific year!
              if (selectedYear && item.mDate.getFullYear().toString() !== selectedYear.toString()) return;
              months.add(item.mDate.getMonth());
          }
      });
      // Sorts months chronologically (0 to 11 / Jan to Dec)
      return Array.from(months).sort((a, b) => a - b); 
  }, [processedData, activeTab, selectedYear]);

  const handleTabChange = (tab) => {
      setActiveTab(tab);
      setSelectedYear("");
      setSelectedMonth("");
      setSelectedInvestor("");
  };

  const handleViewDetails = (item) => navigate(`/investor/${item.investorId?._id || item.investorId}`);
  const handleReinvest = (item) => navigate('/individualSummaries', { state: { reinvestData: item } });
  
  const openPaymentModal = (item) => {
      setPaymentModal({ isOpen: true, item });
      setPayData({ ...payData, amount: Math.max(0, item.balanceDue) });
  };
  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (!paymentModal.item || !individualSummaryContext) return;
    
    setIsSubmitting(true);
    const targetInvestId = paymentModal.item.displayId;
    let remainingPayment = Number(payData.amount);
    const totalPaidInput = remainingPayment; 

    try {
        // Find all records for this Investment ID that are unpaid
        const relatedRecords = individualSummaryContext
            .filter(record => record.investId === targetInvestId && record.status !== true)
            .sort((a, b) => new Date(a.date) - new Date(b.date));

        if (relatedRecords.length === 0) {
            alert("No unpaid records found for this investment.");
            setIsSubmitting(false);
            return;
        }

        for (let record of relatedRecords) {
            if (remainingPayment <= 0) break; 

            // 1. BULLETPROOF CALCULATION: Catch all profit fields even if some are blank in CSV
            const recordPrincipal = parseFloat(record.amount) || 0;
            const recordReturns = (parseFloat(record.consolidatedProfit) || 0) + 
                                  (parseFloat(record.currentYearReturns) || 0) + 
                                  (parseFloat(record.previousYearDueProfit) || 0);

            // 2. Find exact dues
            const currentPrincipalDue = Math.max(0, recordPrincipal - (parseFloat(record.paidInvestmentAmount) || 0));
            const currentReturnsDue = Math.max(0, recordReturns - (parseFloat(record.paidReturnsAmount) || 0));
            const totalDueForRecord = currentPrincipalDue + currentReturnsDue;

            if (totalDueForRecord <= 0) {
                // Failsafe: if it owes nothing, force it to paid
                await API.put(`/individualSummary/${record._id}`, { status: true });
                continue; 
            }

            const paymentForThisRecord = Math.min(totalDueForRecord, remainingPayment);
            
            let newPaidReturns = parseFloat(record.paidReturnsAmount) || 0;
            let newPaidPrincipal = parseFloat(record.paidInvestmentAmount) || 0;
            let tempPayment = paymentForThisRecord;

            // Pay Returns First
            if (currentReturnsDue > 0) {
                const appliedToReturns = Math.min(currentReturnsDue, tempPayment);
                newPaidReturns += appliedToReturns;
                tempPayment -= appliedToReturns;
            }

            // Pay Principal Second
            if (tempPayment > 0 && currentPrincipalDue > 0) {
                const appliedToPrincipal = Math.min(currentPrincipalDue, tempPayment);
                newPaidPrincipal += appliedToPrincipal;
            }

            // 3. STATUS TOGGLE CHECK
            const totalExpected = recordPrincipal + recordReturns;
      // Change this section inside handlePaymentSubmit
const isFullyPaid = Number(payData.amount) >= (totalExpected - 0.01) ? true : payData.status;

await API.put(`/individualSummary/${record._id}`, {
    ...record,
    paidReturnsAmount: newPaidReturns,
    paidInvestmentAmount: newPaidPrincipal,
    paidReturnsDate: payData.date,
    paidInvestmentDate: payData.date,
    status: isFullyPaid,               // Ties directly to your dropdown / math
    paymentStatus: payData.notes,
   paidTransactionId: payData.paidTransactionId, 
    paidAccountNumber: payData.paidAccountNumber,
    deductFromTotal: payData.deductFromTotal // Ties directly to your dropdown
});
            remainingPayment -= paymentForThisRecord;
        }

        setPaymentModal({ isOpen: false, item: null });
        alert(`Payment of ₹${totalPaidInput.toLocaleString('en-IN')} successfully processed!`);
        
        // 5. FORCE REFRESH to update the UI badges and tables instantly
        window.location.reload();
        
    } catch (error) {
        console.error("Error distributing payment:", error);
        alert("There was an issue processing the payment. Check the console.");
        setIsSubmitting(false);
    }
};

  const downloadCSV = (dataToExport, filename) => {
      if (!dataToExport || dataToExport.length === 0) return alert("No data to export.");

      const headers = ['Investor Name', 'Investment ID', 'Version', 'Maturity Date', 'Timeline', 'Period Category', 'Expected Principal', 'Expected Returns', 'Balance Due'];
      
      const rows = dataToExport.map(item => [
          `"${item.investorName}"`,
          `"${item.displayId}"`,
          item.version || 0,
          `"${item.mDate.toLocaleDateString('en-GB')}"`,
          item.category === 'overdue' ? `${Math.abs(item.daysDiff)} Days Overdue` : `${item.daysDiff} Days Left`,
          `"${PERIOD_LABELS[item.category] || 'Unknown'}"`,
          item.principal,
          item.returns,
          item.balanceDue
      ]);

      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const StatCard = ({ title, category, amount, color, active, onClick }) => (
      <button onClick={onClick} className={`shrink-0 snap-start w-[130px] md:w-auto md:flex-1 p-3.5 rounded-xl border transition-all text-left flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-200 ${active ? `bg-${color}-50 border-${color}-500 ring-1 ring-${color}-200` : 'bg-white border-gray-100'}`}>
         <div>
             <span className={`text-[10px] md:text-[11px] font-bold uppercase tracking-wider ${active ? `text-${color}-700` : 'text-gray-700'}`}>{title}</span>
             <p className={`text-[9px] font-semibold mt-0.5 whitespace-nowrap ${active ? `text-${color}-600/80` : 'text-gray-400'}`}>{PERIOD_LABELS[category]}</p>
         </div>
         <div className="flex items-baseline gap-1 mt-3">
            <span className="text-xs text-gray-400 font-medium">₹</span>
            <span className={`text-lg md:text-xl font-black ${active ? `text-${color}-900` : 'text-gray-900'}`}>{amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
        </div>
      </button>
  );

  const ActionCard = ({ item }) => {
    const theme = {
        overdue:  { border: "bg-red-500", badge: "bg-red-50 text-red-700 border-red-200" },
        due_soon: { border: "bg-orange-500", badge: "bg-orange-50 text-orange-700 border-orange-200" },
        upcoming: { border: "bg-blue-500", badge: "bg-blue-50 text-blue-700 border-blue-200" },
        one_year: { border: "bg-purple-500", badge: "bg-purple-50 text-purple-700 border-purple-200" },
        future:   { border: "bg-gray-400", badge: "bg-gray-50 text-gray-700 border-gray-200" }
    }[item.category] || { border: "bg-gray-300", badge: "bg-gray-100 text-gray-700" };

    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col overflow-hidden hover:shadow-xl transition-all h-full relative group duration-300">
         <div className={`h-1.5 w-full ${theme.border}`}></div>
         
         <div className="p-4 md:p-6 flex flex-col flex-1">
           {/* Header */}
           <div className="flex justify-between items-start mb-5 relative">
              <div className="w-[85%]">
                  <h3 className="font-extrabold text-gray-900 text-lg md:text-xl leading-tight truncate">{item.investorName}</h3>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      {/* IMPROVED ID BADGE: Larger, Bolder, Better Contrast */}
                      <span className="text-xs md:text-sm font-black text-indigo-800 bg-indigo-100 px-3 py-1 rounded-md border border-indigo-200 tracking-wide shadow-sm">
                          {item.investId || item.displayId}
                      </span>
                  </div>
              </div>
              
              <button 
                  onClick={() => downloadCSV([item], `Pending_${item.displayId}.csv`)} 
                  className="absolute top-0 right-0 p-2 rounded-lg text-gray-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors border border-transparent hover:border-emerald-200"
                  title="Export this record to Excel/CSV"
              >
                  <FileSpreadsheet className="w-4 h-4 md:w-5 md:h-5" />
              </button>
           </div>

           {/* Central Financial Data */}
           <div className="mb-5 md:mb-6 mt-1 md:mt-2 bg-slate-50/80 rounded-2xl p-4 md:p-5 border border-slate-100 relative overflow-hidden">
               <div className={`absolute top-0 right-0 px-2.5 py-1 rounded-bl-xl border-l border-b text-[9px] font-black uppercase tracking-wider flex items-center gap-1 ${theme.badge}`}>
                   <Clock className="w-3 h-3" />
                   <span className="hidden sm:inline">{PERIOD_LABELS[item.category]}</span>
               </div>

               <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5 mt-1">BALANCE DUE</p>
               <h2 className={`text-3xl md:text-4xl font-black tracking-tight ${item.category === 'overdue' ? 'text-red-600' : 'text-gray-900'}`}>
                   ₹ {item.balanceDue.toLocaleString('en-IN')}
               </h2>
               
               <div className="flex items-center mt-4 md:mt-5 border-t border-slate-200/80 pt-4">
                   <div className="flex-1">
                       <p className="text-[10px] md:text-xs text-gray-400 font-semibold uppercase">Principal</p>
                       <p className="text-sm md:text-base font-bold text-gray-700 mt-1">₹ {item.principal.toLocaleString('en-IN')}</p>
                   </div>
                   <div className="w-px h-8 md:h-10 bg-slate-200 mx-3 md:mx-5"></div>
                   <div className="flex-1 text-right">
                       <p className="text-[10px] md:text-xs text-gray-400 font-semibold uppercase">Returns</p>
                       <p className="text-sm md:text-base font-bold text-gray-700 mt-1">₹ {item.returns.toLocaleString('en-IN')}</p>
                   </div>
               </div>
           </div>

           {/* Footer & Actions */}
           <div className="mt-auto pt-2">
               <div className="flex items-center justify-between text-xs md:text-sm text-gray-500 mb-4 md:mb-5 bg-white px-3 py-2.5 rounded-xl border border-gray-200 shadow-sm">
                   <div className="flex items-center gap-2">
                       <Calendar className="w-4 h-4 text-gray-400" />
                       <span className="font-medium text-xs">Matures: <strong className="text-gray-800">{item.mDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</strong></span>
                   </div>
                   <span className={`text-[10px] md:text-xs font-black ${item.category === 'overdue' ? 'text-red-500' : 'text-blue-500'}`}>
                       {item.category === 'overdue' ? `${Math.abs(item.daysDiff)} Days Over` : `${item.daysDiff} Days Left`}
                   </span>
               </div>
               
               <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                   <button onClick={() => handleViewDetails(item)} className="col-span-1 border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 text-[11px] md:text-xs font-bold py-2.5 md:py-3 rounded-xl transition-all shadow-sm">Details</button>
                   <button onClick={() => handleReinvest(item)} className="col-span-1 border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 text-[11px] md:text-xs font-bold py-2.5 md:py-3 rounded-xl transition-all shadow-sm">Re-invest</button>
                   <button onClick={() => openPaymentModal(item)} className="col-span-2 md:col-span-1 bg-red-600 hover:bg-red-700 text-white text-xs md:text-sm font-bold py-2.5 md:py-3 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5">Pay</button>
               </div>
           </div>
         </div>
      </div>
    );
  };

  const ActionRow = ({ item }) => {
      const themeStyles = {
          overdue: { badge: 'bg-red-50 text-red-700 border-red-200', button: 'bg-red-600 hover:bg-red-700' },
          due_soon: { badge: 'bg-orange-50 text-orange-700 border-orange-200', button: 'bg-orange-600 hover:bg-orange-700' },
          upcoming: { badge: 'bg-blue-50 text-blue-700 border-blue-200', button: 'bg-blue-600 hover:bg-blue-700' },
          one_year: { badge: 'bg-purple-50 text-purple-700 border-purple-200', button: 'bg-purple-600 hover:bg-purple-700' },
          future: { badge: 'bg-gray-50 text-gray-700 border-gray-200', button: 'bg-slate-600 hover:bg-slate-700' }
      };
      const theme = themeStyles[item.category] || themeStyles.future;

      return (
        <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
            <td className="p-4 md:p-5 whitespace-nowrap">
                <div className="flex flex-col">
                    <span className="font-bold text-gray-900 text-sm md:text-base">{item.investorName}</span>
                    {/* IMPROVED ID BADGE IN TABLE */}
                    <span className="font-mono text-xs md:text-sm font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100 mt-1.5 inline-block w-max tracking-wide">
                        {item.investId || item.displayId}
                    </span>
                </div>
            </td>
            <td className="p-4 md:p-5 whitespace-nowrap">
                <div className="flex flex-col">
                    <span className="text-sm text-gray-800 font-medium">{item.mDate.toLocaleDateString('en-GB')}</span>
                    <span className={`text-[11px] font-bold mt-1 ${item.category === 'overdue' ? 'text-red-500' : 'text-gray-500'}`}>
                       {item.category === 'overdue' ? `${Math.abs(item.daysDiff)} Days Over` : `${item.daysDiff} Days Left`}
                    </span>
                </div>
            </td>
            <td className="p-4 md:p-5 whitespace-nowrap">
                <div className="flex flex-col">
                    <span className={`font-black text-lg ${item.category === 'overdue' ? 'text-red-600' : 'text-gray-900'}`}>
                        ₹ {item.balanceDue.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[11px] text-gray-500 mt-0.5 font-medium">Prin: {item.principal.toLocaleString()} {item.returns > 0 && `+ Ret: ${item.returns.toLocaleString()}`}</span>
                </div>
            </td>
            <td className="p-4 md:p-5 whitespace-nowrap">
                <div className="flex flex-col gap-1 items-start">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border flex items-center gap-1 shadow-sm ${theme.badge}`}>
                        <Clock className="w-3 h-3" /> {item.category.replace('_', ' ')}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400 mt-0.5">{PERIOD_LABELS[item.category]}</span>
                </div>
            </td>
            <td className="p-4 md:p-5 text-right whitespace-nowrap">
                <div className="flex justify-end gap-2.5 items-center">
                    <button onClick={() => downloadCSV([item], `Pending_${item.displayId}.csv`)} className="text-gray-400 hover:text-emerald-600 border border-transparent hover:border-emerald-200 hover:bg-emerald-50 rounded-lg px-2.5 py-2 transition-all" title="Export Row">
                        <Download className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleViewDetails(item)} className="text-xs font-bold text-gray-600 border border-gray-200 rounded-lg px-3.5 py-2 hover:bg-gray-50 transition-colors shadow-sm">View</button>
                    <button onClick={() => handleReinvest(item)} className="text-xs font-bold text-gray-600 border border-gray-200 rounded-lg px-3.5 py-2 hover:bg-gray-50 transition-colors shadow-sm">Re-invest</button>
                    <button onClick={() => openPaymentModal(item)} className={`text-xs font-bold text-white ${theme.button} rounded-lg px-4 py-2 flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all`}>
                        <Banknote className="w-4 h-4"/> Pay
                    </button>
                </div>
            </td>
        </tr>
      );
  };

  return (
    <div className="flex flex-col h-[100dvh] md:h-screen bg-[#F8F9FB] space-y-4 md:space-y-6 p-4 md:p-6 relative">
      
      {/* 1. TOP SUMMARY METRICS */}
      <div className="flex gap-3 md:gap-4 overflow-x-auto pb-2 scrollbar-hide snap-x flex-nowrap shrink-0">
          <StatCard title="Overdue" category="overdue" amount={filteredSummaryStats.overdue} color="red" active={activeTab === 'overdue'} onClick={() => handleTabChange('overdue')} />
          <StatCard title="Due Soon" category="due_soon" amount={filteredSummaryStats.due_soon} color="orange" active={activeTab === 'due_soon'} onClick={() => handleTabChange('due_soon')} />
          <StatCard title="Upcoming" category="upcoming" amount={filteredSummaryStats.upcoming} color="blue" active={activeTab === 'upcoming'} onClick={() => handleTabChange('upcoming')} />
          <StatCard title="1 Year" category="one_year" amount={filteredSummaryStats.one_year} color="purple" active={activeTab === 'one_year'} onClick={() => handleTabChange('one_year')} />
          <StatCard title="Future" category="future" amount={filteredSummaryStats.future} color="gray" active={activeTab === 'future'} onClick={() => handleTabChange('future')} />
          
          <button onClick={() => handleTabChange('all')} className={`shrink-0 snap-start w-[130px] md:w-auto md:flex-1 p-3.5 rounded-xl border transition-all text-left flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 duration-200 ${activeTab === 'all' ? 'bg-gray-900 text-white border-gray-800' : 'bg-white text-gray-900 border-gray-200'}`}>
             <div>
                 <span className={`text-[10px] md:text-[11px] font-bold uppercase ${activeTab === 'all' ? 'text-gray-300' : 'text-gray-400'}`}>Total Pending</span>
                 <p className={`text-[9px] font-semibold mt-0.5 ${activeTab === 'all' ? 'text-gray-400' : 'text-gray-500'}`}>All Accounts</p>
             </div>
             <div><span className="text-lg md:text-xl font-black mt-3 block">₹ {(filteredSummaryStats.all).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span></div>
          </button>

          <button onClick={() => navigate('/paid-history')} className="shrink-0 snap-start w-[130px] md:min-w-[160px] md:w-auto md:flex-1 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-all text-left flex flex-col justify-between shadow-sm group hover:-translate-y-0.5 duration-200">
             <div className="flex items-center gap-1.5">
                 <History className="w-4 h-4 text-emerald-600" />
                 <span className="text-[10px] md:text-[11px] font-bold uppercase text-emerald-700">Settled</span>
             </div>
             <div className="flex items-center justify-between mt-3">
                 <span className="text-sm md:text-base font-black text-emerald-800">History</span>
                 <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
             </div>
          </button>
      </div>

      {/* 2. MAIN LIST AND FILTERS */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 flex flex-col flex-1 overflow-hidden">
        
        {/* Header and Mobile Filter Toggle */}
        <div className="p-4 md:p-5 border-b border-gray-100 flex flex-col md:flex-row md:justify-between gap-4 bg-gray-50/50">
            
            <div className="flex justify-between items-center w-full md:w-auto">
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500"/>
                    <span className="font-extrabold text-sm text-gray-800 tracking-wide">ACTIVE DUES</span>
                </div>
                
                <div className="flex gap-2 items-center md:hidden">
                    <div className="flex bg-gray-100 rounded-lg p-1 border border-gray-200 shadow-inner">
                        <button onClick={() => setViewMode("cards")} className={`p-1.5 rounded-md transition-all ${viewMode==="cards"?"bg-white shadow-sm text-indigo-600":"text-gray-400"}`}><LayoutGrid className="w-4 h-4"/></button>
                        <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-md transition-all ${viewMode==="table"?"bg-white shadow-sm text-indigo-600":"text-gray-400"}`}><TableIcon className="w-4 h-4"/></button>
                    </div>
                    <button 
                        onClick={() => setShowMobileFilters(!showMobileFilters)} 
                        className={`p-2 rounded-lg border transition-colors ${showMobileFilters ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-200 text-gray-600'}`}
                    >
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>
            
            <div className={`${showMobileFilters ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-3 w-full md:w-auto items-stretch md:items-center`}>
                
                <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm px-1 overflow-hidden w-full md:w-auto">
                    <select 
                        value={selectedYear} 
                        onChange={e => setSelectedYear(e.target.value)} 
                        className="flex-1 md:flex-none text-xs md:text-sm text-gray-700 bg-transparent outline-none px-3 py-2 cursor-pointer hover:text-indigo-600 font-medium"
                    >
                        <option value="">Year</option>
                        {availableYears.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                    <div className="w-px h-5 bg-gray-200 mx-1"></div>
                  <select 
                        value={selectedMonth} 
                        onChange={e => setSelectedMonth(e.target.value)} 
                        className="flex-1 md:flex-none text-xs md:text-sm text-gray-700 bg-transparent outline-none px-3 py-2 cursor-pointer hover:text-indigo-600 font-medium"
                    >
                        <option value="">Month</option>
                        {availableMonths.map(monthIndex => (
                            <option key={monthIndex} value={monthIndex}>
                                {MONTH_NAMES[monthIndex]}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                    <select 
                        className="w-full md:w-auto md:min-w-[160px] border border-gray-200 rounded-xl px-3 py-2 text-xs md:text-sm bg-white shadow-sm text-gray-700 outline-none font-medium hover:border-gray-300 transition-colors" 
                        value={selectedInvestor} 
                        onChange={(e) => setSelectedInvestor(e.target.value)}
                    >
                        <option value="">All Filtered Investors</option>
                        {availableInvestors.map(name => (
                            <option key={name} value={name}>{name}</option>
                        ))}
                    </select>

                    <div className="relative w-full md:w-auto">
                        <input 
                          type="text" 
                          placeholder="Search..." 
                          className="w-full md:w-[180px] border border-gray-200 rounded-xl pl-9 pr-3 py-2 text-xs md:text-sm bg-white shadow-sm outline-none hover:border-gray-300 transition-colors" 
                          onChange={e => setSearchTerm(e.target.value)} 
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                </div>

                <div className="hidden md:flex gap-3 items-center">
                    <div className="flex bg-gray-100 rounded-xl p-1 border border-gray-200 shadow-inner">
                        <button onClick={() => setViewMode("cards")} className={`p-1.5 rounded-lg transition-all ${viewMode==="cards"?"bg-white shadow-sm text-indigo-600":"text-gray-500 hover:text-gray-700"}`}><LayoutGrid className="w-4 h-4"/></button>
                        <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-lg transition-all ${viewMode==="table"?"bg-white shadow-sm text-indigo-600":"text-gray-500 hover:text-gray-700"}`}><TableIcon className="w-4 h-4"/></button>
                    </div>
                    <button 
                        onClick={() => downloadCSV(displayList, `Pending_Dues_Export.csv`)}
                        className="flex items-center justify-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold transition-all shadow-sm hover:shadow"
                    >
                        <Download className="w-4 h-4" /> Export
                    </button>
                </div>

                <button 
                    onClick={() => downloadCSV(displayList, `Pending_Dues_Export.csv`)}
                    className="md:hidden flex items-center justify-center gap-1.5 px-3 py-2.5 w-full bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold shadow-sm mt-1"
                >
                    <Download className="w-4 h-4" /> Export Filtered Data
                </button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#F8F9FB] p-4 md:p-6 custom-scrollbar">
            <div className="max-w-[1600px] mx-auto">
                {displayList.length === 0 ? (
                    <div className="text-center p-10 md:p-16 bg-white rounded-2xl border border-dashed border-gray-200 shadow-sm">
                        <AlertCircle className="w-12 h-12 md:w-16 md:h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg md:text-xl font-extrabold text-gray-900">No Pending Dues Found</h3>
                        <p className="text-gray-500 text-sm md:text-base mt-2 font-medium">Everything is settled or doesn't match your timeline filters.</p>
                    </div>
                ) : viewMode === 'cards' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 pt-1">
                        {displayList.map((item, i) => <ActionCard key={`${item.uniqueKey}_${i}`} item={item} />)}
                    </div>
                ) : (
                    <div className="w-full overflow-x-auto bg-white rounded-2xl shadow-sm border border-gray-200">
                        <table className="w-full min-w-[900px] text-left">
                            <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider"><tr className="border-b border-gray-200"><th className="p-4 md:p-5">Investment ID</th><th className="p-4 md:p-5">Timeline</th><th className="p-4 md:p-5">Balance Due</th><th className="p-4 md:p-5">Category</th><th className="p-4 md:p-5 text-right">Action</th></tr></thead>
                            <tbody>{displayList.map((item, i) => <ActionRow key={`${item.uniqueKey}_${i}`} item={item} />)}</tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
      </div>
      
      {/* 3. PAYMENT MODAL */}
      {paymentModal.isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
                  <div className="mb-6 md:mb-8">
                      <h3 className="font-black text-2xl md:text-3xl text-gray-900 flex items-center gap-2">
                          <Banknote className="w-7 h-7 md:w-8 md:h-8 text-emerald-600" /> Settle Payment
                      </h3>
                      <p className="text-gray-500 text-sm md:text-base font-medium mt-1.5 flex gap-2 items-center">
                        <span className="font-bold text-gray-700 bg-gray-100 px-2 py-0.5 rounded">{paymentModal.item?.investId || paymentModal.item?.displayId}</span> 
                        • {paymentModal.item?.investorName}
                      </p>
                  </div>
                  
             {/* Inside the Payment Modal, replace the emerald-50 div */}
<div className="bg-emerald-50 p-5 md:p-6 rounded-2xl border border-emerald-100 mb-6 md:mb-8 shadow-sm">
    <div className="flex justify-between items-start mb-4">
        <div>
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Total Balance Due</p>
            <h2 className="text-4xl md:text-5xl font-black text-emerald-700 tracking-tight">
                ₹{paymentModal.item?.balanceDue?.toLocaleString('en-IN')}
            </h2>
        </div>
        
        {/* --- LIVE STATUS BADGE --- */}
      {/* --- LIVE STATUS BADGE --- */}
        <div className={`px-3 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 transition-colors ${
            Number(payData.amount) >= 1
                ? 'bg-green-100 text-green-800 border-green-200'
                : 'bg-red-100 text-red-800 border-red-200'
        }`}>
            {Number(payData.amount) >= 1 ? (
                <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> PAID
                </>
            ) : (
                <>
                    <AlertCircle className="w-3.5 h-3.5" /> UNPAID
                </>
            )}
        </div>
       
    </div>
    
    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-emerald-200/50">
        <div>
            <p className="text-[10px] font-bold text-emerald-600/70 uppercase">Principal Pending</p>
            <p className="text-lg font-bold text-emerald-800">₹{paymentModal.item?.principal?.toLocaleString('en-IN')}</p>
        </div>
        <div className="text-right">
            <p className="text-[10px] font-bold text-emerald-600/70 uppercase">Returns Pending</p>
            <p className="text-lg font-bold text-emerald-800">₹{paymentModal.item?.returns?.toLocaleString('en-IN')}</p>
        </div>
    </div>
</div>
<form onSubmit={handlePaymentSubmit} className="space-y-5 md:space-y-6">
    
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Has Payment Been Made?</label>
            <select 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base transition-all hover:border-gray-300 cursor-pointer"
                value={Number(payData.amount) >= 1 ? true : payData.status} 
                onChange={(e) => setPayData({...payData, status: e.target.value === "true"})}
            >
                <option value={true}>Paid</option>
                <option value={false}>Unpaid</option>
            </select>
        </div>
        
        <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Deduct from Total?</label>
            <select 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base transition-all hover:border-gray-300 cursor-pointer"
                value={payData.deductFromTotal} 
                onChange={(e) => setPayData({...payData, deductFromTotal: e.target.value === "true"})}
            >
                <option value={true}>Yes</option>
                <option value={false}>No</option>
            </select>
        </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Initial Amount Paid</label>
            <input 
                type="number" 
                required 
                value={payData.amount} 
                onChange={(e) => {
                    const newAmount = e.target.value;
                    // Auto-flip status to true if they type a number > 0
                    setPayData({
                        ...payData, 
                        amount: newAmount, 
                        status: Number(newAmount) > 0 ? true : false 
                    });
                }} 
                disabled={isSubmitting} 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
            />
        </div>
        <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Paid Date</label>
            <input 
                type="date" 
                required 
                value={payData.date} 
                onChange={(e) => setPayData({...payData, date: e.target.value})} 
                disabled={isSubmitting} 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
            />
        </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Paid Transaction ID</label>
            <input 
                type="text" 
                minLength="12" 
                maxLength="22" 
                title="If provided, Transaction ID must be between 12 and 22 characters"
                placeholder="e.g. UTR123456789" 
                value={payData.paidTransactionId} 
                onChange={(e) => setPayData({...payData, paidTransactionId: e.target.value})} 
                disabled={isSubmitting} 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
            />
        </div>
        <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Paid Account Number</label>
            <input 
                type="text" 
                minLength="4"  
                maxLength="18" 
                title="If provided, Account Number must be between 9 and 18 digits"
                placeholder="e.g. 1234567890" 
                value={payData.paidAccountNumber} 
                onChange={(e) => setPayData({...payData, paidAccountNumber: e.target.value})} 
                disabled={isSubmitting} 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
            />
        </div>
    </div>

    <div className="space-y-2">
        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Payment Status Note</label>
        <input 
            type="text" 
            required 
            placeholder="eg. paid to investor via UTR..." 
            value={payData.notes} 
            onChange={(e) => setPayData({...payData, notes: e.target.value})} 
            disabled={isSubmitting} 
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300" 
        />
    </div>

    <div className="flex flex-col sm:flex-row gap-3 pt-4 md:pt-6">
        <button type="button" onClick={() => setPaymentModal({isOpen:false, item:null})} disabled={isSubmitting} className="order-last sm:order-first flex-1 text-gray-500 py-3.5 md:py-4 font-bold hover:bg-gray-100 rounded-2xl transition-colors text-sm md:text-base disabled:opacity-50">Cancel</button>
        <button type="submit" disabled={isSubmitting} className="flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 md:py-4 rounded-2xl font-bold shadow-lg shadow-emerald-600/20 flex justify-center items-center gap-2 text-base md:text-lg transition-all disabled:opacity-75 disabled:cursor-not-allowed active:scale-[0.98]">
            {isSubmitting ? "Processing..." : "Submit & Mark Paid"}
        </button>
    </div>
</form>
              </div>
          </div>
      )}
    </div>
  );
};

export default MaturityNotification;