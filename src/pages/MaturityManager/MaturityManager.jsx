// import React, { useEffect, useState } from 'react';
// import MaturityNotification from '../../components/dashboard/MaturityNotification'; // Import your component
// import { useData } from '../../context/DataContext';
// import { 
//   Building2, 
//   Wallet,
//   PieChart,
//   ArrowLeft
// } from "lucide-react";
// import { useNavigate } from 'react-router-dom';

// const MaturityManager = () => {
//   const { individualSummaryContext } = useData();
//   const [allInvestments, setAllInvestments] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (individualSummaryContext) {
//       // Load ALL data for the admin view
//       setAllInvestments(individualSummaryContext);
//     }
//   }, [individualSummaryContext]);

//   return (
//     <div className="p-6 space-y-6 bg-gray-50/50 min-h-screen">
      
//       {/* Page Header */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//         <div>
//           <button 
//             onClick={() => navigate(-1)}
//             className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-2 transition-colors"
//           >
//             <ArrowLeft className="w-4 h-4" /> Back
//           </button>
//           <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
//             <Wallet className="w-8 h-8 text-primary" />
//             Maturity Operations
//           </h1>
//           <p className="text-muted-foreground mt-1">
//             Central command for tracking payouts, overdue investments, and reinvestment opportunities.
//           </p>
//         </div>

//         {/* Quick Stats (Optional Header Stats) */}
//         <div className="flex gap-4">
//            <div className="bg-white p-3 rounded-lg border shadow-sm">
//               <span className="text-xs text-gray-500 uppercase font-bold">Total Records</span>
//               <p className="text-xl font-bold text-gray-900">{allInvestments.length}</p>
//            </div>
//         </div>
//       </div>

//       {/* The Main Content */}
//       <div className="grid grid-cols-1 gap-6">
//         {/* We wrap the component to give it full width */}
//         <div className="h-[calc(100vh-200px)]"> 
//            <MaturityNotification investments={allInvestments} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MaturityManager;
import React, { useEffect, useState, useMemo } from 'react';
import MaturityNotification from '../../components/dashboard/MaturityNotification'; 
import { useData } from '../../context/DataContext';
import { 
  Wallet,
  ArrowLeft,
  CheckCircle2,
  TrendingUp
} from "lucide-react";
import { useNavigate } from 'react-router-dom';

// Helper to safely parse numbers from strings with commas (e.g., "10,000")
const parseNumber = (val) => {
    if (val === null || val === undefined || val === "") return 0;
    if (typeof val === 'number') return val;
    const cleanStr = String(val).replace(/[^0-9.-]+/g, ""); 
    return Number(cleanStr) || 0;
};

const MaturityManager = () => {
  const { individualSummaryContext } = useData();
  const [activeInvestments, setActiveInvestments] = useState([]); 
  const navigate = useNavigate();

  // --- 1. SMART FILTERING ---
  useEffect(() => {
    if (individualSummaryContext && individualSummaryContext.length > 0) {
      
      const allIds = new Set(individualSummaryContext.map(item => item.investId));

      const cleanList = individualSummaryContext.filter(item => {
          const myId = item.investId;

          // RULE 1: Hide Parent if Child exists (e.g. Hide IS21029 if IS21029.1 exists)
          const hasChild = Array.from(allIds).some(otherId => 
              otherId !== myId && otherId.startsWith(`${myId}.`)
          );
          if (hasChild) return false; 

          // RULE 2: Hide explicitly closed/reinvested records
          const isReinvested = item.reinvested === true || item.reinvested === "true";
          if (isReinvested) return false;

          return true; 
      });

      setActiveInvestments(cleanList);
    }
  }, [individualSummaryContext]);

  // --- 2. CORRECT TOTAL CALCULATION (Principal Once + Sum Returns) ---
  const stats = useMemo(() => {
    const uniqueInvestments = {};

    activeInvestments.forEach(item => {
        const id = item.investId;
        const p = parseNumber(item.amount);
        const r = parseNumber(item.consolidatedProfit);

        if (!uniqueInvestments[id]) {
            uniqueInvestments[id] = { principal: 0, returns: 0 };
        }

        // PRINCIPAL: Take the maximum principal found for this ID (Avoids summing duplicates)
        uniqueInvestments[id].principal = Math.max(uniqueInvestments[id].principal, p);
        
        // RETURNS: Sum all returns for this ID (FY22 + FY23...)
        uniqueInvestments[id].returns += r;
    });

    // Final Summation
    let totalPrincipal = 0;
    let totalReturns = 0;

    Object.values(uniqueInvestments).forEach(inv => {
        totalPrincipal += inv.principal;
        totalReturns += inv.returns;
    });

    return { 
        principal: totalPrincipal, 
        returns: totalReturns, 
        total: totalPrincipal + totalReturns 
    };
  }, [activeInvestments]);

  return (
    <div className="p-6 space-y-6 bg-gray-50/50 min-h-screen">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Wallet className="w-8 h-8 text-primary" />
            Maturity Operations
          </h1>
          <p className="text-muted-foreground mt-1">
            Central command for tracking payouts. 
            <span className="text-green-600 font-medium ml-1">
               (Duplicate principals removed automatically)
            </span>
          </p>
        </div>

        {/* Quick Stats */}
        <div className="flex gap-4">
           {/* Active Count */}
           <div className="bg-white p-3 rounded-lg border shadow-sm flex items-center gap-3">
              <div className="p-2 bg-green-50 rounded-full text-green-600">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-gray-500 uppercase font-bold">Active Records</span>
                <p className="text-xl font-bold text-gray-900 leading-none">{activeInvestments.length}</p>
              </div>
           </div>

           {/* Total Liability Breakdown */}
           <div className="bg-white p-3 rounded-lg border shadow-sm flex items-center gap-3 min-w-[200px]">
              <div className="p-2 bg-blue-50 rounded-full text-blue-600">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-gray-500 uppercase font-bold">Total Liability</span>
                <p className="text-xl font-bold text-gray-900 leading-none mb-1">
                    ₹ {(stats.total / 100000).toFixed(2)} L
                </p>
                {/* Visual Breakdown */}
                <div className="text-[10px] text-gray-500 font-medium flex gap-2">
                    <span>Prin: ₹{(stats.principal/100000).toFixed(2)}L</span>
                    <span>+</span>
                    <span className="text-green-600">Ret: ₹{(stats.returns/100000).toFixed(2)}L</span>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6">
        <div className="h-[calc(100vh-200px)]"> 
           <MaturityNotification investments={activeInvestments} />
        </div>
      </div>
    </div>
  );
};

export default MaturityManager;