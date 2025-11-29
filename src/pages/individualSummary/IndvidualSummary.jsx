
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { 
  Plus, 
  Search, 
  Edit,
  Trash2,
  Eye,
  ReceiptIndianRupee,
  Tags
} from "lucide-react";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import { useNavigate } from "react-router-dom";
import DataTable from "@/components/Table/DataTable";
import AddIndSummary from "@/components/models/AddIndSummary";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import API from "@/axios";
import ReportDownloader from "@/components/Report/ReportDownloader";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import FilterComp from "../../components/filter/FilterComp";
import FilterStatus from "../../components/filter/FilterStatus";
import BarChartOverview from "../../components/dashboard/BarCharOverview";


function IndvidualSummary() {

      const fySummaryColumns =[
   {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            size="icon"
            variant="default"
            onClick={(e) => {
              e.stopPropagation(); // prevent row click navigation
              handleEdit(row.original); // pass whole row data
             
            }}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="destructive"
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClick(row.original._id);
            }}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      ),
    },
   {
    accessorKey: 'investId',
    header: 'Investment ID',
     
   
  },
  {
    accessorKey: 'yearSummaryId',
    header: 'Summary title',
    cell: info => {
      const summary = info.getValue();
      return summary?.year || 'N/A'; // ✅ Display investor name instead of object
    },
    
  },
    {
    accessorKey: 'investorId',
    header: 'Investor',
   
     cell: info => {
      const investor = info.getValue();
      return investor?.name || 'N/A'; // ✅ Display investor name instead of object
    },
  }, 
   
{
  accessorKey: 'date',
  header: 'Investment Date',
   
  cell: info => {
      const val = info.getValue();
      if (!val) return "N/A";
      const d = new Date(val);
      // Optionally check for invalid date if your backend can store "invalid" strings
      if (isNaN(d.getTime())) return "N/A";
      return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
  }
},
{
  accessorKey: 'agreementDate',
  header: 'Agreement Date',
  
  cell: info => {
      const val = info.getValue();
      if (!val) return "N/A";
      const d = new Date(val);
      // Optionally check for invalid date if your backend can store "invalid" strings
      if (isNaN(d.getTime())) return "N/A";
      return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
  }
},
{
    accessorKey: 'amount',
    header: 'Investment Amount',
     
    cell: info => {
      const amount = info.getValue();
      return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
    },
  },
   {
    accessorKey: 'lockinYears',
    header: 'Lockin Years',
  
    
  },
  {
  accessorKey: 'maturityDate',
  header: 'Maturity Date',
   
  cell: info => {
      const val = info.getValue();
      if (!val) return "N/A";
      const d = new Date(val);
      // Optionally check for invalid date if your backend can store "invalid" strings
      if (isNaN(d.getTime())) return "N/A";
      return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
  }
},
 {
    accessorKey: 'shareRatio',
    header: 'Share Ratio',
     
    cell: info => {
      const ratio=info.getValue();
      return `${ratio} %`
    }
  },
  {
    accessorKey: 'currentYearReturns',
    header: 'Current Year Returns',
    cell: info => {
      const amount = info.getValue();
      return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
    },
  },
  {
    accessorKey: 'previousYearDueProfit',
    header: 'Previous Year Due Profit',
    cell: info => {
      const amount = info.getValue();
      return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
    },
  },
  {
    accessorKey: 'consolidatedProfit',
    header: 'Consolidated Profit',
    cell: info => {
      const amount = info.getValue();
      return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
    },
  },
  {
    accessorKey: 'returnsOnInvestment',
    header: 'Returns On Investment',
    cell: info => {
      const ratio=info.getValue();
      return `${ratio} %`
    }
  },
 
  {
    accessorKey: 'description',
    header: 'Description',
  
   
    cell: info => info.getValue()?.toString().slice(0, 50) || '-', // truncate if long
  },
]

