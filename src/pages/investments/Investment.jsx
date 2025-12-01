// import React, { useEffect, useState } from 'react'
// import { StatsCard } from "@/components/dashboard/StatsCard";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { 
//   ReceiptIndianRupee,
//   Tags
// } from "lucide-react";
// import { useData } from '../../context/DataContext';
// import { useAuth } from '../../context/AuthContext';

// import BarChartOverview from '../../components/dashboard/BarCharOverview';
// import LineChartOverview from '../../components/dashboard/LineChartOverview';

// function Investment() {
//   const sampleData = [
//   { date: "2024-12-01", income: 50000, expense: 20000,amount:70000,total:100000 },
//   { date: "2024-12-05", income: 90000, expense: 30000,amount:70000,total:100000 },
//   { date: "2024-12-10", income: 125000, expense: 37000,amount:70000,total:100000 },
//   { date: "2024-12-15", income: 160000, expense: 39000,amount:70000,total:100000 },
//   { date: "2024-11-01", income: 55000, expense: 23000,amount:70000,total:100000 },
//   { date: "2024-11-05", income: 95000, expense: 32000 ,amount:70000,total:100000},
// ];

//     const {user} = useAuth();
//     const {userContext,individualSummaryContext} = useData();
//     // const [investments,setInvestments] = useState([]);

//     const [investments, setInvestments] = useState({
//                 list: [],
//                 totalInvestment: 0,
//                 totalReturns: 0,
//                 total: 0,
//                 });

//     useEffect(() => {
//   if (!userContext?._id || !individualSummaryContext) return;

//   const list = individualSummaryContext.filter(
//     (i) => i.investorId._id === userContext._id
//   );

//   const totalInvestment = list.reduce(
//     (sum, item) => sum + (item.amount || 0),
//     0
//   );

//   const totalReturns = list.reduce(
//     (sum, item) => sum + (item.consolidatedProfit || 0),
//     0
//   );

//   const total = totalInvestment + totalReturns;

//   setInvestments({
//     list,
//     totalInvestment,
//     totalReturns,
//     total,
//   });
//   console.log(userContext);
//   console.log(list);
//    console.log(individualSummaryContext);
// }, [individualSummaryContext, userContext]);

//     const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency: 'INR',
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0,
//     }).format(amount)
//   }

//   const formatDate = (dateString) => {
//    if (!dateString) return "N/A";
//   const date = new Date(dateString);
//   if (isNaN(date.getTime())) return "N/A";
//   return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     })
//   }
   
// // const barChartData = Object.values(
// //   investments.list.reduce((acc, inv) => {
// //     const year = inv?.yearSummaryId?.year;
// //     if (!acc[year]) acc[year] = { year, consolidatedProfit: 0 };

// //     acc[year].consolidatedProfit += inv?.consolidatedProfit || 0;
// //     return acc;
// //   }, {})
// // );
// // Prepare dynamic bar chart data
// const barChartData = investments.list.map((inv) => ({
//   year: inv?.yearSummaryId?.year,
//   investId:inv?.investId,
//   consolidatedProfit: inv?.consolidatedProfit || 0,
//   investment:inv?.amount ||0,
// }));


//   return (
  
//       <div className="space-y-6 px-6">
      

//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
//                     <StatsCard
//                         title="Total Investment"
//                         value={formatCurrency(investments.totalInvestment)}
//                         icon={<ReceiptIndianRupee className="w-5 h-5" />}
                       
//                    />

//                 <StatsCard
//                     title="Returns"
//                     value={formatCurrency(investments.totalReturns)}
//                     icon={<ReceiptIndianRupee className="w-5 h-5" />}
//                   />
//                   <StatsCard
//                     title="Total"
//                     value={formatCurrency(investments.total)}
//                     icon={<ReceiptIndianRupee className="w-5 h-5" />}
//                   />
         
//         </div>

//         {/* Main Content Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       
//         </div>
//           <div className="p-4 space-y-6">
//                     <BarChartOverview
//                 title="Investment Analysis"
//                 data={barChartData}
//                 //xAxisKey="investId"
//                  xAxisKey="year"
//                 barKeys={[
//                     {key: "investment",color: "#16a34a", name: "Investment",},
//                     {key: "consolidatedProfit",color: "#a39316ff", name: "Returns",},
                    
