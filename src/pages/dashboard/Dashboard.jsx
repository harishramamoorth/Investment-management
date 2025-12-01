import React, { useEffect, useState } from 'react'
import { StatsCard } from "@/components/dashboard/StatsCard";

import { 
  Building2, 
  CheckSquare, 
  Users, 
  Calendar,
  TrendingUp,
  AlertTriangle,
  Clock,
  FileText,
  Layers,
  ListTodo,
  BadgeIndianRupee,
  ReceiptIndianRupee
} from "lucide-react";
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

import BarChartOverview from '../../components/dashboard/BarCharOverview';
import LineChartOverview from '../../components/dashboard/LineChartOverview';

const Dashboard = () => {
    const {user} = useAuth();
    const {userContext,investorContext,summaryContext}= useData();
    const [investor,setInvestor] = useState(0);
    const [summary,setSummary] = useState([]);
    useEffect(()=>{
      setInvestor(investorContext.length);
      const sortedSummary = summaryContext.sort((a, b) => {
          const startA = parseInt(a.year.split("-")[0]);  // 2024
          const startB = parseInt(b.year.split("-")[0]);  // 2023
          return startA - startB; // Ascending order
        });
      setSummary(sortedSummary);
    },[investorContext,summaryContext]);

  
  return (
  
      <div className="space-y-6 px-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Welcome back {userContext?.name}! Here's what's happening with your investments.
            </p>
          </div>
          {/* <div className="text-sm text-muted-foreground">
            Last updated: {new Date().toLocaleDateString()}
          </div> */}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <StatsCard
            title="Total Investments"
            value="₹ 38,79,025"
            description="for this year"
            icon={<ReceiptIndianRupee className="w-5 h-5" />}
            
            // trend={{ value: 8, isPositive: true }}
          />
              <StatsCard
            title="Total Income"
            value="₹ 1,63,05,551"
            description="for this year"
            icon={<ReceiptIndianRupee className="w-5 h-5" />}
           
            // trend={{ value: 12, isPositive: false }}
          />
          
          <StatsCard
            title="Total Expense"
            value="₹ 1,53,29,039"
            description="for this year"
            icon={<ReceiptIndianRupee className="w-5 h-5" />}
            
            // trend={{ value: 2, isPositive: false }}
          />
          <StatsCard
            title="Total Profits"
            value="₹ 8,54,213"
            description="for this year"
            icon={<ReceiptIndianRupee className="w-5 h-5" />}
            
            // trend={{ value: 15, isPositive: true }}
          />
          {user.role==="Admin"&& <StatsCard
            title="Total Investors"
            value={investor}
            description=""
            icon={<Users className="w-5 h-5" />}
           
            // trend={{ value: 15, isPositive: true }}
          />}
        
         
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        </div>
          <div className="p-4 space-y-6">
      <BarChartOverview
  title="Investment Analysis"
  data={summary}
  xAxisKey="year"
  barKeys={[
    { key: "totalInvestment", color: "#3b82f6", name: "Investment" },
    { key: "totalIncome", color: "#10b981", name: "Income" },
    { key: "totalExpense", color: "#b91010ff", name: "Expense" },
    { key: "netProfitAfterTax", color: "#f5e612ff", name: "Profit" },
  ]}

/>
    
      <LineChartOverview
          title="Income & Expense Trend"
          data={summary}
          xAxisKey="year"
          lineKeys={[
            { key: "totalInvestment", color: "#3b82f6", name: "Investment" },
            { key: "totalIncome", color: "#10b981", name: "Income" },
            { key: "totalExpense", color: "#b91010ff", name: "Expense" },
            { key: "netProfitAfterTax", color: "#f5e612ff", name: "Profit" },
          ]}
 
        />

    </div>

      </div>
   
  );
};

export default Dashboard;