const [fySummary, setFySummary] = useState([]); // displays data
  const [allFySummary, setAllFySummary] = useState([]); // ✅ store original data
  const {individualSummaryContext,setIndividualSummaryContext,investorContext,summaryContext}= useData(); // get All summary data from datacontext (Initial fetch during login)
  const [investorOptions,setInvestorOptions] = useState([]);
  const [fyOptions,setFyOptions] = useState([]);
  const [investorStats,setInvestorStats] = useState(null);
  const [investorInvestments,setInvestorInvestments] = useState([]);
  const [view,setView] = useState('card');
  const [globalFilter, setGlobalFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editFySummary, setEditFySummary] = useState(null);
  const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });
  const [activeFilters, setActiveFilters] = useState({}); //for to show the which filter is applied
  const [filterValues,setFilterValues] = useState({});//for two way filter change
  const {user} = useAuth();
  const navigate = useNavigate();
  const handleToggle = (newView) => {
      setView(newView);
    };

    // useEffect(()=>{
    //         setFySummary(individualSummaryContext);
    //         setAllFySummary(individualSummaryContext);
    //         fetchOptions();
    //         setInvestorInvestments(individualSummaryContext);
    // },[individualSummaryContext,investorContext,summaryContext])
const getCurrentFinancialYear = () => {
  const today = new Date();
  const year = today.getFullYear();
  //const month = today.getMonth() + 1;
  return `${year - 1}-${year}`;
  // Financial year starts in April
  // if (month >= 4) {
  //   return `${year}-${year + 1}`;
  // } else {
  //   return `${year - 1}-${year}`;
  // }
};

    useEffect(() => {

  const currentFY = getCurrentFinancialYear();  // "2024-2025"

  // find FY id from summaryContext
  const currentFyObject = summaryContext.find(
    (s) => s.year === currentFY
  );

  if (currentFyObject) {
    // filter individual summary only for this financial year
    const filtered = individualSummaryContext.filter(
      (item) => item?.yearSummaryId?._id === currentFyObject._id
    );

    setFySummary(filtered);
    setAllFySummary(individualSummaryContext); // keep original for filters
    setInvestorInvestments(filtered);
    setFilterValues({ fySummary: currentFY }); // store applied filter
    setActiveFilters({ fySummary: currentFY });
  } else {
    // fallback → show all if no match
    setFySummary(individualSummaryContext);
    setAllFySummary(individualSummaryContext);
    setInvestorInvestments(individualSummaryContext);
  }

  fetchOptions();

}, [individualSummaryContext, investorContext, summaryContext]);

    const fetchOptions =()=>{

      setInvestorOptions(investorContext.map(investor=>({
        value:investor?._id,
        label:investor?.name,
      })
      ))
      setFyOptions(summaryContext.map(summary=>({
          value:summary?._id,
          label:summary?.year,
      })))
    }
    
    const handleAddFySummary = async (summaryData) => {
    try {
      const investor = investorOptions.find(m=> m.value === summaryData?.investorId);
      const newSummary = {
        ...summaryData,
        investorId:{_id:summaryData?.investorId,name:investor?.label||""},
      }
      setFySummary(prev => [...prev, newSummary]);
      setAllFySummary(prev => [...prev, newSummary]);
      setIndividualSummaryContext(prev=>[...prev,newSummary]);
    } catch (error) {
      console.error("Error adding summary:", error);
    }
  };
   const handleEditFySummary = async(updated) => {
       const investor = investorOptions.find(m=> m.value === updated?.investor);
      const updatedSummary = {
        ...updated,
        investor:{_id:updated?.investor,name:investor?.label||""},
      }
        setFySummary(prev =>
          prev.map((summary) => summary._id === updated._id ? updatedSummary : summary)
        );
       setAllFySummary(prev =>
          prev.map((summary) => summary._id === updated._id ? updatedSummary : summary)
        );
        setIndividualSummaryContext(prev =>
          prev.map((summary) => summary._id === updated._id ?updatedSummary : summary)
        );
      setEditFySummary(null);
      setShowModal(false);
  };


  //  Open Edit Modal
  const handleEdit = (summary) => {
    setEditFySummary(summary); // force new reference
    setShowModal(true);
  };
  const handleRowClick = (row) => {
        // navigate(`/summary/${row._id}`);
    };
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

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }
  
  const handleDeleteClick = (id) => {
    setConfirmDialog({ open: true, projectId: id })
  }
   //  Delete Summary (Backend)
     const handleDelete =async () => {
      const id = confirmDialog.projectId
       setConfirmDialog({ open: false, projectId: null })
       try{
          
            
            await API.delete(`/summary/${id}`);
            setFySummary(fySummary.filter(summary => summary._id !== id));
            setAllFySummary(allFySummary.filter(summary => summary._id !== id));
            setSummaryContext(projectContext.filter(summary=> summary._id !== id));
            setInfoDialog({
                open: true,
                type: "success",
                message: "Summary deleted successfully.",
              });
            
            
        }
        catch(err){
            console.error(err);
             setInfoDialog({
              open: true,
              type: "error",
              message: "Failed to delete summary.",
            });
            
          }
     }



  // Filter the summary based on filter
  const applyFilters = (filters) => {
     if (!filters || Object.values(filters).every((v) => v === ""||  v === null ||(Array.isArray(v) && v.length === 0))) {
    setFySummary(allFySummary); // ✅ show all again
    setActiveFilters({}); // Clear active filters
    setInvestorStats(null);
    return;
  }
  let filtered = [...allFySummary];
  const newActiveFilters = {};
        // FINANCIAL YEAR FILTER
      if (filters.fySummary) {
        filtered = filtered.filter(
          (p) => p?.yearSummaryId?.year === filters.fySummary
        );
        newActiveFilters.fySummary = filters.fySummary;
      }

 
//   // ✅ Investor (multi-select by name)
  if (filters.investor && filters.investor.length > 0) {
    filtered = filtered.filter((p) =>
      filters.investor.includes(p?.investorId?.name)
    );
     const totalInvestment = filtered.reduce(
        (sum, item) => sum + (item.amount || 0),
        0
      );

      const totalReturns = filtered.reduce(
        (sum, item) => sum + (item.consolidatedProfit || 0),
        0
      );
      const total = totalInvestment + totalReturns;
    setInvestorStats({
      investors: filters.investor,
      totalInvestment,
      totalReturns,
      total
    });
    setInvestorInvestments(filtered)
    newActiveFilters.investor = filters.investor;
  }


    setFySummary(filtered);
    setActiveFilters(newActiveFilters);
    setFilterValues(filters); // Also store the raw filter values
};


