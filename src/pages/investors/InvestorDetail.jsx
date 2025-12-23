import React, { useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/StatsCard";
import ReportDownloader from "@/components/Report/ReportDownloader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReceiptIndianRupee, Tags, User, Calendar, TrendingUp, Clock, CheckCircle, XCircle, Repeat, IndianRupee, RefreshCw, FileText, RotateCcw } from "lucide-react";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import BarChartOverview from "@/components/dashboard/BarCharOverview";
import { useParams } from "react-router-dom";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import DataTable from "@/components/Table/DataTable";

function InvestorDetail() {
  
  const investmentColumns = [
    { accessorKey: "investId", header: "Investment ID" },
    {
      accessorKey: "yearSummaryId",
      header: "Financial Year",
      cell: (info) => {
        const summary = info.getValue();
        return summary?.year || "N/A";
      },
    },
    {
      accessorKey: "investorId",
      header: "Investor",
      cell: (info) => {
        const investor = info.getValue();
        return investor?.name || "N/A";
      },
    },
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
    {
      accessorKey: "reinvested",
      header: "Reinvested",
      cell: (info) => {
        const value = info.getValue();
        if (value === true || value === "true") return "Yes";
        if (value === false || value === "false") return "No";
        return "N/A";
      },
    },
    {
      accessorKey: "reinvestedAmount",
      header: "Reinvested Amount",
      cell: (info) => {
        const amount = info.getValue();
        return formatCurrency(amount) || "N/A";
      },
    },
    {
      accessorKey: "reinvestedDescription",
      header: "Reinvestment Description",
      cell: (info) => info.getValue()?.toString().slice(0, 50) || "-",
    },
    {
      accessorKey: "paymentStatus",
      header: "Payment Status",
      cell: (info) => {
        const status = info.getValue();
        if (!status) return "N/A";
        
        // Parse the payment status from database
        const statusParts = status.split("|");
        const returnStatus = statusParts[0]?.trim();
        const principalStatus = statusParts[1]?.trim();
        
        const isAccumulating = returnStatus?.includes("ACCUMULATING");
        const isLocked = principalStatus?.includes("LOCKED-IN");
        
        return (
          <div className="flex flex-col gap-1">
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
              isAccumulating 
                ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                : 'bg-gray-100 text-gray-800 border border-gray-200'
            }`}>
              {returnStatus || "N/A"}
            </div>
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
              isLocked 
                ? 'bg-purple-100 text-purple-800 border border-purple-200' 
                : 'bg-gray-100 text-gray-800 border border-gray-200'
            }`}>
              {principalStatus || "N/A"}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "action",
      header: "Action Required",
      cell: (info) => {
        const action = info.getValue();
        if (!action) return "-";
        return (
          <div className="text-sm text-muted-foreground max-w-xs">
            {action}
          </div>
        );
      },
    },
    {
      id: "status",
      header: "Status",
      cell: (info) => {
        const investment = info.row.original;
        const isMatured = checkIfMatured(investment.maturityDate);
        const isReinvested = getIsReinvested(investment);
        
        return (
          <div className="flex flex-col gap-1">
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              isMatured 
                ? 'bg-red-100 text-red-800 border border-red-200' 
                : 'bg-green-100 text-green-800 border border-green-200'
            }`}>
              {isMatured ? (
                <>
                  <XCircle className="w-3 h-3" />
                  <span>MATURED</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-3 h-3" />
                  <span>ACTIVE</span>
                </>
              )}
            </div>
            {isReinvested && (
              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                <RotateCcw className="w-3 h-3" />
                <span>REINVESTED</span>
              </div>
            )}
          </div>
        );
      },
    },
  ];
  
  const { individualSummaryContext } = useData();
  const { id } = useParams();

  const [filteredList, setFilteredList] = useState([]);
  const [financialYears, setFinancialYears] = useState([]);
  const [selectedFY, setSelectedFY] = useState("");
  const [fullList, setFullList] = useState([]);
  const [view, setView] = useState("card");
  const [globalFilter, setGlobalFilter] = useState("");
  const [stats, setStats] = useState({
    totalInvestment: 0,
    totalReturns: 0,
    total: 0,
    activeInvestments: 0,
    maturedInvestments: 0,
    reinvestedInvestments: 0,
    totalReinvestedAmount: 0,
    reinvestedInvestmentIds: [] // Added to track which investments are reinvested
  });
  const [investorInfo, setInvestorInfo] = useState(null);
  
  const handleToggle = (newView) => setView(newView);
  
  // Check if investment is matured
  const checkIfMatured = (maturityDate) => {
    if (!maturityDate) return false;
    const today = new Date();
    const maturity = new Date(maturityDate);
    return maturity < today;
  };

  // Check if investment is reinvested using the new boolean field
  const getIsReinvested = (investment) => {
    return investment.reinvested === true || investment.reinvested === "true";
  };

  // Calculate days remaining
  const calculateDaysRemaining = (maturityDate) => {
    const today = new Date();
    const maturity = new Date(maturityDate);
    const diffTime = maturity - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // -----------------------
  //  LOAD USER INVESTMENTS
  // -----------------------
  useEffect(() => {
    const all = individualSummaryContext.filter(
      (i) => i.investorId._id === id
    );

    setFullList(all);

    const years = [...new Set(all.map((x) => x.yearSummaryId.year))].sort();
    setFinancialYears(years);

    if (!selectedFY) setSelectedFY("ALL");

    if (all.length > 0) {
      setInvestorInfo(all[0].investorId);
    }
  }, [individualSummaryContext]);

  useEffect(() => {
    if (!selectedFY || !individualSummaryContext) return;

    const investorData = individualSummaryContext.filter(
      (i) => i.investorId._id === id
    );

    if (selectedFY === "ALL") {
      setFilteredList(investorData);

      const uniqueInvestments = Object.values(
        investorData.reduce((acc, inv) => {
          if (!acc[inv.investId]) {
            const isReinvested = getIsReinvested(inv);
            acc[inv.investId] = { 
              amount: inv.amount || 0,
              maturityDate: inv.maturityDate,
              isReinvested: isReinvested,
              reinvestedAmount: isReinvested ? (inv.reinvestedAmount || 0) : 0
            };
          }
          return acc;
        }, {})
      );

      const totalInvestment = uniqueInvestments.reduce(
        (t, x) => t + x.amount,
        0
      );

      const totalReturns = investorData.reduce(
        (t, x) => t + (x.consolidatedProfit || 0),
        0
      );

      const activeCount = uniqueInvestments.filter(inv => 
        !checkIfMatured(inv.maturityDate)
      ).length;
      
      const maturedCount = uniqueInvestments.filter(inv => 
        checkIfMatured(inv.maturityDate)
      ).length;
      
      // Get unique reinvested investment IDs
      const reinvestedInvestmentIds = [...new Set(
        investorData
          .filter(inv => getIsReinvested(inv))
          .map(inv => inv.investId)
      )];
      
      const reinvestedCount = reinvestedInvestmentIds.length;
      
      const totalReinvestedAmount = investorData
        .filter(inv => getIsReinvested(inv))
        .reduce((sum, inv) => sum + (inv.reinvestedAmount || 0), 0);

      setStats({
        totalInvestment,
        totalReturns,
        total: totalInvestment + totalReturns,
        activeInvestments: activeCount,
        maturedInvestments: maturedCount,
        reinvestedInvestments: reinvestedCount,
        totalReinvestedAmount,
        reinvestedInvestmentIds
      });

      return;
    }

    const list = investorData.filter(
      (i) => i.yearSummaryId.year === selectedFY
    );

    setFilteredList(list);

    const unique = Object.values(
      list.reduce((acc, inv) => {
        if (!acc[inv.investId]) {
          const isReinvested = getIsReinvested(inv);
          acc[inv.investId] = {
            amount: inv.amount || 0,
            consolidatedProfit: inv.consolidatedProfit || 0,
            maturityDate: inv.maturityDate,
            isReinvested: isReinvested,
            reinvestedAmount: isReinvested ? (inv.reinvestedAmount || 0) : 0
          };
        }
        return acc;
      }, {})
    );

    const totalInvestment = unique.reduce((t, x) => t + x.amount, 0);
    const totalReturns = unique.reduce((t, x) => t + x.consolidatedProfit, 0);
    
    const activeCount = unique.filter(inv => 
      !checkIfMatured(inv.maturityDate)
    ).length;
    
    const maturedCount = unique.filter(inv => 
      checkIfMatured(inv.maturityDate)
    ).length;
    
    // Get unique reinvested investment IDs for selected FY
    const reinvestedInvestmentIds = [...new Set(
      list
        .filter(inv => getIsReinvested(inv))
        .map(inv => inv.investId)
    )];
    
    const reinvestedCount = reinvestedInvestmentIds.length;
    
    const totalReinvestedAmount = list
      .filter(inv => getIsReinvested(inv))
      .reduce((sum, inv) => sum + (inv.reinvestedAmount || 0), 0);

    setStats({
      totalInvestment,
      totalReturns,
      total: totalInvestment + totalReturns,
      activeInvestments: activeCount,
      maturedInvestments: maturedCount,
      reinvestedInvestments: reinvestedCount,
      totalReinvestedAmount,
      reinvestedInvestmentIds
    });
  }, [selectedFY, individualSummaryContext]);

  // Group investments by investId
  const investmentGroups = fullList.reduce((acc, item) => {
    if (!acc[item.investId]) acc[item.investId] = [];
    acc[item.investId].push(item);
    return acc;
  }, {});

  // Get unique investment groups based on selected FY
  const getFilteredInvestmentGroups = () => {
    if (selectedFY === "ALL") {
      return investmentGroups;
    }
    
    const filteredGroups = {};
    Object.keys(investmentGroups).forEach(investId => {
      const filteredYears = investmentGroups[investId].filter(
        item => item.yearSummaryId.year === selectedFY
      );
      if (filteredYears.length > 0) {
        filteredGroups[investId] = filteredYears;
      }
    });
    return filteredGroups;
  };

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

      {/* Investor Info Header */}
      {investorInfo && (
        <div className="border rounded-xl p-6 bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{investorInfo.name}</h2>
              <p className="text-muted-foreground">
                
              </p>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm font-medium">{stats.activeInvestments} Active</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium">{stats.maturedInvestments} Matured</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-medium">{stats.reinvestedInvestments} Reinvested</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Financial Year Filter */}
      <div className="w-full flex justify-between items-center">
        <div className="relative">
          <select
            className="border rounded-lg px-4 py-2 pr-10 bg-white dark:bg-gray-800 appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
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
          <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
        </div>

        <div className="flex items-center gap-3">
          <ReportDownloader 
            data={filteredList}
            title={`Investment Report - ${selectedFY}`}
            columns={[
              { header: "Investment Id", key: "investId" },
              { header: "Financial Year", key: "yearSummaryId.year" },
              { header: "Investor Id", key: "investorId.customId" },
              { header: "Investor Name", key: "investorId.name" },
              { header: "Date of Investment", key: "date", type: "date" },
              { header: "Investment Amount", key: "amount" },
              { header: "Reinvested", key: "reinvested" },
              { header: "Reinvested Amount", key: "reinvestedAmount" },
              { header: "Reinvestment Description", key: "reinvestedDescription" },
              { header: "Date of Agreement", key: "agreementDate", type: "date" },
              { header: "Lockin Years", key: "lockinYears"},
              { header: "Maturity Date", key: "maturityDate", type: "date"},
              { header: "Share Ratio", key: "shareRatio" },
              { header: "Current Year Returns", key: "currentYearReturns" },
              { header: "Previous Year Due Returns", key: "previousYearDueProfit" },
              { header: "Consolidated Investment Profit", key: "consolidatedProfit" },
              { header: "Returns On Investment Ratio", key: "returnsOnInvestment" },
              { header: "Description", key: "description" },
              { header: "Payment Status", key: "paymentStatus" },
              { header: "Action Required", key: "action" },
            ]} 
          />
          <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
        </div>
      </div>

      {/* Stats Cards - UPDATED: Show count for Reinvested, not amount */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <StatsCard
          title={`Total Investment ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalInvestment)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
        />
        <StatsCard
          title={`Total Returns ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.totalReturns)}
          icon={<TrendingUp className="w-5 h-5" />}
        />
        <StatsCard
          title={`Portfolio Value ${selectedFY === "ALL" ? "" : "in " + selectedFY}`}
          value={formatCurrency(stats.total)}
          icon={<ReceiptIndianRupee className="w-5 h-5" />}
        />
        <StatsCard
          title="Active"
          value={stats.activeInvestments}
          icon={<CheckCircle className="w-5 h-5 text-green-600" />}
          description="Ongoing"
        />
        <StatsCard
          title="Matured"
          value={stats.maturedInvestments}
          icon={<XCircle className="w-5 h-5 text-red-600" />}
          description="Completed"
        />
        <StatsCard
          title="Reinvested"
          value={stats.reinvestedInvestments}
          icon={<RefreshCw className="w-5 h-5 text-blue-600" />}
          description={`${stats.reinvestedInvestmentIds.join(", ") || "None"}`}
        />
      </div>

      {/* Investment Details */}
      {view === "table" && (
        <div>
          <DataTable
            data={filteredList}
            columns={investmentColumns}
            globalFilter={globalFilter}
            onGlobalFilterChange={setGlobalFilter}
          />
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
        {view === "card" && ( 
          <>
            {Object.entries(getFilteredInvestmentGroups()).map(([investId, investments]) => {
              // Sort investments by year
              const sortedInvestments = investments.sort((a, b) => 
                a.yearSummaryId.year.localeCompare(b.yearSummaryId.year)
              );
              
              const latestInvestment = sortedInvestments[sortedInvestments.length - 1];
              const isMatured = checkIfMatured(latestInvestment.maturityDate);
              const daysRemaining = calculateDaysRemaining(latestInvestment.maturityDate);
              const hasAnyReinvestment = sortedInvestments.some(inv => getIsReinvested(inv));
              
              // Calculate totals for this investment across all years
              const totalInvestment = latestInvestment.amount || 0;
              const totalReturns = sortedInvestments.reduce((sum, inv) => sum + (inv.consolidatedProfit || 0), 0);
              const totalValue = totalInvestment + totalReturns;
              const totalROI = totalInvestment > 0 ? ((totalReturns / totalInvestment) * 100).toFixed(2) : 0;
              
              // Get years list
              const yearsList = sortedInvestments.map(inv => inv.yearSummaryId.year).join(", ");
              
              return (
                <Card key={investId} className={`border-muted-foreground/20 hover:shadow-elevated transition-smooth group ${
                  isMatured ? 'bg-gray-50 dark:bg-gray-900' : ''
                }`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <CardTitle className="text-lg font-semibold group-hover:text-primary transition-smooth">
                            {investId}
                          </CardTitle>
                          
                          {/* Status and Reinvestment Badges */}
                          <div className="flex flex-wrap gap-2">
                            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              isMatured 
                                ? 'bg-red-100 text-red-800 border border-red-200' 
                                : 'bg-green-100 text-green-800 border border-green-200'
                            }`}>
                              {isMatured ? (
                                <>
                                  <XCircle className="w-3 h-3" />
                                  <span>MATURED</span>
                                </>
                              ) : (
                                <>
                                  <CheckCircle className="w-3 h-3" />
                                  <span>ACTIVE</span>
                                </>
                              )}
                            </div>
                            
                            {/* Reinvestment Badge - Show if ANY year has reinvestment */}
                            {hasAnyReinvestment && (
                              <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                                <RotateCcw className="w-3 h-3" />
                                <span>REINVESTED</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Tags className="w-3 h-3" />
                            Years: {yearsList}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {sortedInvestments.length} Year{sortedInvestments.length > 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
              
                  <CardContent className="space-y-4">
                    {/* Investment Summary */}
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Investment</p>
                          <p className="font-bold text-lg">{formatCurrency(totalInvestment)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Total Returns</p>
                          <p className="font-bold text-lg text-green-600">{formatCurrency(totalReturns)}</p>
                          <p className="text-xs text-muted-foreground">ROI: {totalROI}%</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Current Value</p>
                          <p className="font-bold text-lg">{formatCurrency(totalValue)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Share Ratio</p>
                          <p className="font-bold text-lg">{latestInvestment.shareRatio}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Year-wise Details */}
                    <div className="space-y-3">
                      {sortedInvestments.map((investment, index) => {
                        const yearReinvested = getIsReinvested(investment);
                        return (
                          <div key={`${investId}-${investment.yearSummaryId.year}`} 
                               className={`p-3 border rounded-lg ${index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'} ${
                                 yearReinvested ? 'border-blue-200 dark:border-blue-800' : ''
                               }`}>
                            <div className="flex justify-between items-center mb-2">
                              <div className="flex items-center gap-2">
                                <h5 className="font-medium text-sm">FY: {investment.yearSummaryId.year}</h5>
                                {yearReinvested && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    <RotateCcw className="w-2.5 h-2.5" />
                                    Reinvested
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-muted-foreground">
                                {formatDate(investment.updatedAt || investment.createdAt)}
                              </span>
                            </div>
                            
                            <div className="space-y-1 text-sm">
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <span className="text-muted-foreground">Current Returns:</span>
                                  <span className="font-medium ml-1">{formatCurrency(investment.currentYearReturns || 0)}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Previous Due:</span>
                                  <span className="font-medium ml-1">{formatCurrency(investment.previousYearDueProfit || 0)}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">Consolidated:</span>
                                  <span className="font-medium ml-1">{formatCurrency(investment.consolidatedProfit || 0)}</span>
                                </div>
                                <div>
                                  <span className="text-muted-foreground">ROI:</span>
                                  <span className="font-medium ml-1">{investment.returnsOnInvestment || 0}%</span>
                                </div>
                              </div>
                              
                              {/* Reinvestment details for this year - EXACTLY LIKE YOUR MOCKUP */}
                              {yearReinvested && (
                                <div className="mt-2 pt-2 border-t border-blue-100">
                                  <div className="flex items-center gap-2 mb-1">
                                    <RotateCcw className="w-3 h-3 text-blue-600" />
                                    <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">Reinvestment for this year</p>
                                  </div>
                                  {investment.reinvestedAmount > 0 && (
                                    <p className="text-xs text-blue-600 dark:text-blue-400">
                                      Amount: {formatCurrency(investment.reinvestedAmount)}
                                    </p>
                                  )}
                                  {investment.reinvestedDescription && (
                                    <p className="text-xs text-blue-600 dark:text-blue-400 truncate">
                                      {investment.reinvestedDescription}
                                    </p>
                                  )}
                                </div>
                              )}
                              
                              {/* Payment Status for this year */}
                              {investment.paymentStatus && (
                                <div className="mt-2 pt-2 border-t">
                                  <p className="text-xs text-muted-foreground">Payment Status:</p>
                                  <p className={`text-sm font-medium ${
                                    yearReinvested ? 'text-blue-600' : ''
                                  }`}>
                                    {investment.paymentStatus}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Investment Details (common for all years) */}
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Date of Investment:</span>
                        <span className="font-medium text-foreground"> {formatDate(latestInvestment?.date)}</span>
                      </div>
                    
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Investment Amount:</span>
                        <span className="font-medium text-foreground"> {formatCurrency(latestInvestment?.amount)} </span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Date of Agreement:</span>
                        <span className="font-medium text-foreground"> {formatDate(latestInvestment?.agreementDate)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Lockin Years:</span>
                        <span className="font-medium text-foreground"> {latestInvestment?.lockinYears}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Tags className="w-4 h-4" />
                        <span>Maturity Date:</span>
                        <span className="font-medium text-foreground"> {formatDate(latestInvestment?.maturityDate)}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4" />
                        <span>Share Ratio:</span>
                        <span className="font-medium text-foreground"> {latestInvestment.shareRatio} % </span>
                      </div>
                      
                      {/* Status indicator */}
                      {!isMatured && (
                        <div className="flex items-center gap-2 text-green-600">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{daysRemaining} days remaining until maturity</span>
                        </div>
                      )}
                      
                      {/* Action Required field - show from latest year */}
                      <div className="flex items-start gap-2 text-muted-foreground">
                        <ReceiptIndianRupee className="w-4 h-4 mt-1" />
                        <div className="flex-1">
                          <span>Action Required:</span>
                          <div className="mt-1 text-sm font-medium text-foreground">
                            {latestInvestment.action || "No action specified"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </>
        )}
      </div>
      
      {/* Per Investment Chart */}
      <div className="space-y-10 mt-8">
        {Object.keys(investmentGroups).map((investId) => {
          const chartData = investmentGroups[investId].map((x) => ({
            year: x.yearSummaryId.year,
            investment: x.amount || 0,
            consolidatedProfit: x.consolidatedProfit || 0,
            reinvestedAmount: x.reinvestedAmount || 0,
          })).sort((a, b) => {
            const yearA = parseInt(a.year.split("-")[0]);
            const yearB = parseInt(b.year.split("-")[0]);
            return yearA - yearB;
          });

          // Get latest investment to check status
          const latestInvestment = investmentGroups[investId][investmentGroups[investId].length - 1];
          const isMatured = checkIfMatured(latestInvestment.maturityDate);
          const hasAnyReinvestment = investmentGroups[investId].some(inv => getIsReinvested(inv));

          return (
            <Card key={investId} className="p-6">
              <div className="mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold">Performance - {investId}</h3>
                  {hasAnyReinvestment && (
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
                      <RotateCcw className="w-3 h-3" />
                      <span>REINVESTED</span>
                    </div>
                  )}
                </div>
                <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                  isMatured 
                    ? 'bg-red-100 text-red-800 border border-red-200' 
                    : 'bg-green-100 text-green-800 border border-green-200'
                }`}>
                  {isMatured ? (
                    <>
                      <XCircle className="w-4 h-4" />
                      <span>MATURED</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>ACTIVE</span>
                    </>
                  )}
                </div>
              </div>
              <BarChartOverview
                title=""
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
                extraTooltipFields={[
                  { key: "reinvestedAmount", name: "Reinvested", formatter: formatCurrency }
                ]}
              />
              {hasAnyReinvestment && (
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
                  <div className="flex items-center gap-2">
                    <RotateCcw className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-300">Reinvestment Status</p>
                      <p className="text-xs text-blue-600 dark:text-blue-400">
                        {latestInvestment.reinvestedAmount > 0 
                          ? `Reinvested amount: ${formatCurrency(latestInvestment.reinvestedAmount)}` 
                          : `Principal amount continues to earn returns`}
                      </p>
                      {latestInvestment.reinvestedDescription && (
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                          {latestInvestment.reinvestedDescription}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default InvestorDetail;