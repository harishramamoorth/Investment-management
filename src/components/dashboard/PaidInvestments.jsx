import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutGrid, Table as TableIcon, Filter, User, 
  CheckCircle, Search, Wallet, XCircle, ArrowRightCircle,
  FileSpreadsheet
} from "lucide-react";

import { processPaidHistory } from '../../utils/financialUtils';
import { useData } from '../../context/DataContext'; 

const PaidInvestments = () => { 
  const [viewMode, setViewMode] = useState("cards"); 
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInvestor, setSelectedInvestor] = useState("");
  const navigate = useNavigate();

  const { individualSummaryContext } = useData();

  // 1. DATA PROCESSING (Calls the new exact-match investor calculation)
  const groupedInvestors = useMemo(() => {
      let data = processPaidHistory(individualSummaryContext || []);

      if (selectedInvestor) {
          data = data.filter(g => g.investorName === selectedInvestor);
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
  }, [individualSummaryContext, searchTerm, selectedInvestor]);

  // 2. LIFETIME PAYOUT CALCULATION
  const totalLifetimePayouts = useMemo(() => {
      return groupedInvestors.reduce((sum, group) => sum + group.totalPaidAmount, 0);
  }, [groupedInvestors]);
// --- EXCEL / CSV DOWNLOAD ENGINE ---
  const downloadExcel = () => {
      if (groupedInvestors.length === 0) return alert("No data to download");

      // Define the headers for your Excel sheet
      const headers = [
          "Investor Name", 
          "Paid Account IDs", 
          "Total Amount Received", 
          "Current Portfolio Net Due",
          "Total Principal Value"
      ];

      // Map the grouped data into rows
      const rows = groupedInvestors.map(g => [
          `"${g.investorName}"`, 
          `"${g.paidIds.map(i => i.displayId).join('; ')}"`, 
          g.totalPaidAmount, 
          g.overallBalanceDue,
          g.totalPrincipal
      ]);

      // Combine headers and rows into CSV format
      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
      
      // Create and trigger the download link
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `Settled_History_${new Date().toLocaleDateString()}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };
  // Unique Investors for the Dropdown
  const uniqueInvestors = useMemo(() => {
      const names = processPaidHistory(individualSummaryContext || []).map(g => g.investorName);
      return [...new Set(names)].sort();
  }, [individualSummaryContext]);

  // 3. HANDLERS
  const handleViewDetails = (group) => navigate(`/investor/${group.investorId?._id || group.investorId}`);

  // --- UI COMPONENTS ---
  const GroupedCard = ({ group }) => {
    // Determine status based on TRUE overall balance
    const isFullySettled = group.overallBalanceDue <= 0;
    const themeColor = isFullySettled ? 'emerald' : 'blue';
    const statusText = isFullySettled ? 'FULLY SETTLED' : 'ACTIVE INVESTOR';

    return (
        <div className={`bg-white rounded-xl shadow-sm border border-${themeColor}-100 flex flex-col overflow-hidden hover:shadow-md transition-all h-full`}>
           <div className={`h-1.5 w-full bg-${themeColor}-500`}></div>
           
           <div className="p-5 flex flex-col flex-1">
             {/* Header */}
             <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                   <div className={`w-10 h-10 rounded-full bg-${themeColor}-50 flex items-center justify-center border border-${themeColor}-100 text-${themeColor}-600`}>
                      <User className="w-5 h-5" />
                   </div>
                   <div>
                      <h3 className="font-extrabold text-gray-900 text-lg leading-tight">{group.investorName}</h3>
                      <p className="text-[10px] text-gray-500 font-medium mt-0.5">
                          {group.paidIds.length} Paid Account{group.paidIds.length > 1 ? 's' : ''} 
                          {group.unpaidCount > 0 && ` • ${group.unpaidCount} Active Pending`}
                      </p>
                   </div>
                </div>
                <div className={`text-[10px] font-black uppercase tracking-wider text-${themeColor}-700 bg-${themeColor}-50 px-2 py-1 rounded border border-${themeColor}-100 flex items-center gap-1`}>
                    {isFullySettled ? <CheckCircle className="w-3 h-3" /> : <Wallet className="w-3 h-3" />} 
                    {statusText}
                </div>
             </div>

             {/* Show Which SPECIFIC IDs were paid with exact dates */}
             <div className="mb-4">
                 <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">Accounts Paid:</p>
                 <div className="flex flex-col gap-2">
                     {group.paidIds.map((idObj, idx) => (
                         <div key={idx} className={`flex items-center justify-between px-3 py-2 rounded-lg border ${!idObj.isMatured ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                             <div className="flex items-center gap-2">
                                 {!idObj.isMatured ? <CheckCircle className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                                 <span className="font-bold text-sm tracking-wide">{idObj.displayId}</span>
                             </div>
                             <div className="text-xs font-semibold opacity-80">
                                 {idObj.latestPaidDate ? `Paid: ${idObj.latestPaidDate.toLocaleDateString('en-GB')}` : 'Paid'}
                             </div>
                         </div>
                     ))}
                 </div>
             </div>
    
             {/* DETAILED OVERALL BREAKDOWN UI */}
             <div className="mb-5 bg-slate-50 p-4 rounded-xl border border-slate-100 relative overflow-hidden">
                 <div className="flex justify-between items-end mb-3 border-b border-gray-200 pb-3">
                     <div>
                         <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Total Paid Amount</p>
                         <h2 className={`text-3xl font-black tracking-tight text-${themeColor}-600`}>
                             ₹ {group.totalPaidAmount.toLocaleString('en-IN')}
                         </h2>
                     </div>
                     {!isFullySettled && group.overallBalanceDue > 0 && (
                         <div className="text-right">
                             <p className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-1">Overall Balance Due</p>
                             <h3 className="text-xl font-bold tracking-tight text-red-600">
                                 ₹ {group.overallBalanceDue.toLocaleString('en-IN')}
                             </h3>
                         </div>
                     )}
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4 mt-2">
                     <div>
                         <p className="text-[10px] text-gray-400 font-semibold uppercase">Overall Principal</p>
                         <p className="text-sm font-bold text-gray-700 mt-0.5">₹ {group.totalPrincipal.toLocaleString('en-IN')}</p>
                     </div>
                     <div className="text-right">
                         <p className="text-[10px] text-gray-400 font-semibold uppercase">Overall Returns</p>
                         <p className="text-sm font-bold text-gray-700 mt-0.5">₹ {group.totalReturns.toLocaleString('en-IN')}</p>
                     </div>
                 </div>
             </div>
    
             {/* Footer & Actions */}
             <div className="mt-auto pt-2 flex justify-end">
                 <button onClick={() => handleViewDetails(group)} className="flex items-center gap-1.5 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-indigo-600 text-xs font-bold px-5 py-2.5 rounded-lg transition-colors shadow-sm w-full justify-center">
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

    return (
        <tr className={`border-b border-gray-50 hover:bg-${themeColor}-50/30 transition-colors`}>
            <td className="p-4">
                <div className="flex flex-col">
                    <span className="font-bold text-gray-900">{group.investorName}</span>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                         {group.paidIds.map((idObj, idx) => (
                             <span key={idx} className={`text-[10px] font-bold px-1.5 py-0.5 rounded border flex items-center gap-0.5 ${!idObj.isMatured ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                                 {!idObj.isMatured ? <CheckCircle className="w-2 h-2" /> : <XCircle className="w-2 h-2" />} 
                                 {idObj.displayId}
                             </span>
                         ))}
                    </div>
                </div>
            </td>
            <td className="p-4">
                <div className="flex flex-col">
                    <span className={`font-bold text-lg text-${themeColor}-600`}>
                        ₹ {group.totalPaidAmount.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-gray-500 mt-0.5">
                        Last Paid: {group.latestPaidDate ? group.latestPaidDate.toLocaleDateString('en-GB') : 'N/A'}
                    </span>
                </div>
            </td>
            <td className="p-4">
                <div className="flex flex-col items-start gap-1">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[9px] font-bold uppercase text-${themeColor}-700 bg-${themeColor}-50 border border-${themeColor}-100`}>
                        {isFullySettled ? <CheckCircle className="w-2.5 h-2.5" /> : <Wallet className="w-2.5 h-2.5" />}
                        {statusText}
                    </span>
                    {!isFullySettled && group.overallBalanceDue > 0 && (
                        <span className="text-[10px] font-bold text-red-500">Overall Due: ₹{group.overallBalanceDue.toLocaleString('en-IN')}</span>
                    )}
                </div>
            </td>
            <td className="p-4 text-right">
                <button onClick={() => handleViewDetails(group)} className="text-xs font-bold text-gray-600 border border-gray-200 rounded px-4 py-1.5 hover:bg-gray-50 hover:text-indigo-600 transition-colors bg-white shadow-sm inline-flex items-center gap-1">
                    Profile <ArrowRightCircle className="w-3 h-3" />
                </button>
            </td>
        </tr>
    );
  }

  return (
    <div className="flex flex-col h-screen max-h-screen bg-[#F8F9FB] space-y-6 p-6">
      
      {/* HEADER SUMMARY */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-emerald-100 flex items-center justify-between">
          <div>
              <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
                  <CheckCircle className="w-7 h-7 text-emerald-500" />
                  Settled & Partial Payouts
              </h1>
              <p className="text-gray-500 text-sm mt-1">A true investor-level view of all payments made and overall remaining balance.</p>
          </div>
          <div className="text-right bg-emerald-50 px-6 py-3 rounded-xl border border-emerald-100">
              <p className="text-[11px] font-bold text-emerald-700 uppercase tracking-widest mb-1">Total Lifetime Payouts</p>
              <h2 className="text-3xl font-black text-emerald-600">₹ {totalLifetimePayouts.toLocaleString('en-IN')}</h2>
          </div>
      </div>

      {/* FILTERS & LIST */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col flex-1 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between flex-wrap gap-4 bg-slate-50/50">
            <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500"/>
                <span className="font-bold text-sm text-gray-700">SEARCH PAYMENTS</span>
            </div>
            <div className="flex gap-3 flex-wrap">
          {/* 🚀 ADDED EXPORT BUTTON HERE */}
          <button 
              onClick={downloadExcel} 
              className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg text-xs font-bold shadow-sm transition-all"
          >
              <FileSpreadsheet className="w-4 h-4" /> 
              Export History
          </button>

              
                <select className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white text-gray-700 min-w-[180px] shadow-sm outline-none focus:ring-2 focus:ring-emerald-500/20" value={selectedInvestor} onChange={(e) => setSelectedInvestor(e.target.value)}>
                    <option value="">All Investors</option>
                    {uniqueInvestors.map(name => <option key={name} value={name}>{name}</option>)}
                </select>
                
                <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" placeholder="Search Name, ID, or Amount..." className="border border-gray-200 rounded-lg pl-9 pr-3 py-1.5 text-sm bg-white shadow-sm outline-none focus:ring-2 focus:ring-emerald-500/20 w-[250px]" onChange={e => setSearchTerm(e.target.value)} />
                </div>

                <div className="flex bg-gray-100 rounded-lg p-1 border border-gray-200 shadow-inner">
                    <button onClick={() => setViewMode("cards")} className={`p-1.5 rounded-md transition-all ${viewMode==="cards"?"bg-white shadow-sm text-emerald-600":"text-gray-500"}`}><LayoutGrid className="w-4 h-4"/></button>
                    <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-md transition-all ${viewMode==="table"?"bg-white shadow-sm text-emerald-600":"text-gray-500"}`}><TableIcon className="w-4 h-4"/></button>
                </div>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#F8F9FB] p-6 custom-scrollbar">
            <div className="max-w-[1600px] mx-auto">
                {groupedInvestors.length === 0 ? (
                    <div className="text-center p-12 bg-white rounded-xl border border-dashed border-gray-200">
                        <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-gray-900">No Paid Records Found</h3>
                        <p className="text-gray-500 text-sm mt-1">Try adjusting your search filters.</p>
                    </div>
                ) : viewMode === 'cards' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {groupedInvestors.map((group, i) => <GroupedCard key={`group_${i}`} group={group} />)}
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase"><tr className="border-b border-gray-100"><th className="p-4">Investor & Paid IDs</th><th className="p-4">Total Paid Amount</th><th className="p-4">Overall Balance Due</th><th className="p-4 text-right">Action</th></tr></thead>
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