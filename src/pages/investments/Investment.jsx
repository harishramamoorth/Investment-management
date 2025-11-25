import React, { useEffect, useState } from 'react'
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ReceiptIndianRupee,
  Tags
} from "lucide-react";
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

import BarChartOverview from '../../components/dashboard/BarCharOverview';
import LineChartOverview from '../../components/dashboard/LineChartOverview';

function Investment() {
  const sampleData = [
  { date: "2024-12-01", income: 50000, expense: 20000,amount:70000,total:100000 },
  { date: "2024-12-05", income: 90000, expense: 30000,amount:70000,total:100000 },
  { date: "2024-12-10", income: 125000, expense: 37000,amount:70000,total:100000 },
  { date: "2024-12-15", income: 160000, expense: 39000,amount:70000,total:100000 },
  { date: "2024-11-01", income: 55000, expense: 23000,amount:70000,total:100000 },
  { date: "2024-11-05", income: 95000, expense: 32000 ,amount:70000,total:100000},
];

    const {user} = useAuth();
    const {userContext,individualSummaryContext} = useData();
    // const [investments,setInvestments] = useState([]);

    const [investments, setInvestments] = useState({
                list: [],
                totalInvestment: 0,
                totalReturns: 0,
                total: 0,
                });

    useEffect(() => {
  if (!userContext?._id || !individualSummaryContext) return;

  const list = individualSummaryContext.filter(
    (i) => i.investorId._id === userContext._id
  );

  const totalInvestment = list.reduce(
    (sum, item) => sum + (item.amount || 0),
    0
  );

  const totalReturns = list.reduce(
    (sum, item) => sum + (item.consolidatedProfit || 0),
    0
  );

  const total = totalInvestment + totalReturns;

  setInvestments({
    list,
    totalInvestment,
    totalReturns,
    total,
  });
  console.log(userContext);
  console.log(list);
   console.log(individualSummaryContext);
}, [individualSummaryContext, userContext]);

    const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString) => {
   if (!dateString) return "N/A";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "N/A";
  return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }
   
// const barChartData = Object.values(
//   investments.list.reduce((acc, inv) => {
//     const year = inv?.yearSummaryId?.year;
//     if (!acc[year]) acc[year] = { year, consolidatedProfit: 0 };

//     acc[year].consolidatedProfit += inv?.consolidatedProfit || 0;
//     return acc;
//   }, {})
// );
// Prepare dynamic bar chart data
const barChartData = investments.list.map((inv) => ({
  year: inv?.yearSummaryId?.year,
  investId:inv?.investId,
  consolidatedProfit: inv?.consolidatedProfit || 0,
  investment:inv?.amount ||0,
}));


  return (
  
      <div className="space-y-6 px-6">
      

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
                    <StatsCard
                        title="Total Investment"
                        value={formatCurrency(investments.totalInvestment)}
                        icon={<ReceiptIndianRupee className="w-5 h-5" />}
                       
                   />

                <StatsCard
                    title="Returns"
                    value={formatCurrency(investments.totalReturns)}
                    icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  />
                  <StatsCard
                    title="Total"
                    value={formatCurrency(investments.total)}
                    icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  />
         
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       
        </div>
          <div className="p-4 space-y-6">
                    <BarChartOverview
                title="Investment Analysis"
                data={barChartData}
                xAxisKey="investId"
                // xAxisKey="year"
                barKeys={[
                    {key: "investment",color: "#16a34a", name: "Investment",},
                    {key: "consolidatedProfit",color: "#a39316ff", name: "Returns",},
                    
                ]}
                />

      {/* <LineChartOverview data={sampleData} /> */}
    </div>
     <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          
          {investments.list?.map((investment) => (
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
                    <span className="font-medium text-foreground"> {formatDate(investment?.maturityDate)}</span>
                  </div>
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
};



export default Investment






