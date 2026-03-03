import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutGrid, Table as TableIcon, Filter, User, 
  CheckCircle, Search, Wallet, XCircle, ArrowRightCircle,
  FileSpreadsheet, Calendar
} from "lucide-react";

import { processPaidHistory } from '../../utils/financialUtils';
import { useData } from '../../context/DataContext'; 

const PaidInvestments = () => { 
  const [viewMode, setViewMode] = useState("table"); 
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInvestor, setSelectedInvestor] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false); // Mobile filter toggle
  
  // --- DATE RANGE STATE ---
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  
  const navigate = useNavigate();
  const { individualSummaryContext } = useData();

  // 1. DATA PROCESSING (Filtering by Investor, Search, and Date Range)
  const groupedInvestors = useMemo(() => {
      let data = processPaidHistory(individualSummaryContext || []);

      if (selectedInvestor) {
          data = data.filter(g => g.investorName === selectedInvestor);
      }

      if (startDate || endDate) {
          const start = startDate ? new Date(startDate) : new Date('2000-01-01');
          start.setHours(0, 0, 0, 0);
          
          const end = endDate ? new Date(endDate) : new Date('2099-12-31');
          end.setHours(23, 59, 59, 999);

          data = data.filter(group => {
              return group.paidIds.some(idObj => {
                  if (!idObj.latestPaidDate) return false;
                  const paidDate = new Date(idObj.latestPaidDate);
                  return paidDate >= start && paidDate <= end;
              });
          });
      }

      if (searchTerm) {
          const term = searchTerm.toLowerCase();
          data = data.filter(g => {
              const matchesName = g.investorName.toLowerCase().includes(term);
              const matchesAmount = g.totalPaidAmount.toString().includes(term);
              const matchesId = g.paidIds.some(idObj => idObj.displayId.toLowerCase().includes(term));
              return matchesName || matchesAmount || matchesId;
          });
      }

      return data;
  }, [individualSummaryContext, searchTerm, selectedInvestor, startDate, endDate]);

  const totalLifetimePayouts = useMemo(() => {
      return groupedInvestors.reduce((sum, group) => sum + group.totalPaidAmount, 0);
  }, [groupedInvestors]);

  // --- EXCEL / CSV DOWNLOAD ENGINE ---
  const downloadExcel = () => {
      if (groupedInvestors.length === 0) return alert("No data to download");

      const periodString = `Report Period: ${startDate ? new Date(startDate).toLocaleDateString('en-GB') : 'All Time Start'} TO ${endDate ? new Date(endDate).toLocaleDateString('en-GB') : 'Present'}`;

      const headers = [
          "Investor Name", 
          "Paid Account IDs", 
          "Total Amount Received", 
          "Current Portfolio Net Due",
          "Total Principal Value"
      ];

      const rows = groupedInvestors.map(g => [
          `"${g.investorName}"`, 
          `"${g.paidIds.map(i => i.displayId).join('; ')}"`, 
          g.totalPaidAmount, 
          g.overallBalanceDue,
          g.totalPrincipal
      ]);

      const csvContent = [
          `"${periodString}"`, 
          headers.join(','), 
          ...rows.map(r => r.join(','))
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `Settled_History_${new Date().toLocaleDateString('en-GB')}.csv`);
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
                 <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">Accounts Paid:</p>
                 <div className="flex flex-col gap-2 max-h-[120px] overflow-y-auto pr-1 custom-scrollbar">
                     {group.paidIds.map((idObj, idx) => (
                         <div key={idx} className={`flex items-center justify-between px-2.5 py-1.5 md:px-3 md:py-2 rounded-lg border ${!idObj.isMatured ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                             <div className="flex items-center gap-1.5 md:gap-2">
                                 {!idObj.isMatured ? <CheckCircle className="w-3 h-3 md:w-3.5 md:h-3.5" /> : <XCircle className="w-3 h-3 md:w-3.5 md:h-3.5" />}
                                 <span className="font-bold text-xs md:text-sm tracking-wide">{idObj.displayId}</span>
                             </div>
                             <div className="text-[10px] md:text-xs font-semibold opacity-80">
                                 {idObj.latestPaidDate ? idObj.latestPaidDate.toLocaleDateString('en-GB') : 'Paid'}
                             </div>
                         </div>
                     ))}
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

    // CALCULATE PERIOD (Earliest to Latest payment date)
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
        <tr className={`border-b border-gray-50 hover:bg-${themeColor}-50/30 transition-colors`}>
            <td className="p-4 min-w-[200px]">
                <div className="flex flex-col">
                    <span className="font-bold text-gray-900">{group.investorName}</span>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                         {group.paidIds.map((idObj, idx) => (
                             <span key={idx} className={`text-[9px] md:text-[10px] font-bold px-1.5 py-0.5 rounded border flex items-center gap-0.5 whitespace-nowrap ${!idObj.isMatured ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                                 {!idObj.isMatured ? <CheckCircle className="w-2 h-2" /> : <XCircle className="w-2 h-2" />} 
                                 {idObj.displayId}
                             </span>
                         ))}
                    </div>
                </div>
            </td>
            <td className="p-4 whitespace-nowrap">
                <div className="flex flex-col">
                    <span className={`font-bold text-base md:text-lg text-${themeColor}-600`}>
                        ₹ {group.totalPaidAmount.toLocaleString('en-IN')}
                    </span>
                </div>
            </td>
            <td className="p-4 min-w-[150px]">
                <div className="flex flex-col items-start gap-1">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[8px] md:text-[9px] font-bold uppercase text-${themeColor}-700 bg-${themeColor}-50 border border-${themeColor}-100`}>
                        {isFullySettled ? <CheckCircle className="w-2.5 h-2.5" /> : <Wallet className="w-2.5 h-2.5" />}
                        {statusText}
                    </span>
                    {!isFullySettled && group.overallBalanceDue > 0 && (
                        <span className="text-[9px] md:text-[10px] font-bold text-red-500">Overall Due: ₹{group.overallBalanceDue.toLocaleString('en-IN')}</span>
                    )}
                </div>
            </td>
            
            <td className="p-4 whitespace-nowrap">
                <div className="flex items-center gap-1.5 text-xs md:text-sm font-medium text-gray-600">
                    <Calendar className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400" />
                    {periodDisplay}
                </div>
            </td>

            <td className="p-4 text-right whitespace-nowrap">
                <button onClick={() => handleViewDetails(group)} className="text-[10px] md:text-xs font-bold text-gray-600 border border-gray-200 rounded px-3 md:px-4 py-1.5 hover:bg-gray-50 hover:text-indigo-600 transition-colors bg-white shadow-sm inline-flex items-center gap-1">
                    Profile <ArrowRightCircle className="w-3 h-3" />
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
                  {startDate || endDate ? 'Filtered Payouts' : 'Total Lifetime Payouts'}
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
                
                <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-2 md:px-3 py-2 md:py-1.5 bg-white shadow-sm focus-within:ring-2 focus-within:ring-emerald-500/20 w-full md:w-auto justify-between md:justify-start overflow-hidden">
                    <div className="flex items-center gap-1 flex-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <input 
                            type="date" 
                            value={startDate} 
                            onChange={e => setStartDate(e.target.value)}
                            className="text-[10px] md:text-xs outline-none bg-transparent text-gray-700 w-full"
                        />
                    </div>
                    <span className="text-gray-400 text-[10px] font-bold mx-1 shrink-0">TO</span>
                    <div className="flex items-center gap-1 flex-1">
                        <input 
                            type="date" 
                            value={endDate} 
                            onChange={e => setEndDate(e.target.value)}
                            className="text-[10px] md:text-xs outline-none bg-transparent text-gray-700 w-full"
                        />
                        {(startDate || endDate) && (
                            <button onClick={() => {setStartDate(''); setEndDate('');}} className="ml-1 text-red-400 hover:text-red-600 shrink-0">
                                <XCircle className="w-3.5 h-3.5 md:w-4 md:h-4" />
                            </button>
                        )}
                    </div>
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
                            <thead className="bg-gray-50 text-gray-500 text-[10px] md:text-xs font-bold uppercase">
                                <tr className="border-b border-gray-100">
                                    <th className="p-3 md:p-4">Investor & IDs</th>
                                    <th className="p-3 md:p-4">Total Paid Amount</th>
                                    <th className="p-3 md:p-4">Overall Balance Due</th>
                                    <th className="p-3 md:p-4">Period</th>
                                    <th className="p-3 md:p-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>{groupedInvestors.map((group, i) => <GroupedRow key={`group_row_${i}`} group={group} />)}</tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default PaidInvestments;