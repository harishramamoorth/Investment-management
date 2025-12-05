

import React, { useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import ReportDownloader from "@/components/Report/ReportDownloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReceiptIndianRupee, Tags } from "lucide-react";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import BarChartOverview from "@/components/dashboard/BarCharOverview";
import { useParams } from "react-router-dom";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import DataTable from "@/components/Table/DataTable";

function InvestorDetail() {
  
  const investmentColumns = [
      // {
      //   id: "actions",
      //   header: "Actions",
      //   cell: ({ row }) => (
      //     <div className="flex gap-2">
      //       <Button
      //         size="icon"
      //         variant="default"
      //         onClick={(e) => {
      //           e.stopPropagation();
      //           handleEdit(row.original);
      //         }}
      //       >
      //         <Edit className="w-4 h-4" />
      //       </Button>
      //       <Button
      //         size="icon"
      //         variant="destructive"
      //         onClick={(e) => {
      //           e.stopPropagation();
      //           handleDeleteClick(row.original._id);
      //         }}
      //       >
      //         <Trash2 className="w-4 h-4" />
      //       </Button>
      //     </div>
      //   ),
      // },
      { accessorKey: "investId", header: "Investment ID" },
      {
        accessorKey: "yearSummaryId",
        header: "Summary title",
        cell: (info) => {
          const summary = info.getValue();
          return summary?.year || "N/A";
        },
      },
      // {
      //   accessorKey: "investorId",
      //   header: "Investor",
      //   cell: (info) => {
      //     const investor = info.getValue();
      //     return investor?.name || "N/A";
      //   },
      // },
      {
        accessorKey: "date",
        header: "Investment Date",
        cell: (info) => {
          const val = info.getValue();
          if (!val) return "N/A";
          const d = new Date(val);
          if (isNaN(d.getTime())) return "N/A";
          return d.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
        },
      },
      {
        accessorKey: "agreementDate",
        header: "Agreement Date",
        cell: (info) => {
          const val = info.getValue();
          if (!val) return "N/A";
          const d = new Date(val);
          if (isNaN(d.getTime())) return "N/A";
          return d.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
        },
      },
      {
        accessorKey: "amount",
        header: "Investment Amount",
        cell: (info) => {
          const amount = info.getValue();
          return formatCurrency(amount) || "N/A";
        },
      },
      { accessorKey: "lockinYears", header: "Lockin Years" },
      {
        accessorKey: "maturityDate",
        header: "Maturity Date",
        cell: (info) => {
          const val = info.getValue();
          if (!val) return "N/A";
          const d = new Date(val);
          if (isNaN(d.getTime())) return "N/A";
          return d.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          });
        },
      },
      {
        accessorKey: "shareRatio",
        header: "Share Ratio",
        cell: (info) => {
          const ratio = info.getValue();
          return `${ratio} %`;
        },
      },
      {
        accessorKey: "currentYearReturns",
        header: "Current Year Returns",
        cell: (info) => {
          const amount = info.getValue();
          return formatCurrency(amount) || "N/A";
        },
      },
      {
        accessorKey: "previousYearDueProfit",
        header: "Previous Year Due Profit",
        cell: (info) => {
          const amount = info.getValue();
          return formatCurrency(amount) || "N/A";
        },
      },
      {
        accessorKey: "consolidatedProfit",
        header: "Consolidated Profit",
        cell: (info) => {
          const amount = info.getValue();
          return formatCurrency(amount) || "N/A";
        },
      },
      {
        accessorKey: "returnsOnInvestment",
        header: "Returns On Investment",
        cell: (info) => {
          const ratio = info.getValue();
          return `${ratio} %`;
        },
      },
      {
        accessorKey: "description",
        header: "Description",
        cell: (info) => info.getValue()?.toString().slice(0, 50) || "-",
      },
    ];
  const { individualSummaryContext } = useData();
  const {id} = useParams();

  const [filteredList, setFilteredList] = useState([]);
  const [financialYears, setFinancialYears] = useState([]);
  const [selectedFY, setSelectedFY] = useState("");
  const [fullList, setFullList] = useState([]);
 const [view, setView] = useState("table");
  const [globalFilter, setGlobalFilter] = useState("");
  const [stats, setStats] = useState({
    totalInvestment: 0,
    totalReturns: 0,
    total: 0,
  });
