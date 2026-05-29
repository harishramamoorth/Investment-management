// import React, { useEffect, useState, useMemo } from 'react';
// import MaturityNotification from '../../components/dashboard/MaturityNotification'; 
// import { useData } from '../../context/DataContext';
// import { 
//   Wallet,
//   ArrowLeft,
//   CheckCircle2,
//   TrendingUp
// } from "lucide-react";
// import { useNavigate } from 'react-router-dom';

// // Helper to safely parse numbers from strings with commas (e.g., "10,000")
// const parseNumber = (val) => {
//     if (val === null || val === undefined || val === "") return 0;
//     if (typeof val === 'number') return val;
//     const cleanStr = String(val).replace(/[^0-9.-]+/g, ""); 
//     return Number(cleanStr) || 0;
// };

// const MaturityManager = () => {
//   const { individualSummaryContext } = useData();
//   const [activeInvestments, setActiveInvestments] = useState([]); 
//   const navigate = useNavigate();

//   // --- 1. SMART FILTERING ---
//   useEffect(() => {
//     if (individualSummaryContext && individualSummaryContext.length > 0) {
      
//       const allIds = new Set(individualSummaryContext.map(item => item.investId));

//       const cleanList = individualSummaryContext.filter(item => {
//           const myId = item.investId;

//           // RULE 1: Hide Parent if Child exists (e.g. Hide IS21029 if IS21029.1 exists)
//           const hasChild = Array.from(allIds).some(otherId => 
//               otherId !== myId && otherId.startsWith(`${myId}.`)
//           );
//           if (hasChild) return false; 

//           // RULE 2: Hide explicitly closed/reinvested records
//           const isReinvested = item.reinvested === true || item.reinvested === "true";
//           if (isReinvested) return false;

//           return true; 
//       });

//       setActiveInvestments(cleanList);
//     }
//   }, [individualSummaryContext]);

//   // --- 2. CORRECT TOTAL CALCULATION (Principal Once + Sum Returns) ---
//   const stats = useMemo(() => {
//     const uniqueInvestments = {};

//     activeInvestments.forEach(item => {
//         const id = item.investId;
//         const p = parseNumber(item.amount);
//         const r = parseNumber(item.consolidatedProfit);

//         if (!uniqueInvestments[id]) {
//             uniqueInvestments[id] = { principal: 0, returns: 0 };
//         }

//         // PRINCIPAL: Take the maximum principal found for this ID (Avoids summing duplicates)
//         uniqueInvestments[id].principal = Math.max(uniqueInvestments[id].principal, p);
        
//         // RETURNS: Sum all returns for this ID (FY22 + FY23...)
//         uniqueInvestments[id].returns += r;
//     });

//     // Final Summation
//     let totalPrincipal = 0;
//     let totalReturns = 0;

//     Object.values(uniqueInvestments).forEach(inv => {
//         totalPrincipal += inv.principal;
//         totalReturns += inv.returns;
//     });

//     return { 
//         principal: totalPrincipal, 
//         returns: totalReturns, 
//         total: totalPrincipal + totalReturns 
//     };
//   }, [activeInvestments]);

//   return (
//     <div className="p-3 md:p-6 flex flex-col gap-4 md:gap-6 bg-gray-50/50 min-h-[100dvh]">
      
//       {/* Page Header */}
//       <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
//         <div className="w-full xl:w-auto">
//           <button 
//             onClick={() => navigate(-1)}
//             className="flex items-center gap-1 text-xs md:text-sm text-gray-500 hover:text-gray-800 mb-2 transition-colors"
//           >
//             <ArrowLeft className="w-3 h-3 md:w-4 md:h-4" /> Back
//           </button>
//           <h1 className="text-xl md:text-3xl font-bold text-gray-900 flex items-center gap-2 md:gap-3">
//             <Wallet className="w-6 h-6 md:w-8 md:h-8 text-primary shrink-0" />
//             Maturity Operations
//           </h1>
//           <p className="text-xs md:text-sm text-muted-foreground mt-1">
//             Central command for tracking payouts. 
//             <span className="text-green-600 font-medium ml-1 block sm:inline">
//                (Duplicate principals removed automatically)
//             </span>
//           </p>
//         </div>

