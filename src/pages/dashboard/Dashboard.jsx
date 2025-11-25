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
  const sampleData = [
  { date: "2024-12-01", income: 50000, expense: 20000,amount:70000,total:100000 },
  { date: "2024-12-05", income: 90000, expense: 30000,amount:70000,total:100000 },
  { date: "2024-12-10", income: 125000, expense: 37000,amount:70000,total:100000 },
  { date: "2024-12-15", income: 160000, expense: 39000,amount:70000,total:100000 },
  { date: "2024-11-01", income: 55000, expense: 23000,amount:70000,total:100000 },
  { date: "2024-11-05", income: 95000, expense: 32000 ,amount:70000,total:100000},
];

    const {user} = useAuth();
    const {userContext,investorContext}= useData();
    const [investor,setInvestor] = useState(0);
    useEffect(()=>{
      setInvestor(investorContext.length);
    },[investorContext])
  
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
          {/* Project Progress - Takes 2 columns */}
          {/* <div className="lg:col-span-2">
             <PieChartOverview title="Projects" data={projectData} navigateTo="/projects" />
          </div> */}

          {/* Recent Activity - Takes 1 column */}
          {/* {user.role==="Admin"&&
          <div>
            <RecentActivity />
          </div>
          } */}
        </div>
          <div className="p-4 space-y-6">
      <BarChartOverview
  title="Investment Analysis"
  data={sampleData}
  xAxisKey="date"
  barKeys={[
    { key: "income", color: "#3b82f6", name: "Income" },
    { key: "expense", color: "#10b981", name: "Expense" },
    { key: "amount", color: "#b91010ff", name: "Amount" },
    { key: "total", color: "#b91097ff", name: "Total" },
  ]}
/>
      <LineChartOverview data={sampleData} />
    </div>

        {/* Quick Actions */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AddProject
                isOpen={showProjectModal}
                onClose={() => {
                 setShowProjectModal(false)             
                }}
                onSubmit={handleAddProject}
                editProject={null}
              />
              <AddTasks
                isOpen={showTaskModal}
                onClose={() => setShowTaskModal(false)}
                onSubmit={handleAddTask}
                editTask={null}
              />
              <AddPhases
              isOpen={showPhaseModal}
              onClose={() => {
                 setShowPhaseModal(false)
              }}
              onSubmit={handleAddPhase}
              
              editPhase={null}
            />
           <AddExpense
              isOpen={showExpenseModal}
              onClose={() => {
                 setShowExpenseModal(false)
              }}
              onSubmit={handleAddExpense}
              
              editExpense={null}
            />
             <AddIncome
                    isOpen={showIncomeModal}
                    onClose={() => {
                     setShowIncomeModal(false)
                    }}
                    onSubmit={handleAddIncome}
                    editExpense={null}
                  />
                  {user.role==="Admin"&&<>
          <div onClick={() => handleform("project")} className="p-4 border border-muted-foreground/20 rounded-lg hover:shadow-soft transition-smooth cursor-pointer group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-smooth">
                <Building2 className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">New Project</h3>
                <p className="text-sm text-muted-foreground">Start a new construction project</p>
              </div>
            </div>
          </div>

          <div onClick={() => handleform("phase")} className="p-4 border border-muted-foreground/20 rounded-lg hover:shadow-soft transition-smooth cursor-pointer group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center group-hover:bg-success/20 transition-smooth">
                <Layers className="w-5 h-5 text-success" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Add Phase</h3>
                <p className="text-sm text-muted-foreground">Create a new phase for Project</p>
              </div>
            </div>
          </div>
     <div onClick={() => handleform("task")} className="p-4 border border-muted-foreground/20 rounded-lg hover:shadow-soft transition-smooth cursor-pointer group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center group-hover:bg-secondary/20 transition-smooth">
                <CheckSquare className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Add Task</h3>
                <p className="text-sm text-muted-foreground">Create a new task</p>
              </div>
            </div>
          </div>
             <div onClick={() => handleform("income")} className="p-4 border border-muted-foreground/20 rounded-lg hover:shadow-soft transition-smooth cursor-pointer group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center group-hover:bg-success/10 transition-smooth">
                <BadgeIndianRupee className="w-5 h-5 text-success" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Add Income</h3>
                <p className="text-sm text-muted-foreground">Add income for phases</p>
              </div>
            </div>
          </div>
          <div onClick={() => handleform("expense")} className="p-4 border border-muted-foreground/20 rounded-lg hover:shadow-soft transition-smooth cursor-pointer group">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center group-hover:bg-warning/20 transition-smooth">
                <ListTodo className="w-5 h-5 text-warning" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Add Expense</h3>
                <p className="text-sm text-muted-foreground">Add expenses for tasks</p>
              </div>
            </div>
          </div>
           </>}
        </div>
         */}
      </div>
   
  );
};

export default Dashboard;