const summaryFilterConfig = {
  labels: {
    startDate: 'Date From',
    endDate: 'Date To', 
    status: 'Status'
  },
  fieldTypes: {
    startDate: 'date',
    endDate: 'date',
    status: 'string'
  },
};
 const clearFilter = (filterKey) => {
    const newActiveFilters = { ...activeFilters };
    const newFilterValues = { ...filterValues };
    
    delete newActiveFilters[filterKey];
    delete newFilterValues[filterKey];
    if (filterKey === 'investor') {
    setInvestorStats(null);
  }
    setActiveFilters(newActiveFilters);
    setFilterValues(newFilterValues);
    
    applyFilters(newFilterValues);
  };

  // Clear all filters
  const clearAllFilters = () => {
    setFySummary(allFySummary);
    setActiveFilters({});
    setFilterValues({});
    setInvestorStats(null);
  };

  const barChartData = investorInvestments.map((inv) => ({
  year: inv?.yearSummaryId?.year,
  investId:inv?.investId,
  consolidatedProfit: inv?.consolidatedProfit || 0,
  investment:inv?.amount ||0,
}));

  const unique = (arr) => [...new Set(arr.filter(Boolean))]; // Removes duplicates & empty
  return (
    <>
    <div className="sticky top-12 z-50 flex  justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full  pe-6 ps-4  py-4">

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center ">
                    <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search Individual Summary..."
                      value={globalFilter || ""}
                      onChange={(e) => setGlobalFilter(e.target.value)}
                      className="pl-10 bg-accent w-full"
                    />
                  </div>
                </div>
                

                
                <div className="flex items-center gap-3 ">
                  <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
                </div>

                
                <div className="flex items-center gap-2">
                  <Button mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)} >
                    <Plus className="w-4 h-4 mr-2" />
                    New Individual Summary
                  </Button>
                  <select
                          className="border rounded px-3 py-2 bg-accent"
                          value={filterValues.fySummary || ""}
                          onChange={(e) => {
                            const selectedYear = e.target.value;

                            // apply year filter directly
                            applyFilters({
                              ...filterValues,
                              fySummary: selectedYear
                            });
                          }}
                        >
                          {/* <option value="">All Years</option> */}
                          {fyOptions.map((fy) => (
                            <option key={fy.value} value={fy.label}>
                              {fy.label}
                            </option>
                          ))}
                        </select>

                  
                    <FilterComp  fields={[
                     { name: "investor", label: "Investor", type: "multiselect",options:investorOptions.map((m) => m.label) },
                    //  { name: "fySummary", label: "Financial Year", type: "select",options:fyOptions.map((f) => f.label) },
                     
                   ]}
                  onApplyFilters={(filters) => applyFilters(filters)}
                  initialValues={filterValues} />
                    
                 
                </div>
              
          </div>
          
