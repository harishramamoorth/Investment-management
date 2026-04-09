import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutGrid, Table as TableIcon, Filter, User, 
  CheckCircle, Search, Wallet, XCircle, ArrowRightCircle,
  FileSpreadsheet, Calendar, Receipt
} from "lucide-react";

import API from '../../axios';
import { processPaidHistory } from '../../utils/financialUtils';
import { useData } from '../../context/DataContext'; 

const PaidInvestments = () => { 
  // 1. CALL HOOKS FIRST (Fixes the initialization crash)
  const navigate = useNavigate();
  const { individualSummaryContext } = useData();

  const [viewMode, setViewMode] = useState("table"); 
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInvestor, setSelectedInvestor] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [editModal, setEditModal] = useState({
      isOpen: false,
      recordId: "",
      investId: "",
      investorName: "",
      paidTransactionId: "",
      paidAccountNumber: ""
  });
  const [isEditSubmitting, setIsEditSubmitting] = useState(false);
  
  // --- DATE RANGE STATE ---
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  // 2. NOW IT IS SAFE TO USE THE CONTEXT
// Automatically generates years based on your actual data + current year
  const availableYears = useMemo(() => {
      const years = new Set();
      const currentYear = new Date().getFullYear();
      years.add(currentYear);
      
      (individualSummaryContext || []).forEach(inv => {
          if (inv.paidInvestmentDate) years.add(new Date(inv.paidInvestmentDate).getFullYear());
          if (inv.paidReturnsDate) years.add(new Date(inv.paidReturnsDate).getFullYear());
      });
      return Array.from(years).sort((a,b) => b - a);
  }, [individualSummaryContext]);

  // --- NEW: Automatically generates ONLY the months that have data ---
  const availableMonths = useMemo(() => {
      const months = new Set();
      
      (individualSummaryContext || []).forEach(inv => {
          const processDate = (dateStr) => {
              if (!dateStr) return;
              const d = new Date(dateStr);
              if (isNaN(d.getTime())) return;
              
              // Smart Filter: If a year is selected, ONLY show months that have data in that specific year!
              if (selectedYear && d.getFullYear().toString() !== selectedYear.toString()) return;
              
              months.add(d.getMonth());
          };

          processDate(inv.paidInvestmentDate);
          processDate(inv.paidReturnsDate);
      });
      
      // Sorts months chronologically (0 to 11 / Jan to Dec)
      return Array.from(months).sort((a, b) => a - b); 
  }, [individualSummaryContext, selectedYear]);
  // 3. DATA PROCESSING
  const groupedInvestors = useMemo(() => {
      let data = processPaidHistory(individualSummaryContext || []);

      if (selectedInvestor) {
          data = data.filter(g => g.investorName === selectedInvestor);
      }

      // --- YEAR & MONTH FILTER ---
      if (selectedYear || selectedMonth !== "") {
          data = data.filter(group => {
              return group.paidIds.some(idObj => {
                  if (!idObj.latestPaidDate) return false;
                  const paidDate = new Date(idObj.latestPaidDate);
                  
                  const matchYear = selectedYear ? paidDate.getFullYear().toString() === selectedYear.toString() : true;
                  const matchMonth = selectedMonth !== "" ? paidDate.getMonth().toString() === selectedMonth.toString() : true;
                  
                  return matchYear && matchMonth;
              });
          });
      }

      // --- DEEP SEARCH ENGINE ---
      if (searchTerm) {
          const terms = searchTerm.toLowerCase().split(' ').filter(Boolean); 
          
          data = data.filter(g => {
              const groupName = (g.investorName || "").toLowerCase();
              const groupTotal = g.totalPaidAmount?.toString() || "";
              const groupDue = g.overallBalanceDue?.toString() || "";
              const statusLabel = g.overallBalanceDue <= 0 ? "settled" : "active";

              return terms.every(term => {
                  const matchesText = groupName.includes(term) || statusLabel.includes(term);
                  
                  const cleanTermNum = term.replace(/[,₹]/g, '');
                  const matchesNumeric = cleanTermNum && (groupTotal.includes(cleanTermNum) || groupDue.includes(cleanTermNum));
                  
                  const matchesDeep = g.paidIds.some(idObj => {
                      const idMatch = (idObj.displayId || "").toLowerCase().includes(term);
                      const txnMatch = (idObj.paidTransactionId || idObj.transactionId || "").toLowerCase().includes(term);
                      const accMatch = (idObj.paidAccountNumber || idObj.accountNumber || "").toLowerCase().includes(term);
                      
                      let dateMatch = false;
                      if (idObj.latestPaidDate) {
                          const dateObj = idObj.latestPaidDate;
                          const exactDate = dateObj.toLocaleDateString('en-GB'); 
                          const monthDate = dateObj.toLocaleString('en-US', { month: 'short', year: 'numeric' }).toLowerCase();
                          dateMatch = exactDate.includes(term) || monthDate.includes(term);
                      }

                      return idMatch || txnMatch || accMatch || dateMatch;
                  });

                  return matchesText || matchesNumeric || matchesDeep;
              });
          });
      }
      return data;
  }, [individualSummaryContext, searchTerm, selectedInvestor, selectedYear, selectedMonth]);

  const totalLifetimePayouts = useMemo(() => {
      return groupedInvestors.reduce((sum, group) => sum + group.totalPaidAmount, 0);
  }, [groupedInvestors]);

  // --- EXCEL / CSV DOWNLOAD ENGINE (FLAT STRUCTURE) ---
  const downloadExcel = () => {
      if (groupedInvestors.length === 0) return alert("No data to download");

      const periodString = `Report Period: ${selectedMonth !== "" ? MONTH_NAMES[selectedMonth] : 'All Months'} ${selectedYear || 'All Years'}`;

      const headers = [
          "Investor Name",
          "Account ID",
          "Investor Status",
          "Payment Date",
          "Transaction Reference",
          "Bank Account Number",
          "Investor Total Principal (₹)",
          "Investor Total Settled (₹)",
          "Investor Outstanding Due (₹)"
      ];

      const rows = [];

      groupedInvestors.forEach(g => {
          const isFullySettled = g.overallBalanceDue <= 0;
          const investorStatus = isFullySettled ? "Fully Settled" : "Active";

          g.paidIds.forEach((idObj, index) => {
              const txnId = idObj.paidTransactionId || idObj.transactionId || "-";
              const accNum = idObj.paidAccountNumber || idObj.accountNumber || "-";
              const pDate = idObj.latestPaidDate ? idObj.latestPaidDate.toLocaleDateString('en-GB') : "Pending";
              const showTotals = index === 0;

              rows.push([
                  `"${g.investorName}"`, 
                  `"${idObj.displayId}"`, 
                  `"${investorStatus}"`, 
                  `"${pDate}"`,
                  `"${txnId}"`, 
                  `"${accNum}"`, 
                  showTotals ? `"${g.totalPrincipal.toLocaleString('en-IN')}"` : '""',
                  showTotals ? `"${g.totalPaidAmount.toLocaleString('en-IN')}"` : '""',
                  showTotals ? `"${g.overallBalanceDue.toLocaleString('en-IN')}"` : '""'
              ]);
          });
      });

      const csvContent = [
          `"${periodString}"`, 
          "", 
          headers.join(','), 
          ...rows.map(r => r.join(','))
      ].join('\n');
      
      const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `Settled_Payouts_Report_${new Date().toLocaleDateString('en-GB')}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const uniqueInvestors = useMemo(() => {
      const names = processPaidHistory(individualSummaryContext || []).map(g => g.investorName);
      return [...new Set(names)].sort();
  }, [individualSummaryContext]);

  const handleViewDetails = (group) => navigate(`/investor/${group.investorId?._id || group.investorId}`);

  const openEditModal = (recordId, investId, investorName, paidTransactionId, paidAccountNumber) => {
      setEditModal({
          isOpen: true,
          recordId,
          investId,
          investorName,
          paidTransactionId: paidTransactionId || "",
          paidAccountNumber: paidAccountNumber || ""
      });
  };

  const closeEditModal = () => {
      setEditModal({
          isOpen: false,
          recordId: "",
          investId: "",
          investorName: "",
          paidTransactionId: "",
          paidAccountNumber: ""
      });
  };

  const handleEditSubmit = async (e) => {
      e.preventDefault();
      if (!editModal.recordId) return;

      setIsEditSubmitting(true);
      try {
          await API.put(`/individualSummary/${editModal.recordId}`, {
              paidTransactionId: editModal.paidTransactionId,
              paidAccountNumber: editModal.paidAccountNumber
          });

          window.location.reload();
      } catch (error) {
          console.error("Error saving payment details:", error);
          alert("Unable to save transaction details. Check console for details.");
          setIsEditSubmitting(false);
      }
  };

  // --- UI COMPONENTS ---
  const GroupedCard = ({ group }) => {
    const isFullySettled = group.overallBalanceDue <= 0;
    const themeColor = isFullySettled ? 'emerald' : 'blue';
    const statusText = isFullySettled ? 'FULLY SETTLED' : 'ACTIVE INVESTOR';

    return (
        <div className={`bg-white rounded-xl shadow-sm border border-${themeColor}-100 flex flex-col overflow-hidden hover:shadow-md transition-all h-full`}>
           <div className={`h-1.5 w-full bg-${themeColor}-500`}></div>
           
           <div className="p-4 md:p-5 flex flex-col flex-1">
             <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 md:gap-3">
                   <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full bg-${themeColor}-50 flex items-center justify-center border border-${themeColor}-100 text-${themeColor}-600 shrink-0`}>
                      <User className="w-4 h-4 md:w-5 md:h-5" />
                   </div>
                   <div>
                      <h3 className="font-extrabold text-gray-900 text-base md:text-lg leading-tight truncate max-w-[150px] md:max-w-[200px]">{group.investorName}</h3>
                      <p className="text-[9px] md:text-[10px] text-gray-500 font-medium mt-0.5">
                          {group.paidIds.length} Paid Account{group.paidIds.length > 1 ? 's' : ''} 
                      </p>
                   </div>
                </div>
                <div className={`text-[9px] md:text-[10px] font-black uppercase tracking-wider text-${themeColor}-700 bg-${themeColor}-50 px-1.5 md:px-2 py-1 rounded border border-${themeColor}-100 flex items-center gap-1 whitespace-nowrap`}>
                    {isFullySettled ? <CheckCircle className="w-3 h-3" /> : <Wallet className="w-3 h-3" />} 
                    <span className="hidden sm:inline">{statusText}</span>
                    <span className="sm:hidden">{isFullySettled ? 'SETTLED' : 'ACTIVE'}</span>
                </div>
             </div>

             <div className="mb-4">
                 <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">Accounts Paid Details:</p>
                 <div className="flex flex-col gap-2 max-h-[160px] overflow-y-auto pr-1 custom-scrollbar">
                     {group.paidIds.map((idObj, idx) => {
                         const txnId = idObj.paidTransactionId || idObj.transactionId;
                         const accNum = idObj.paidAccountNumber || idObj.accountNumber;
                         
                         return (
                             <div key={idx} className={`flex flex-col p-3 rounded-xl border ${!idObj.isMatured ? 'bg-green-50/40 border-green-200' : 'bg-red-50/40 border-red-200'}`}>
                                 <div className="flex items-center justify-between w-full">
                                     <div className={`flex items-center gap-1.5 ${!idObj.isMatured ? 'text-green-700' : 'text-red-700'}`}>
                                         {!idObj.isMatured ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                         <span className="font-bold text-sm tracking-wide">{idObj.displayId}</span>
                                     </div>
                                     <div className={`text-[10px] font-semibold opacity-90 ${!idObj.isMatured ? 'text-green-800' : 'text-red-800'}`}>
                                         {idObj.latestPaidDate ? `Paid on: ${idObj.latestPaidDate.toLocaleDateString('en-GB')}` : 'Date N/A'}
                                     </div>
                                 </div>
                                 
                                 <div className="flex flex-wrap items-center gap-2 mt-2 pt-2 border-t border-black/5 w-full">
                                     {txnId && (
                                         <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-medium border ${!idObj.isMatured ? 'bg-green-100/50 border-green-200/50 text-green-700' : 'bg-red-100/50 border-red-200/50 text-red-700'}`}>
                                             <span className="opacity-60 uppercase text-[9px]">Txn</span> 
                                             <span className="font-bold tracking-tight">{txnId}</span>
                                         </div>
                                     )}
                                     {accNum && (
                                         <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-medium border ${!idObj.isMatured ? 'bg-green-100/50 border-green-200/50 text-green-700' : 'bg-red-100/50 border-red-200/50 text-red-700'}`}>
                                             <span className="opacity-60 uppercase text-[9px]">A/C</span> 
                                             <span className="font-bold tracking-tight">{accNum}</span>
                                         </div>
                                     )}
                                     {!txnId && !accNum && (
                                         <span className="text-[10px] font-medium text-slate-400 italic">Pending Details</span>
                                     )}
                                     {idObj.recordId && (
                                         <button
                                             type="button"
                                             onClick={() => openEditModal(idObj.recordId, idObj.displayId, group.investorName, idObj.paidTransactionId, idObj.paidAccountNumber)}
                                             className="text-[10px] font-bold text-slate-600 border border-slate-200 rounded-full px-2 py-1 hover:bg-slate-100 transition"
                                         >
                                             Edit
                                         </button>
                                     )}
                                 </div>
                             </div>
                         );
                     })}
                 </div>
             </div>
    
             <div className="mb-5 bg-slate-50 p-3 md:p-4 rounded-xl border border-slate-100 relative overflow-hidden">
                 <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-3 border-b border-gray-200 pb-3 gap-2">
                     <div>
                         <p className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Paid Amount</p>
                         <h2 className={`text-2xl md:text-3xl font-black tracking-tight text-${themeColor}-600`}>
                             ₹ {group.totalPaidAmount.toLocaleString('en-IN')}
                         </h2>
                     </div>
                     {!isFullySettled && group.overallBalanceDue > 0 && (
                         <div className="sm:text-right">
                             <p className="text-[9px] md:text-[10px] font-bold text-red-400 uppercase tracking-widest mb-1">Overall Balance Due</p>
                             <h3 className="text-lg md:text-xl font-bold tracking-tight text-red-600">
                                 ₹ {group.overallBalanceDue.toLocaleString('en-IN')}
                             </h3>
                         </div>
                     )}
                 </div>
                 
                 <div className="grid grid-cols-2 gap-2 md:gap-4 mt-2">
                     <div>
                         <p className="text-[9px] md:text-[10px] text-gray-400 font-semibold uppercase">Overall Principal</p>
                         <p className="text-xs md:text-sm font-bold text-gray-700 mt-0.5">₹ {group.totalPrincipal.toLocaleString('en-IN')}</p>
                     </div>
                     <div className="text-right">
                         <p className="text-[9px] md:text-[10px] text-gray-400 font-semibold uppercase">Overall Returns</p>
                         <p className="text-xs md:text-sm font-bold text-gray-700 mt-0.5">₹ {group.totalReturns.toLocaleString('en-IN')}</p>
                     </div>
                 </div>
             </div>
    
             <div className="mt-auto pt-2 flex justify-end">
                 <button onClick={() => handleViewDetails(group)} className="flex items-center gap-1.5 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-indigo-600 text-[11px] md:text-xs font-bold px-4 md:px-5 py-2 md:py-2.5 rounded-lg transition-colors shadow-sm w-full justify-center">
                     <span>Open Investor Profile</span>
                     <ArrowRightCircle className="w-4 h-4" />
                 </button>
             </div>
           </div>
        </div>
      );
  }

  const GroupedRow = ({ group }) => {
    const isFullySettled = group.overallBalanceDue <= 0;
    const themeColor = isFullySettled ? 'emerald' : 'blue';
    const statusText = isFullySettled ? 'FULLY SETTLED' : 'ACTIVE INVESTOR';

    // CALCULATE PERIOD
    const validDates = group.paidIds
        .map(id => id.latestPaidDate ? new Date(id.latestPaidDate) : null)
        .filter(d => d && !isNaN(d.getTime()));
    
    let periodDisplay = "N/A";
    if (validDates.length > 0) {
        const minDate = new Date(Math.min(...validDates));
        const maxDate = new Date(Math.max(...validDates));
        
        if (minDate.getTime() === maxDate.getTime()) {
            periodDisplay = minDate.toLocaleDateString('en-GB'); 
        } else {
            periodDisplay = `${minDate.toLocaleDateString('en-GB')} to ${maxDate.toLocaleDateString('en-GB')}`;
        }
    }

    return (
        <tr className={`border-b border-slate-100 hover:bg-slate-50/80 transition-all duration-200 group/row`}>
            
            {/* 1. INVESTOR & ACCOUNTS */}
            <td className="px-4 py-5 min-w-[240px] align-top">
                <div className="flex flex-col">
                    <span className="text-[14px] font-extrabold text-slate-800 mb-2">{group.investorName}</span>
                    <div className="flex flex-col gap-2 mt-1">
                         {group.paidIds.map((idObj, idx) => (
                             <div key={idx} className={`px-3.5 flex flex-col w-fit min-w-[180px] h-[46px] justify-center rounded-lg border-l-4 border-y border-r border-y-slate-200 border-r-slate-200 bg-white shadow-sm ${!idObj.isMatured ? 'border-l-emerald-500' : 'border-l-rose-500'}`}>
                                 <div className="flex items-center justify-between w-full gap-6">
                                     <span className={`text-[11px] font-bold flex items-center gap-1.5 ${!idObj.isMatured ? 'text-emerald-700' : 'text-rose-700'}`}>
                                         {!idObj.isMatured ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />} 
                                         {idObj.displayId}
                                     </span>
                                     <span className="text-[10px] font-medium text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded">
                                         {idObj.latestPaidDate ? idObj.latestPaidDate.toLocaleDateString('en-GB') : 'N/A'}
                                     </span>
                                 </div>
                             </div>
                         ))}
                    </div>
                </div>
            </td>

            {/* 2. TOTAL SETTLED */}
            <td className="px-4 py-5 whitespace-nowrap align-top">
                <div className="flex flex-col mt-8">
                    <span className={`font-black text-lg text-${themeColor}-600 tracking-tight`}>
                        ₹ {group.totalPaidAmount.toLocaleString('en-IN')}
                    </span>
                </div>
            </td>

            {/* 3. OUTSTANDING BALANCE */}
            <td className="px-4 py-5 min-w-[160px] align-top">
                <div className="flex flex-col items-start gap-1 mt-8">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider text-${themeColor}-700 bg-${themeColor}-50 border border-${themeColor}-100`}>
                        {isFullySettled ? <CheckCircle className="w-3 h-3" /> : <Wallet className="w-3 h-3" />}
                        {statusText}
                    </span>
                    {!isFullySettled && group.overallBalanceDue > 0 && (
                        <span className="text-[10px] font-bold text-rose-600 mt-1.5 ml-1">
                            Due: ₹{group.overallBalanceDue.toLocaleString('en-IN')}
                        </span>
                    )}
                </div>
            </td>
            
            {/* 4. PAYMENT TIMELINE */}
            <td className="px-4 py-5 whitespace-nowrap align-top">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-600 mt-8">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    {periodDisplay}
                </div>
            </td>

            {/* 5. PAYMENT VERIFICATION */}
            <td className="px-4 py-5 min-w-[280px] align-top">
                <div className="flex flex-col gap-2 mt-8">
                     {group.paidIds.map((idObj, idx) => {
                         const txnId = idObj.paidTransactionId || idObj.transactionId;
                         const accNum = idObj.paidAccountNumber || idObj.accountNumber;
                         
                         return (
                             <div key={`verify-${idx}`} className="flex items-center gap-3 h-[46px] group-hover/row:bg-white p-1.5 rounded-lg transition-colors">
                                 {/* ID Tag */}
                                 <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded w-14 text-center shrink-0">
                                     {idObj.displayId}
                                 </span>
                                 
                                 <div className="flex flex-wrap items-center gap-2">
                                     {txnId && (
                                         <div className="flex items-center gap-1.5">
                                             <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Txn</span> 
                                             <span className="text-[11px] font-bold text-slate-700">{txnId}</span>
                                         </div>
                                     )}
                                     {txnId && accNum && <span className="text-slate-300 mx-1">|</span>}
                                     {accNum && (
                                         <div className="flex items-center gap-1.5">
                                             <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">A/C</span> 
                                             <span className="text-[11px] font-bold text-slate-700">{accNum}</span>
                                         </div>
                                     )}
                                     {!txnId && !accNum && (
                                         <span className="text-[10px] font-medium text-slate-400 italic">Pending Details</span>
                                     )}
                                     {idObj.recordId && (
                                         <button
                                             type="button"
                                             onClick={() => openEditModal(idObj.recordId, idObj.displayId, group.investorName, idObj.paidTransactionId, idObj.paidAccountNumber)}
                                             className="text-[10px] font-bold text-slate-600 border border-slate-200 rounded-full px-2 py-1 hover:bg-slate-100 transition"
                                         >
                                             Edit
                                         </button>
                                     )}
                                 </div>
                             </div>
                         );
                     })}
                </div>
            </td>

            {/* 6. ACTION */}
            <td className="px-4 py-5 text-right whitespace-nowrap align-top">
                <button onClick={() => handleViewDetails(group)} className="mt-8 text-xs font-bold text-slate-600 border border-slate-200 rounded-lg px-4 py-2 hover:bg-slate-100 hover:text-indigo-600 transition-all bg-white shadow-sm inline-flex items-center gap-1.5">
                    Profile <ArrowRightCircle className="w-3.5 h-3.5" />
                </button>
            </td>
        </tr>
    );
  }

  return (
    <div className="flex flex-col h-[100dvh] bg-[#F8F9FB] md:space-y-6 space-y-3 p-3 md:p-6 relative">
      
      {/* HEADER SUMMARY */}
      <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-emerald-100 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
          <div>
              <h1 className="text-xl md:text-2xl font-black text-gray-900 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 md:w-7 md:h-7 text-emerald-500" />
                  Settled Payouts
              </h1>
              <p className="text-gray-500 text-xs md:text-sm mt-1">Investor-level view of completed payments.</p>
          </div>
          <div className="text-left md:text-right bg-emerald-50 px-4 py-3 md:px-6 rounded-xl border border-emerald-100 flex md:block items-center justify-between">
              <p className="text-[10px] md:text-[11px] font-bold text-emerald-700 uppercase tracking-widest mb-0 md:mb-1">
                  {selectedYear || selectedMonth !== "" || searchTerm ? 'Filtered Payouts' : 'Total Lifetime Payouts'}
              </p>
              <h2 className="text-xl md:text-3xl font-black text-emerald-600">₹ {totalLifetimePayouts.toLocaleString('en-IN')}</h2>
          </div>
      </div>

      {/* FILTERS & LIST */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col flex-1 overflow-hidden">
        
        {/* Mobile Filter Toggle & Header */}
        <div className="p-3 md:p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between md:items-center gap-3 bg-slate-50/50">
            
            <div className="flex justify-between items-center w-full md:w-auto">
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-gray-500"/>
                    <span className="font-bold text-sm text-gray-700">FILTERS</span>
                </div>
                
                {/* Mobile specific toggles */}
                <div className="flex gap-2 items-center md:hidden">
                    <div className="flex bg-gray-100 rounded-lg p-1 border border-gray-200">
                        <button onClick={() => setViewMode("cards")} className={`p-1.5 rounded-md ${viewMode==="cards"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`}><LayoutGrid className="w-3.5 h-3.5"/></button>
                        <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-md ${viewMode==="table"?"bg-white text-emerald-600 shadow-sm":"text-gray-400"}`}><TableIcon className="w-3.5 h-3.5"/></button>
                    </div>
                    <button 
                        onClick={() => setShowMobileFilters(!showMobileFilters)} 
                        className={`p-2 rounded-lg border ${showMobileFilters ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-gray-200 text-gray-600'}`}
                    >
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>
            
            {/* Expanded Filters */}
            <div className={`${showMobileFilters ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-3 w-full md:w-auto items-stretch md:items-center`}>
                
                <div className="flex items-center bg-white border border-gray-200 rounded-lg shadow-sm px-1 overflow-hidden w-full md:w-auto focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all">
                    <Calendar className="w-4 h-4 text-gray-400 ml-2 shrink-0" />
                    
                    <select 
                        value={selectedYear} 
                        onChange={e => setSelectedYear(e.target.value)} 
                        className="flex-1 md:flex-none text-xs md:text-sm text-gray-700 bg-transparent outline-none pl-2 pr-1 py-1.5 cursor-pointer hover:text-emerald-600 font-medium"
                    >
                        <option value="">Year</option>
                        {availableYears.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                    
                    <div className="w-px h-4 bg-gray-200 mx-1"></div>
                    
              <select 
                        value={selectedMonth} 
                        onChange={e => setSelectedMonth(e.target.value)} 
                        className="flex-1 md:flex-none text-xs md:text-sm text-gray-700 bg-transparent outline-none pl-2 pr-1 py-1.5 cursor-pointer hover:text-emerald-600 font-medium"
                    >
                        <option value="">Month</option>
                        {/* NEW: Now it maps over availableMonths instead of all 12 months */}
                        {availableMonths.map(monthIndex => (
                            <option key={monthIndex} value={monthIndex}>
                                {MONTH_NAMES[monthIndex]}
                            </option>
                        ))}
                    </select>
                    {/* Instant Clear Button */}
                    {(selectedYear || selectedMonth !== "") && (
                        <button 
                            onClick={() => { setSelectedYear(""); setSelectedMonth(""); }}
                            className="p-1 ml-1 mr-1 text-gray-300 hover:text-red-500 rounded-full transition-colors shrink-0"
                            title="Clear Date Filter"
                        >
                            <XCircle className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>

                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                    <select className="border border-gray-200 rounded-lg px-3 py-2 md:py-1.5 text-sm bg-white text-gray-700 w-full md:min-w-[150px] shadow-sm outline-none" value={selectedInvestor} onChange={(e) => setSelectedInvestor(e.target.value)}>
                        <option value="">All Investors</option>
                        {uniqueInvestors.map(name => <option key={name} value={name}>{name}</option>)}
                    </select>
                    
                    <div className="relative w-full md:w-auto">
                        <Search className="w-3.5 h-3.5 md:w-4 md:h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="text" placeholder="Search..." className="border border-gray-200 rounded-lg pl-8 pr-3 py-2 md:py-1.5 text-sm bg-white shadow-sm outline-none w-full md:w-[150px]" onChange={e => setSearchTerm(e.target.value)} />
                    </div>
                </div>

                {/* Desktop view toggles & Export */}
                <div className="hidden md:flex items-center gap-3">
                    <button 
                        onClick={downloadExcel} 
                        className="flex items-center justify-center gap-2 px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg text-xs font-bold shadow-sm transition-all whitespace-nowrap"
                    >
                        <FileSpreadsheet className="w-4 h-4" /> Export
                    </button>
                    <div className="flex bg-gray-100 rounded-lg p-1 border border-gray-200 shadow-inner">
                        <button onClick={() => setViewMode("cards")} className={`p-1.5 rounded-md transition-all ${viewMode==="cards"?"bg-white shadow-sm text-emerald-600":"text-gray-500"}`}><LayoutGrid className="w-4 h-4"/></button>
                        <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-md transition-all ${viewMode==="table"?"bg-white shadow-sm text-emerald-600":"text-gray-500"}`}><TableIcon className="w-4 h-4"/></button>
                    </div>
                </div>

                {/* Mobile Export */}
                <button 
                    onClick={downloadExcel} 
                    className="md:hidden flex items-center justify-center gap-2 px-3 py-2 w-full bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg text-sm font-bold shadow-sm transition-all"
                >
                    <FileSpreadsheet className="w-4 h-4" /> Export History
                </button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#F8F9FB] p-3 md:p-6 custom-scrollbar">
            <div className="max-w-[1600px] mx-auto">
                {groupedInvestors.length === 0 ? (
                    <div className="text-center p-8 md:p-12 bg-white rounded-xl border border-dashed border-gray-200">
                        <CheckCircle className="w-10 h-10 md:w-12 md:h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-base md:text-lg font-bold text-gray-900">No Paid Records Found</h3>
                        <p className="text-gray-500 text-xs md:text-sm mt-1">Try adjusting your date or search filters.</p>
                    </div>
                ) : viewMode === 'cards' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                        {groupedInvestors.map((group, i) => <GroupedCard key={`group_${i}`} group={group} />)}
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
                        <table className="w-full text-left min-w-[700px] md:min-w-[800px]">
                            <thead className="bg-slate-100/80 text-slate-500 text-[10px] md:text-[11px] font-extrabold uppercase tracking-wider">
                                <tr className="border-b border-slate-200">
                                    <th className="p-3 md:px-4 md:py-3.5 rounded-tl-lg">Investor & Accounts</th>
                                    <th className="p-3 md:px-4 md:py-3.5">Total Settled</th>
                                    <th className="p-3 md:px-4 md:py-3.5">Outstanding Balance</th>
                                    <th className="p-3 md:px-4 md:py-3.5">Payment Timeline</th>
                                    <th className="p-3 md:px-4 md:py-3.5">Payment Verification</th>
                                    <th className="p-3 md:px-4 md:py-3.5 text-right rounded-tr-lg">Action</th>
                                </tr>
                            </thead>
                            <tbody>{groupedInvestors.map((group, i) => <GroupedRow key={`group_row_${i}`} group={group} />)}</tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>

        {editModal.isOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200 shadow-2xl p-6 md:p-8 overflow-y-auto max-h-[90vh]">
                    <div className="flex items-center justify-between gap-3 mb-5">
                        <div>
                            <h3 className="text-xl font-black text-gray-900">Edit Paid Details</h3>
                            <p className="text-sm text-gray-500 mt-1">{editModal.investorName} • {editModal.investId}</p>
                        </div>
                        <button onClick={closeEditModal} className="text-gray-500 hover:text-gray-900">Close</button>
                    </div>
                    <form onSubmit={handleEditSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Paid Transaction ID</label>
                            <input
                                type="text"
                                minLength="12"
                                maxLength="22"
                                title="If provided, Transaction ID must be between 12 and 22 characters"
                                placeholder="e.g. UTR123456789"
                                value={editModal.paidTransactionId}
                                onChange={(e) => setEditModal({ ...editModal, paidTransactionId: e.target.value })}
                                disabled={isEditSubmitting}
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
                                value={editModal.paidAccountNumber}
                                onChange={(e) => setEditModal({ ...editModal, paidAccountNumber: e.target.value })}
                                disabled={isEditSubmitting}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none text-base disabled:opacity-50 transition-all hover:border-gray-300"
                            />
                        </div>
                        <div className="flex justify-end gap-3 pt-2">
                            <button type="button" onClick={closeEditModal} disabled={isEditSubmitting} className="text-gray-500 py-3 px-4 rounded-2xl border border-gray-200 hover:bg-gray-100 transition">Cancel</button>
                            <button type="submit" disabled={isEditSubmitting} className="bg-emerald-600 text-white py-3 px-4 rounded-2xl font-bold hover:bg-emerald-700 transition disabled:opacity-60">
                                {isEditSubmitting ? 'Saving...' : 'Save Details'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default PaidInvestments;