//         {/* Quick Stats - Responsive Flex Container */}
//         <div className="flex w-full xl:w-auto gap-2 md:gap-4">
//            {/* Active Count */}
//            <div className="flex-1 bg-white p-2.5 md:p-3 rounded-xl border shadow-sm flex flex-col sm:flex-row sm:items-center gap-2 md:gap-3">
//               <div className="w-7 h-7 md:w-10 md:h-10 bg-green-50 rounded-full text-green-600 flex items-center justify-center shrink-0">
//                 <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
//               </div>
//               <div>
//                 <span className="text-[9px] md:text-xs text-gray-500 uppercase font-bold block mb-0.5">Active Records</span>
//                 <p className="text-lg md:text-xl font-bold text-gray-900 leading-none">{activeInvestments.length}</p>
//               </div>
//            </div>

//            {/* Total Liability Breakdown */}
//            <div className="flex-[1.2] md:flex-1 bg-white p-2.5 md:p-3 rounded-xl border shadow-sm flex flex-col sm:flex-row sm:items-center gap-2 md:gap-3">
//               <div className="w-7 h-7 md:w-10 md:h-10 bg-blue-50 rounded-full text-blue-600 flex items-center justify-center shrink-0">
//                 <TrendingUp className="w-4 h-4 md:w-5 md:h-5" />
//               </div>
//               <div>
//                 <span className="text-[9px] md:text-xs text-gray-500 uppercase font-bold block mb-0.5">Total Liability</span>
//                 <p className="text-sm md:text-xl font-bold text-gray-900 leading-none mb-1">
//                     ₹ {(stats.total / 100000).toFixed(2)} L
//                 </p>
//                 {/* Visual Breakdown */}
//                 <div className="text-[8px] md:text-[10px] text-gray-500 font-medium flex flex-wrap gap-x-1.5 leading-tight">
//                     <span>Prin: ₹{(stats.principal/100000).toFixed(2)}L</span>
//                     <span className="hidden sm:inline">+</span>
//                     <span className="text-green-600">Ret: ₹{(stats.returns/100000).toFixed(2)}L</span>
//                 </div>
//               </div>
//            </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="flex-1 relative -mx-3 md:mx-0">
//         <div className="absolute inset-0 h-[calc(100dvh-150px)] md:h-[calc(100vh-200px)]"> 
//            <MaturityNotification investments={activeInvestments} />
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

const parseNumber = (val) => {
    if (val === null || val === undefined || val === "") return 0;
    if (typeof val === 'number') return val;
    const cleanStr = String(val).replace(/[^0-9.-]+/g, ""); 
    return Number(cleanStr) || 0;
};

// --- DYNAMIC CURRENCY FORMATTER ---
const formatCurrency = (num) => {
    if (!num) return "₹0";
    if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
    if (num >= 100000) return `₹${(num / 100000).toFixed(2)} L`;
    if (num >= 1000) return `₹${(num / 1000).toFixed(2)} K`;
    return `₹${num.toFixed(0)}`;
};

const parseInvestmentId = (id) => {
    if (!id) return { baseId: "", version: 0 };
    const parts = id.toString().split('.');
    return {
        baseId: parts[0],
        version: parts.length > 1 ? parseInt(parts[1], 10) : 0
    };
};