//                 ]}
//                 />

//       {/* <LineChartOverview data={sampleData} /> */}
//     </div>
//      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          
//           {investments.list?.map((investment) => (
//             <Card key={investment._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group">
//               <CardHeader className="pb-3">
//                 <div className="flex items-start justify-between">
//                   <div className="flex-1">
//                     <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
//                      {investment?.investorId?.name}
//                     </CardTitle>
//                   </div>
//                 </div>
                 
//               </CardHeader>
           
//               <CardContent className="space-y-4">
//                 <p className="text-sm text-muted-foreground line-clamp-2">
//                   {investment.description}
//                 </p>

//                 {/* Summary Details */}
//                 <div className="space-y-2 text-sm">
//                    <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Financial Year:</span>
//                     <span className="font-medium text-foreground"> {investment?.yearSummaryId?.year}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Investment Id:</span>
//                     <span className="font-medium text-foreground"> {investment?.investId}</span>
//                   </div>
//                    <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Date of Investment:</span>
//                     <span className="font-medium text-foreground"> {formatDate(investment?.date)}</span>
//                   </div>
                  
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Investment Amount:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(investment?.amount)} </span>
//                   </div>
//                    <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Date of Agreement:</span>
//                     <span className="font-medium text-foreground"> {formatDate(investment?.agreementDate)}</span>
//                   </div>
//                    <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Lockin Years:</span>
//                     <span className="font-medium text-foreground"> {investment?.lockinYears}</span>
//                   </div>
//                    <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Maturity Date:</span>
//                     <span className="font-medium text-foreground"> {formatDate(investment?.maturityDate)}</span>
//                   </div>
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Share Ratio:</span>
//                     <span className="font-medium text-foreground"> {investment.shareRatio} % </span>
//                   </div>
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Current Year Returns:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(investment.currentYearReturns)} </span>
//                   </div>
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Previous Year Due Profit:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(investment.previousYearDueProfit)} </span>
//                   </div>
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Consolidated Investment Profit:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(investment.consolidatedProfit)} </span>
//                   </div>
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Returns on Investment:</span>
//                     <span className="font-medium text-foreground"> {investment.returnsOnInvestment} % </span>
//                   </div>
                         
    
//                 </div>

              
//               </CardContent>
//             </Card>
//           ))}
//         </div>
    

    
//       </div>
   
//   );
// };



// export default Investment