<div className="space-y-6 px-6 w-full ">
     <div className="mt-16 space-y-6">
         <AddIndSummary
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditFySummary(null);
        }}
        onSubmit={handleAddFySummary}
        onEdit={handleEditFySummary}
        editIndSummary={editFySummary}
      />
       {/* Add the FilterStatus component */}
              {/* Filter Status Indicator */}
              {/* <FilterStatus 
                activeFilters={activeFilters}
                onClearFilter={clearFilter}
                onClearAll={clearAllFilters}
                filterConfig={summaryFilterConfig}
                data-page-type="fySummary"
              /> */}
              
    {investorStats&&investorStats.investors?.length>0&&<>
  
     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                        title="Total Investment"
                       value={formatCurrency(investorStats.totalInvestment)}
                        icon={<ReceiptIndianRupee className="w-5 h-5" />}
                       
                   />

                <StatsCard
                    title="Returns"
                    value={formatCurrency(investorStats.totalReturns)}
                    icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  />
                  <StatsCard
                    title="Total"
                    value={formatCurrency(investorStats.total)}
                    icon={<ReceiptIndianRupee className="w-5 h-5" />}
                  />
                 
         
              </div>
            
                  {/* <BarChartOverview
                title="Investment Analysis"
                data={barChartData}
                xAxisKey="investId"
                barKeys={[
                    {key: "investment",color: "#16a34a", name: "Investment",},
                    {key: "consolidatedProfit",color: "#a39316ff", name: "Returns",},
                    
                ]}
                /> */}
                </>
              
    }
    <ReportDownloader data={fySummary}
                                                 title={`Investment Report-${filterValues.fySummary}`}
                                                 columns={[
                                                     { header: "Investment Id", key: "investId" },
                                                     { header: "Financial Year", key: "yearSummaryId.year" },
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
      <BarChartOverview
                title={`Investment Analysis ${filterValues.fySummary}`}
                data={barChartData}
                xAxisKey="investId"
                barKeys={[
                    {key: "investment",color: "#16a34a", name: "Investment",},
                    {key: "consolidatedProfit",color: "#a39316ff", name: "Returns",},
                    
                ]}
                />
     
      {view === 'table' &&
      <>

         
            <div >
              
            
          <DataTable data={fySummary} columns={fySummaryColumns} globalFilter={globalFilter}
            onGlobalFilterChange={setGlobalFilter} onRowClick={handleRowClick}/>
</div>

</>
      }
        {/* Projects Grid */}
        {view === 'card' &&
        <>
       
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          
          {fySummary.filter(summary => {
          const search = globalFilter?.toLowerCase() || '';
          return (
            summary.year?.toLowerCase().includes(search) ||
             summary.customId?.toLowerCase().includes(search) ||
             summary.investorId?.name.toLowerCase().includes(search)

          );
        }).map((summary) => (
            <Card key={summary._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
                     {summary?.investorId?.name}
                    </CardTitle>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
                    {/* <Button variant="ghost" size="sm" onClick={()=>navigate(`/summary/${summary._id}`)}>
                      <Eye className="w-4 h-4" />
                    </Button> */}
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(summary)}
                    title="Edit summary">
                      <Edit className="w-4 h-4" />
                    </Button>
                    
                        
                            <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(summary._id)} className="text-destructive hover:text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                       
                  
                  </div>
                </div>
                 
              </CardHeader>
           
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {summary.description}
                </p>

                {/* Summary Details */}
                <div className="space-y-2 text-sm">
                   <div className="flex items-center gap-2 text-muted-foreground">
                      <Tags className="w-4 h-4" />
                      <span>Financial Year:</span>
                      <span className="font-medium text-foreground"> {summary?.yearSummaryId?.year}</span>
                    </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Tags className="w-4 h-4" />
                    <span>Investment Id:</span>
                    <span className="font-medium text-foreground"> {summary?.investId}</span>
                  </div>
                   <div className="flex items-center gap-2 text-muted-foreground">
                    <Tags className="w-4 h-4" />
                    <span>Date of Investment:</span>
                    <span className="font-medium text-foreground"> {formatDate(summary?.date)}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ReceiptIndianRupee className="w-4 h-4" />
                    <span>Investment Amount:</span>
                    <span className="font-medium text-foreground"> {formatCurrency(summary?.amount)} </span>
                  </div>
                   <div className="flex items-center gap-2 text-muted-foreground">
                    <Tags className="w-4 h-4" />
                    <span>Date of Agreement:</span>
                    <span className="font-medium text-foreground"> {formatDate(summary?.agreementDate)}</span>
                  </div>
                   <div className="flex items-center gap-2 text-muted-foreground">
                    <Tags className="w-4 h-4" />
                    <span>Lockin Years:</span>
                    <span className="font-medium text-foreground"> {summary?.lockinYears}</span>
                  </div>
                   <div className="flex items-center gap-2 text-muted-foreground">
                    <Tags className="w-4 h-4" />
                    <span>Maturity Date:</span>
                    <span className="font-medium text-foreground"> {formatDate(summary?.maturityDate)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ReceiptIndianRupee className="w-4 h-4" />
                    <span>Share Ratio:</span>
                    <span className="font-medium text-foreground"> {summary.shareRatio} % </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ReceiptIndianRupee className="w-4 h-4" />
                    <span>Current Year Returns:</span>
                    <span className="font-medium text-foreground"> {formatCurrency(summary.currentYearReturns)} </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ReceiptIndianRupee className="w-4 h-4" />
                    <span>Previous Year Due Profit:</span>
                    <span className="font-medium text-foreground"> {formatCurrency(summary.previousYearDueProfit)} </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ReceiptIndianRupee className="w-4 h-4" />
                    <span>Consolidated Investment Profit:</span>
                    <span className="font-medium text-foreground"> {formatCurrency(summary.consolidatedProfit)} </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <ReceiptIndianRupee className="w-4 h-4" />
                    <span>Returns on Investment:</span>
                    <span className="font-medium text-foreground"> {summary.returnsOnInvestment} % </span>
                  </div>
                         
    
                </div>

              
              </CardContent>
            </Card>
          ))}
        </div>
        </>
        
}
 {/* Confirm Delete AlertDialog */}
                  <AlertDialog open={confirmDialog.open} onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. Do you really want to delete this summary?
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete}>Yes, Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>

                  {/* Info Dialog (Success / Error) */}
                  <Dialog open={infoDialog.open} onOpenChange={(open) => setInfoDialog({ ...infoDialog, open })}>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{infoDialog.type === "error" ? "Error" : "Success"}</DialogTitle>
                        <DialogDescription>{infoDialog.message}</DialogDescription>
                      </DialogHeader>
                      <Button onClick={() => setInfoDialog({ ...infoDialog, open: false })}>OK</Button>
                    </DialogContent>
                  </Dialog>
       </div>  

      </div>
     </>
  )
}

export default IndvidualSummary