const MaturityManager = () => {
  const { individualSummaryContext } = useData();
  const [activeInvestments, setActiveInvestments] = useState([]); 
  const navigate = useNavigate();

  // --- FIXED: SMART VERSIONING LOGIC ---
  useEffect(() => {
    if (!individualSummaryContext || individualSummaryContext.length === 0) return;

    // STEP 1: Find the absolute highest version number for EVERY base family
    const maxVersionMap = new Map();

    individualSummaryContext.forEach(item => {
        const { baseId, version } = parseInvestmentId(item.investId);
        if (!maxVersionMap.has(baseId) || version > (maxVersionMap.get(baseId) || -1)) {
            maxVersionMap.set(baseId, version);
        }
    });

    // STEP 2: Collect ALL yearly records that belong to the highest version
    const activeLatestVersions = individualSummaryContext.filter(item => {
        const { baseId, version } = parseInvestmentId(item.investId);
        const isHighestVersion = version === maxVersionMap.get(baseId);
        
        // Hide only if the account is completely paid/settled
        const isPaid = item.status === true || item.status === "true";
        
        // Return all records for the latest version so multi-year math works!
        return isHighestVersion && !isPaid;
    });

    setActiveInvestments(activeLatestVersions);
  }, [individualSummaryContext]);

  // --- RESTORED: YOUR ORIGINAL PERFECT STATS CALCULATION ---
  const stats = useMemo(() => {
    const uniqueInvestments = {};

    activeInvestments.forEach(item => {
        const id = item.investId;
        
        const p = parseNumber(item.amount);

        const r = parseNumber(item.consolidatedProfit);


        if (!uniqueInvestments[id]) {
            uniqueInvestments[id] = { principal: 0, returns: 0 };
        }

        // PRINCIPAL: Take the maximum principal found for this ID (Avoids summing duplicates across 3 years)
        uniqueInvestments[id].principal = Math.max(uniqueInvestments[id].principal, p);
        
        // RETURNS: Sum all returns for this ID (FY22 + FY23 + FY24...)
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
    <div className="p-3 md:p-6 flex flex-col gap-4 md:gap-6 bg-gray-50/50 min-h-[100dvh]">
      
      {/* Page Header */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4">
        <div className="w-full xl:w-auto">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-xs md:text-sm text-gray-500 hover:text-gray-800 mb-2 transition-colors"
          >
            <ArrowLeft className="w-3 h-3 md:w-4 md:h-4" /> Back
          </button>
          <h1 className="text-xl md:text-3xl font-bold text-gray-900 flex items-center gap-2 md:gap-3">
            <Wallet className="w-6 h-6 md:w-8 md:h-8 text-primary shrink-0" />
            Maturity Operations
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-1">
            Managing latest investment versions. 
            <span className="text-blue-600 font-medium ml-1 block sm:inline">
               (Only showing newest account versions)
            </span>
          </p>
        </div>

        {/* Quick Stats
        {/* <div className="flex w-full xl:w-auto gap-2 md:gap-4">
           <div className="flex-1 bg-white p-2.5 md:p-3 rounded-xl border shadow-sm flex flex-col sm:flex-row sm:items-center gap-2 md:gap-3">
              <div className="w-7 h-7 md:w-10 md:h-10 bg-green-50 rounded-full text-green-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div>
                <span className="text-[9px] md:text-xs text-gray-500 uppercase font-bold block mb-0.5">Active Accounts</span>
                <p className="text-lg md:text-xl font-bold text-gray-900 leading-none">{Object.keys(
                   activeInvestments.reduce((acc, curr) => { acc[curr.investId] = true; return acc; }, {})
                ).length}</p>
              </div>
           </div>

           <div className="flex-[1.2] md:flex-1 bg-white p-2.5 md:p-3 rounded-xl border shadow-sm flex flex-col sm:flex-row sm:items-center gap-2 md:gap-3">
              <div className="w-7 h-7 md:w-10 md:h-10 bg-blue-50 rounded-full text-blue-600 flex items-center justify-center shrink-0">
                <TrendingUp className="w-4 h-4 md:w-5 md:h-5" />
              </div>
              <div> */}
                {/* <span className="text-[9px] md:text-xs text-gray-500 uppercase font-bold block mb-0.5">Total Liability</span>
                <p className="text-sm md:text-xl font-bold text-gray-900 leading-none mb-1">
                    {formatCurrency(stats.total)}
                </p> */}
                {/* <div className="text-[8px] md:text-[10px] text-gray-500 font-medium flex flex-wrap gap-x-1.5 leading-tight">
                    <span>Prin: {formatCurrency(stats.principal)}</span>
                    <span className="hidden sm:inline">+</span>
                    <span className="text-green-600">Ret: {formatCurrency(stats.returns)}</span>
        //         </div> */}
              {/* </div>
        //    </div>
        // </div> */}
      </div>

      {/* Main Content */}
      <div className="flex-1 relative -mx-3 md:mx-0">
        <div className="absolute inset-0 h-[calc(100dvh-150px)] md:h-[calc(100vh-200px)]"> 
           <MaturityNotification investments={activeInvestments} />
        </div>
      </div>
    </div>
  );
};

export default MaturityManager;