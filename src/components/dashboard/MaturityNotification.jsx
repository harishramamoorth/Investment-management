import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, LayoutGrid, Table as TableIcon, Filter, User, 
  Banknote, Clock, ArrowRight, History, AlertCircle, Download, FileSpreadsheet
} from "lucide-react";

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

const MaturityNotification = ({ investments = [] }) => {
  const [viewMode, setViewMode] = useState("cards"); 
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all"); 
  const [selectedInvestor, setSelectedInvestor] = useState("");
  const [sessionPaidIds, setSessionPaidIds] = useState(new Set());
  
  const navigate = useNavigate();

  const [paymentModal, setPaymentModal] = useState({ isOpen: false, item: null });
const [payData, setPayData] = useState({ 
      amount: '', 
      date: new Date().toISOString().split('T')[0], 
      transactionId: '', 
      notes: '' 
  });

  // --- DATA PROCESSING ---
  const { processedData, summaryStats, uniqueInvestors } = useMemo(() => {
      return processInvestmentData(investments, sessionPaidIds);
  }, [investments, sessionPaidIds]);

  // --- FILTERING ---
  const displayList = useInvestmentFilter(processedData, { searchTerm, activeTab, selectedInvestor });

  // 👇 PASTE THE NEW BLOCK RIGHT HERE 👇
  // --- DYNAMIC DROPDOWN LIST ---
  const availableInvestors = useMemo(() => {
      const filteredForDropdown = processedData.filter(item => {
          // 1. Check if it matches the current Tab
          const matchesTab = activeTab === 'all' || item.category === activeTab;
          
          // 2. Check if it matches the current Search Term
          const matchesSearch = !searchTerm || 
              item.investorName.toLowerCase().includes(searchTerm.toLowerCase()) || 
              item.displayId.toLowerCase().includes(searchTerm.toLowerCase());

          return matchesTab && matchesSearch;
      });

      // Extract unique names and sort them alphabetically
      const names = filteredForDropdown.map(item => item.investorName);
      return [...new Set(names)].sort();
  }, [processedData, activeTab, searchTerm]);
  // 👆 END OF NEW BLOCK 👆


  // --- HANDLERS ---
  const handleViewDetails = (item) => navigate(`/investor/${item.investorId?._id || item.investorId}`);
  const handleReinvest = (item) => navigate('/individualSummaries', { state: { openEditForId: item.uniqueKey } });
  
  const openPaymentModal = (item) => {
      setPaymentModal({ isOpen: true, item });
      setPayData({ ...payData, amount: Math.max(0, item.balanceDue) });
  };
  
  const handlePaymentSubmit = (e) => {
      e.preventDefault();
      // 🚀 TODO: Add your Axios PUT/POST call here to update the DB status to true
      setSessionPaidIds(prev => new Set(prev).add(paymentModal.item.uniqueKey));
      setPaymentModal({ isOpen: false, item: null });
  };

  // --- CSV EXPORT ENGINE ---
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

  // --- UI COMPONENTS ---
  const StatCard = ({ title, category, amount, color, active, onClick }) => (
      <button onClick={onClick} className={`flex-1 p-3 rounded-xl border transition-all text-left flex flex-col justify-between min-w-[150px] shadow-sm hover:shadow-md ${active ? `bg-${color}-50 border-${color}-500 ring-1 ring-${color}-200` : 'bg-white border-gray-100'}`}>
         <div>
             <span className={`text-[11px] font-bold uppercase tracking-wider ${active ? `text-${color}-700` : 'text-gray-700'}`}>{title}</span>
             <p className={`text-[9px] font-semibold mt-0.5 ${active ? `text-${color}-600/80` : 'text-gray-400'}`}>{PERIOD_LABELS[category]}</p>
         </div>
         <div className="flex items-baseline gap-1 mt-2">
            <span className="text-xs text-gray-400 font-medium">₹</span>
            <span className={`text-lg font-black ${active ? `text-${color}-900` : 'text-gray-900'}`}>{amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
        </div>
      </button>
  );

  const ActionCard = ({ item }) => {
    const theme = {
        overdue:  { border: "bg-red-500", badge: "bg-red-50 text-red-700 border-red-200", btn: "bg-red-600 hover:bg-red-700" },
        due_soon: { border: "bg-orange-500", badge: "bg-orange-50 text-orange-700 border-orange-200", btn: "bg-orange-600 hover:bg-orange-700" },
        upcoming: { border: "bg-blue-500", badge: "bg-blue-50 text-blue-700 border-blue-200", btn: "bg-blue-600 hover:bg-blue-700" },
        one_year: { border: "bg-purple-500", badge: "bg-purple-50 text-purple-700 border-purple-200", btn: "bg-purple-600 hover:bg-purple-700" },
        future:   { border: "bg-gray-400", badge: "bg-gray-50 text-gray-700 border-gray-200", btn: "bg-gray-800 hover:bg-gray-900" }
    }[item.category] || { border: "bg-gray-300", badge: "bg-gray-100 text-gray-700", btn: "bg-gray-800" };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden hover:shadow-lg transition-all h-full relative group">
         <div className={`h-1.5 w-full ${theme.border}`}></div>
         
         <div className="p-5 flex flex-col flex-1">
           {/* Header */}
           <div className="flex justify-between items-start mb-4">
              <div>
                  <h3 className="font-extrabold text-gray-900 text-lg leading-tight pr-8">{item.investorName}</h3>
                  <div className="mt-1.5 flex items-center gap-2">
                      <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">{item.displayId}</span>
                      {item.isReinvestment && <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100">V{item.version}</span>}
                  </div>
              </div>
              
              {/* Individual Export Button */}
              <button 
                  onClick={() => downloadCSV([item], `Pending_${item.displayId}.csv`)} 
                  className="absolute top-5 right-5 p-1.5 rounded-md text-gray-400 hover:bg-emerald-50 hover:text-emerald-600 transition-colors border border-transparent hover:border-emerald-200"
                  title="Export this record to Excel/CSV"
              >
                  <FileSpreadsheet className="w-4 h-4" />
              </button>
           </div>

           {/* Central Financial Data */}
           <div className="mb-5 mt-2 bg-slate-50 rounded-xl p-4 border border-slate-100 relative overflow-hidden">
               {/* Context Badge (e.g. 0 - 3 Months) */}
               <div className={`absolute top-0 right-0 px-2 py-1 rounded-bl-xl border-l border-b text-[8px] font-black uppercase tracking-wider flex items-center gap-1 ${theme.badge}`}>
                   <Clock className="w-2.5 h-2.5" />
                   {PERIOD_LABELS[item.category]}
               </div>

               <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 mt-1">
                   BALANCE DUE
               </p>
               <h2 className={`text-3xl font-black tracking-tight ${item.category === 'overdue' ? 'text-red-600' : 'text-gray-900'}`}>
                   ₹ {item.balanceDue.toLocaleString('en-IN')}
               </h2>
               
               <div className="flex items-center mt-4 border-t border-slate-200 pt-3">
                   <div className="flex-1">
                       <p className="text-[10px] text-gray-400 font-semibold uppercase">Expected Principal</p>
                       <p className="text-sm font-bold text-gray-700 mt-0.5">₹ {item.principal.toLocaleString('en-IN')}</p>
                   </div>
                   <div className="w-px h-8 bg-slate-200 mx-4"></div>
                   <div className="flex-1 text-right">
                       <p className="text-[10px] text-gray-400 font-semibold uppercase">Expected Returns</p>
                       <p className="text-sm font-bold text-gray-700 mt-0.5">₹ {item.returns.toLocaleString('en-IN')}</p>
                   </div>
               </div>
           </div>

           {/* Footer & Actions */}
           <div className="mt-auto pt-2">
               <div className="flex items-center justify-between text-sm text-gray-500 mb-4 bg-gray-50 px-3 py-2 rounded-lg border border-gray-100">
                   <div className="flex items-center gap-2">
                       <Calendar className="w-4 h-4 text-gray-400" />
                       <span className="font-medium text-xs">Matures: <strong className="text-gray-700">{item.mDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</strong></span>
                   </div>
                   <span className={`text-[10px] font-bold ${item.category === 'overdue' ? 'text-red-500' : 'text-blue-500'}`}>
                       {item.category === 'overdue' ? `${Math.abs(item.daysDiff)} Days Over` : `${item.daysDiff} Days Left`}
                   </span>
               </div>
               
               <div className="grid grid-cols-3 gap-2">
                   <button onClick={() => handleViewDetails(item)} className="col-span-1 border border-gray-200 text-gray-600 hover:bg-gray-50 text-[11px] font-bold py-2.5 rounded-lg transition-colors shadow-sm">Details</button>
                   <button onClick={() => handleReinvest(item)} className="col-span-1 border border-gray-200 text-gray-600 hover:bg-gray-50 text-[11px] font-bold py-2.5 rounded-lg transition-colors shadow-sm">Re-invest</button>
                     <button onClick={() => handleReinvest(item)}className="col-span-1 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold py-2.5 rounded-lg transition-all shadow-sm flex items-center justify-center gap-1"
>Pay</button>
               </div>
           </div>
         </div>
      </div>
    );
  };

  const ActionRow = ({ item }) => {
      const themeColor = item.category === 'overdue' ? 'red' : item.category === 'due_soon' ? 'orange' : item.category === 'upcoming' ? 'blue' : item.category === 'one_year' ? 'purple' : 'gray';

      return (
        <tr className="border-b border-gray-50 hover:bg-gray-50/80 transition-colors">
            <td className="p-4">
                <div className="flex flex-col">
                    <span className="font-bold text-gray-900">{item.investorName}</span>
                    <span className="font-mono text-xs text-gray-500 mt-1">{item.displayId}</span>
                </div>
            </td>
            <td className="p-4">
                <div className="flex flex-col">
                    <span className="text-sm text-gray-700 font-medium">{item.mDate.toLocaleDateString('en-GB')}</span>
                    <span className={`text-[10px] font-bold mt-1 ${item.category === 'overdue' ? 'text-red-500' : 'text-gray-400'}`}>
                       {item.category === 'overdue' ? `${Math.abs(item.daysDiff)} Days Over` : `${item.daysDiff} Days Left`}
                    </span>
                </div>
            </td>
            <td className="p-4">
                <div className="flex flex-col">
                    <span className={`font-bold text-base ${item.category === 'overdue' ? 'text-red-600' : 'text-gray-900'}`}>
                        ₹ {item.balanceDue.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-gray-500 mt-0.5">Prin: {item.principal.toLocaleString()} {item.returns > 0 && `+ Ret: ${item.returns.toLocaleString()}`}</span>
                </div>
            </td>
            <td className="p-4">
                <div className="flex flex-col gap-1 items-start">
                    <span className={`px-2 py-1 rounded text-[9px] font-bold uppercase border bg-${themeColor}-50 text-${themeColor}-700 border-${themeColor}-200 flex items-center gap-1`}>
                        <Clock className="w-2.5 h-2.5" /> {item.category.replace('_', ' ')}
                    </span>
                    <span className="text-[9px] font-semibold text-gray-400">{PERIOD_LABELS[item.category]}</span>
                </div>
            </td>
            <td className="p-4 text-right">
                <div className="flex justify-end gap-2">
                    <button onClick={() => downloadCSV([item], `Pending_${item.displayId}.csv`)} className="text-gray-400 hover:text-emerald-600 border border-transparent hover:border-emerald-200 hover:bg-emerald-50 rounded px-2 py-1.5 transition-colors" title="Export Row">
                        <Download className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleViewDetails(item)} className="text-xs font-bold text-gray-500 border border-gray-200 rounded px-3 py-1.5 hover:bg-gray-50">View</button>
                    <button onClick={() => handleReinvest(item)} className="text-xs font-bold text-gray-500 border border-gray-200 rounded px-3 py-1.5 hover:bg-gray-50">Re-invest</button>
                    <button onClick={() => openPaymentModal(item)} className={`text-xs font-bold text-white bg-${themeColor}-600 hover:bg-${themeColor}-700 rounded px-3 py-1.5 flex items-center gap-1 shadow-sm`}>
                        <Banknote className="w-3.5 h-3.5"/> Pay
                    </button>
                </div>
            </td>
        </tr>
      );
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-[#F8F9FB] space-y-6 p-6 relative">
      
      {/* 1. TOP SUMMARY METRICS (Now with Period Subtitles) */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          <StatCard title="Overdue" category="overdue" amount={summaryStats.overdue} color="red" active={activeTab === 'overdue'} onClick={() => setActiveTab(activeTab === 'overdue' ? 'all' : 'overdue')} />
          <StatCard title="Due Soon" category="due_soon" amount={summaryStats.due_soon} color="orange" active={activeTab === 'due_soon'} onClick={() => setActiveTab(activeTab === 'due_soon' ? 'all' : 'due_soon')} />
          <StatCard title="Upcoming" category="upcoming" amount={summaryStats.upcoming} color="blue" active={activeTab === 'upcoming'} onClick={() => setActiveTab(activeTab === 'upcoming' ? 'all' : 'upcoming')} />
          <StatCard title="1 Year" category="one_year" amount={summaryStats.one_year} color="purple" active={activeTab === 'one_year'} onClick={() => setActiveTab(activeTab === 'one_year' ? 'all' : 'one_year')} />
          <StatCard title="Future" category="future" amount={summaryStats.future} color="gray" active={activeTab === 'future'} onClick={() => setActiveTab(activeTab === 'future' ? 'all' : 'future')} />
          
          <button onClick={() => setActiveTab('all')} className={`flex-1 p-3 rounded-xl border transition-all text-left flex flex-col justify-between min-w-[140px] shadow-sm hover:shadow-md ${activeTab === 'all' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
             <div>
                 <span className="text-[11px] font-bold uppercase text-gray-400">Total Pending</span>
                 <p className="text-[9px] font-semibold mt-0.5 text-gray-500">All Active Accounts</p>
             </div>
             <div><span className="text-lg font-black">₹ {(summaryStats.all).toLocaleString('en-IN')}</span></div>
          </button>

          {/* Settle History Portal Button */}
          <button onClick={() => navigate('/paid-history')} className="flex-1 p-3 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-all text-left flex flex-col justify-between min-w-[160px] shadow-sm group">
             <div className="flex items-center gap-1.5">
                 <History className="w-3.5 h-3.5 text-emerald-600" />
                 <span className="text-[11px] font-bold uppercase text-emerald-700">Settled History</span>
             </div>
             <div className="flex items-center justify-between mt-2">
                 <span className="text-sm font-bold text-emerald-800">View All Paid</span>
                 <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
             </div>
          </button>
      </div>

      {/* 2. MAIN LIST AND FILTERS */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col flex-1 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between flex-wrap gap-4 bg-slate-50/50">
            <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500"/>
                <span className="font-bold text-sm text-gray-700">FILTER ACTIVE DUES</span>
            </div>
            
         <div className="flex gap-3 flex-wrap items-center">
                {/* Global Excel Download Button */}
                <button 
                    onClick={() => downloadCSV(displayList, `Pending_Dues_Export.csv`)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-lg text-xs font-bold transition-colors mr-2 shadow-sm"
                >
                    <Download className="w-3.5 h-3.5" /> Export View
                </button>

                {/* 👇 UPDATE THE SELECT TAG HERE 👇 */}
                <select 
                    className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm bg-white shadow-sm text-gray-700 min-w-[180px] outline-none" 
                    value={selectedInvestor} 
                    onChange={(e) => setSelectedInvestor(e.target.value)}
                >
                    <option value="">All Filtered Investors</option>
                    {availableInvestors.map(name => (
                        <option key={name} value={name}>{name}</option>
                    ))}
                </select>
                {/* 👆 END OF SELECT UPDATE 👆 */}

                <div className="relative">
                    <input type="text" placeholder="Search ID, Name or Amount..." className="border border-gray-200 rounded-lg pl-3 pr-3 py-1.5 text-sm bg-white shadow-sm w-[220px] outline-none" onChange={e => setSearchTerm(e.target.value)} />
                </div>
                <div className="flex bg-gray-100 rounded-lg p-1 border border-gray-200 shadow-inner">
                    <button onClick={() => setViewMode("cards")} className={`p-1.5 rounded-md transition-all ${viewMode==="cards"?"bg-white shadow-sm text-indigo-600":"text-gray-500"}`}><LayoutGrid className="w-4 h-4"/></button>
                    <button onClick={() => setViewMode("table")} className={`p-1.5 rounded-md transition-all ${viewMode==="table"?"bg-white shadow-sm text-indigo-600":"text-gray-500"}`}><TableIcon className="w-4 h-4"/></button>
                </div>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-[#F8F9FB] p-6 custom-scrollbar">
            <div className="max-w-[1600px] mx-auto">
                {displayList.length === 0 ? (
                    <div className="text-center p-12 bg-white rounded-xl border border-dashed border-gray-200">
                        <AlertCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <h3 className="text-lg font-bold text-gray-900">No Pending Dues Found</h3>
                        <p className="text-gray-500 text-sm mt-1">Everything is settled or doesn't match your filters.</p>
                    </div>
                ) : viewMode === 'cards' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {displayList.map((item, i) => <ActionCard key={`${item.uniqueKey}_${i}`} item={item} />)}
                    </div>
                ) : (
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase"><tr className="border-b border-gray-100"><th className="p-4">Investment ID</th><th className="p-4">Timeline</th><th className="p-4">Balance Due</th><th className="p-4">Category</th><th className="p-4 text-right">Action</th></tr></thead>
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
              <div className="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
                  <div className="mb-6">
                      <h3 className="font-black text-2xl text-gray-900 flex items-center gap-2">
                          <Banknote className="w-7 h-7 text-emerald-600" />
                          Settle Payment
                      </h3>
                      <p className="text-gray-500 text-sm font-medium mt-1">ID: {paymentModal.item?.displayId} • {paymentModal.item?.investorName}</p>
                  </div>
                  
                  <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 mb-8">
                       <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Total Balance Due</p>
                       <h2 className="text-4xl font-black text-emerald-700">₹{paymentModal.item?.balanceDue?.toLocaleString('en-IN')}</h2>
                  </div>

                  <form onSubmit={handlePaymentSubmit} className="space-y-5">
                      <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                              <label className="text-[11px] font-bold text-gray-500 uppercase ml-1">Initial Amount Paid</label>
                              <input 
                                  type="number" required value={payData.amount}
                                  onChange={(e) => setPayData({...payData, amount: e.target.value})}
                                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                              />
                          </div>
                          <div className="space-y-1.5">
                              <label className="text-[11px] font-bold text-gray-500 uppercase ml-1">Paid Date</label>
                              <input 
                                  type="date" required value={payData.date}
                                  onChange={(e) => setPayData({...payData, date: e.target.value})}
                                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                              />
                          </div>
                      </div>

                      <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-gray-500 uppercase ml-1">Transaction ID / Ref</label>
                          <input 
                              type="text" required placeholder="e.g. TXN123456"
                              value={payData.transactionId}
                              onChange={(e) => setPayData({...payData, transactionId: e.target.value})}
                              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                          />
                      </div>

                      <div className="flex gap-3 pt-4">
                          <button type="button" onClick={() => setPaymentModal({isOpen:false, item:null})} className="flex-1 text-gray-500 py-4 font-bold hover:bg-gray-100 rounded-2xl">Cancel</button>
                          <button type="submit" className="flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-bold shadow-lg flex justify-center items-center gap-2 text-lg">
                              <CheckCircle className="w-5 h-5" /> Submit & Mark Paid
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