import React, { useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import ReportDownloader from "@/components/Report/ReportDownloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReceiptIndianRupee, Tags } from "lucide-react";
import { useData } from "../../context/DataContext";
import { useAuth } from "../../context/AuthContext";
import BarChartOverview from "../../components/dashboard/BarCharOverview";


function Investment() {
  const { user } = useAuth();
  const { userContext, individualSummaryContext } = useData();

  const [filteredList, setFilteredList] = useState([]);
  const [financialYears, setFinancialYears] = useState([]);
  const [selectedFY, setSelectedFY] = useState("");
  const [fullList, setFullList] = useState([]);

  const [stats, setStats] = useState({
    totalInvestment: 0,
    totalReturns: 0,
    total: 0,
  });

  // -----------------------
  //  LOAD USER INVESTMENTS
  // -----------------------
  useEffect(() => {
  if (!userContext?._id || !individualSummaryContext) return;

  const all = individualSummaryContext.filter(
    (i) => i.investorId._id === userContext._id
  );

  setFullList(all);   // ← Store ALL years for charts

  const years = [...new Set(all.map((x) => x.yearSummaryId.year))].sort();
  setFinancialYears(years);

  if (!selectedFY) setSelectedFY(years[years.length - 1]);
}, [individualSummaryContext, userContext]);


  // ------------------------------
  //   FILTER DATA BY SELECTED FY
  // ------------------------------
  useEffect(() => {
  if (!selectedFY || !individualSummaryContext) return;

  const list = individualSummaryContext.filter(
    (i) =>
      i.investorId._id === userContext._id &&
      i.yearSummaryId.year === selectedFY
  );

  setFilteredList(list);

  const unique = Object.values(
    list.reduce((acc, inv) => {
      if (!acc[inv.investId]) {
        acc[inv.investId] = {
          amount: inv.amount || 0,
          consolidatedProfit: inv.consolidatedProfit || 0,
        };
      }
      return acc;
    }, {})
  );

  const totalInvestment = unique.reduce((t, x) => t + x.amount, 0);
  const totalReturns = unique.reduce((t, x) => t + x.consolidatedProfit, 0);

  setStats({
    totalInvestment,
    totalReturns,
    total: totalInvestment + totalReturns,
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

      {/* ----------------------- */}
      {/*  FINANCIAL YEAR FILTER  */}
      {/* ----------------------- */}
      <div className="w-full flex justify-end">
        <select
          className="border rounded-md p-2 text-sm"
          value={selectedFY}
          onChange={(e) => setSelectedFY(e.target.value)}
        >
          {financialYears.map((yr) => (
            <option key={yr} value={yr}>
              {yr}
            </option>
          ))}
        </select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Investment"
          value={formatCurrency(stats.totalInvestment)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
        />
        <StatsCard
          title="Returns"
          value={formatCurrency(stats.totalReturns)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
        />
        <StatsCard
          title="Total"
          value={formatCurrency(stats.total)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
        />
      </div>
    
           <ReportDownloader data={filteredList}
                                             title={`Investment Report- ${selectedFY}`}
                                             columns={[
                                                 { header: "Investment Id", key: "investId" },
                                                 { header: "Financial Year", key: "yearSummaryId.year" },
                                                 { header: "Investor Name", key: "investorId.name" },
                                                 { header: "Date of Investment", key: "date" ,type: "date"},
                                                 { header: "Investment Amount", key: "amount" },
                                                 { header: "Date of Agreement", key: "agreementDate",type: "date" },
                                                 { header: "Lockin Years", key: "lockinYears"},
                                                 { header: "Maturity Date", key: "maturityDate",type: "date"},
                                                 { header: "Share Ratio", key: "shareRatio" },
                                                 { header: "Current Year Returns", key: "currentYearReturns" },
                                                 { header: "Previous Year Due Returns", key: "previousYearDueProfit" },
                                                 { header: "Consolidated Investment Profit", key: "consolidatedProfit" },
                                                 { header: "Returns On Investment Ratio", key: "returnsOnInvestment" },
                                                        
                                             ]} />
      {/* ----------------------- */}
      {/*   PER INVESTMENT CHART  */}
      {/* ----------------------- */}
      <div className="space-y-10 mt-8">
        {Object.keys(investmentGroups).map((investId) => {
          const chartData = investmentGroups[investId].map((x) => ({
            year: x.yearSummaryId.year,
            investment: x.amount || 0,
            consolidatedProfit: x.consolidatedProfit || 0,
          }));

          return (
            <BarChartOverview
              key={investId}
              title={`Investment Analysis - ${investId}`}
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
          );
        })}
      </div>

      {/* ----------------------- */}
      {/*   INVESTMENT DETAILS    */}
      {/* ----------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
        {filteredList.map((investment) => (
          <Card key={investment._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group">
               <CardHeader className="pb-3">
                 <div className="flex items-start justify-between">
                   <div className="flex-1">
                     <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
                      {investment?.investorId?.name}
                    </CardTitle>
                   </div>
                 </div>
                 
               </CardHeader>
           
               <CardContent className="space-y-4">
                 <p className="text-sm text-muted-foreground line-clamp-2">
                   {investment.description}
                 </p>

                {/* Summary Details */}
                 <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                     <Tags className="w-4 h-4" />
                     <span>Financial Year:</span>
                    <span className="font-medium text-foreground"> {investment?.yearSummaryId?.year}</span>
                   </div>
                   <div className="flex items-center gap-2 text-muted-foreground">
                     <Tags className="w-4 h-4" />
                     <span>Investment Id:</span>
                     <span className="font-medium text-foreground"> {investment?.investId}</span>
                  </div>    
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
                     <span className="font-medium text-foreground"> {formatDate(investment?.maturityDate)}</span>                   </div>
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
                         
    
                </div>

              
               </CardContent>
            </Card>
         
        ))}
      </div>
    </div>
  );
}

export default Investment;