const handleToggle = (newView) => setView(newView);
  // -----------------------
  //  LOAD USER INVESTMENTS
  // -----------------------
  useEffect(() => {
  
  const all = individualSummaryContext.filter(
    (i) => i.investorId._id === id
  );

  setFullList(all);   // ← Store ALL years for charts

  const years = [...new Set(all.map((x) => x.yearSummaryId.year))].sort();
  setFinancialYears(years);

  if (!selectedFY) setSelectedFY(years[years.length - 1]);
}, [individualSummaryContext]);



useEffect(() => {
  if (!selectedFY || !individualSummaryContext) return;

  // Filter investor's all data
  
const investorData = individualSummaryContext.filter(
    (i) => i.investorId._id === id
  );
  // ---------------------------
  // WHEN "ALL" YEARS SELECTED
  // ---------------------------
  if (selectedFY === "ALL") {
    setFilteredList(investorData); // show all rows

    // unique investment amount (one per investId)
    const uniqueInvestments = Object.values(
      investorData.reduce((acc, inv) => {
        if (!acc[inv.investId]) {
          acc[inv.investId] = { amount: inv.amount || 0 };
        }
        return acc;
      }, {})
    );

    // total investment — only unique records
    const totalInvestment = uniqueInvestments.reduce(
      (t, x) => t + x.amount,
      0
    );

    // total returns — sum ALL profits across years
    const totalReturns = investorData.reduce(
      (t, x) => t + (x.consolidatedProfit || 0),
      0
    );

    setStats({
      totalInvestment,
      totalReturns,
      total: totalInvestment + totalReturns,
    });

    return;
  }

  // ---------------------------
  // SINGLE YEAR SELECTED
  // ---------------------------
  const list = investorData.filter(
    (i) => i.yearSummaryId.year === selectedFY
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
          <option value="ALL">All Years</option>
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
          title={`Total Investment ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalInvestment)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
        />
        <StatsCard
          title={`Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalReturns)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
        />
        <StatsCard
          title={`Total ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.total)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
        />
      </div>
    
          
     <div className="flex items-center justify-between gap-3 ">
       <ReportDownloader data={filteredList}
                                             title={`Investment Report- ${selectedFY}`}
                                             columns={[
                                                 { header: "Investment Id", key: "investId" },
                                                 { header: "Financial Year", key: "yearSummaryId.year" },
                                                 { header: "Investor Id", key: "investorId.customId" },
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
          <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
        </div>
                                              {/* ----------------------- */}
      {/*   INVESTMENT DETAILS    */}
      {/* ----------------------- */}
       {view === "table" && (
            <div>
              <DataTable
                data={filteredList}
                columns={investmentColumns}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
               // onRowClick={handleRowClick}
              />
            </div>
          )}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
    
           {view === "card" && ( <>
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
         
        ))} </>)}
      </div>
      {/* ----------------------- */}
      {/*   PER INVESTMENT CHART  */}
      {/* ----------------------- */}
      <div className="space-y-10 mt-8">
        {Object.keys(investmentGroups).map((investId) => {
          const chartData = investmentGroups[investId].map((x) => ({
            year: x.yearSummaryId.year,
            investment: x.amount || 0,
            consolidatedProfit: x.consolidatedProfit || 0,
          })).sort((a, b) => {
          const yearA = parseInt(a.year.split("-")[0]);
          const yearB = parseInt(b.year.split("-")[0]);
          return yearA - yearB; // ASCENDING
        });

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

     
    </div>
  );
}

export default InvestorDetail;
