// import { useEffect, useState } from "react";

// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Input } from "@/components/ui/input";
// import { 
//   Plus, 
//   Search, 
//   Filter, 
//   Calendar, 
//   MapPin, 
//   Users, 
//   DollarSign,
//   Edit,
//   Trash2,
//   Eye,
//   User,
//   ReceiptIndianRupee,
//   Tags
// } from "lucide-react";
// import { Progress } from "@/components/ui/progress";
// import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
// import { useNavigate } from "react-router-dom";
// import DataTable from "@/components/Table/DataTable";
// import AddFySummary from "@/components/models/AddFySummary";
// import { useData } from "@/context/DataContext";
// import { useAuth } from "@/context/AuthContext";
// import API from "@/axios";
// import {
//   AlertDialog,
//   AlertDialogContent,
//   AlertDialogHeader,
//   AlertDialogFooter,
//   AlertDialogTitle,
//   AlertDialogDescription,
//   AlertDialogCancel,
//   AlertDialogAction,
// } from "@/components/ui/alert-dialog";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogDescription,
// } from "@/components/ui/dialog"
// import FilterComp from "../../components/filter/FilterComp";
// import FilterStatus from "../../components/filter/FilterStatus";


// function FySummary() {
//   const {user} = useAuth();
//       const fySummaryColumns =[
//    user.role==="Admin"&&
//    {
//       id: "actions",
//       header: "Actions",
//       cell: ({ row }) => (
//         <div className="flex gap-2">
//           <Button
//             size="icon"
//             variant="default"
//             onClick={(e) => {
//               e.stopPropagation(); // prevent row click navigation
//               handleEdit(row.original); // pass whole row data
             
//             }}
//           >
//             <Edit className="w-4 h-4" />
//           </Button>
//           <Button
//             size="icon"
//             variant="destructive"
//             onClick={(e) => {
//               e.stopPropagation();
//               handleDeleteClick(row.original._id);
//             }}
//           >
//             <Trash2 className="w-4 h-4" />
//           </Button>
//         </div>
//       ),
//     },
//    {
//     accessorKey: 'customId',
//     header: 'Summary ID',
   
//   },
//   {
//     accessorKey: 'year',
//     header: 'Financial Year',
    
//   },
//   {
//     accessorKey: 'totalInvestment',
//     header: 'Total Investment',
//     cell: info => {
//       const amount = info.getValue();
//       return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
//     },
    
//   },
//   {
//     accessorKey: 'totalIncome',
//     header: 'Total Income',
//     cell: info => {
//       const amount = info.getValue();
//       return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
//     },
//   },
//   {
//     accessorKey: 'totalExpense',
//     header: 'Total Expense',
//     cell: info => {
//       const amount = info.getValue();
//       return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
//     },
//   },
//   {
//     accessorKey: 'netProfitBeforeTax',
//     header: 'Net Profit Before Tax',
//     cell: info => {
//       const amount = info.getValue();
//       return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
//     },
//   },
//   {
//     accessorKey: 'incomeTaxPaid',
//     header: 'Income Tax Paid',
//     cell: info => {
//       const amount = info.getValue();
//       return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
//     },
//   },
//   {
//     accessorKey: 'netProfitAfterTax',
//     header: 'Net Profit After Tax',
//     cell: info => {
//       const amount = info.getValue();
//       return formatCurrency(amount) || 'N/A'; // ✅ Display task name instead of object
//     },
//   },
//   {
//     accessorKey: 'turnoverRatio',
//     header: 'TurnOver Ratio',
//     cell: info => {
//       const ratio=info.getValue();
//       return `${ratio} %`
//     }
//   },
//   {
//     accessorKey: 'profitPercentage',
//     header: 'Profit Percentage',
//     cell: info => {
//       const ratio=info.getValue();
//       return `${ratio} %`
//     }
//   },
    
//   {
//     accessorKey: 'description',
//     header: 'Description',
//     size:200,
   
//     cell: info => info.getValue()?.toString().slice(0, 50) || '-', // truncate if long
//   },
// ].filter(Boolean);

// const [fySummary, setFySummary] = useState([]); // displays data
//   const [allFySummary, setAllFySummary] = useState([]); // ✅ store original data
//   const {summaryContext,setSummaryContext}= useData(); // get All summary data from datacontext (Initial fetch during login)S
//   const [view,setView] = useState('card');
//   const [globalFilter, setGlobalFilter] = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [editingFySummary, setEditingFySummary] = useState(null);
//   const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
//   const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });
//   const [activeFilters, setActiveFilters] = useState({}); //for to show the which filter is applied
//   const [filterValues,setFilterValues] = useState({});//for two way filter change
  
//   const navigate = useNavigate();
//   const handleToggle = (newView) => {
//       setView(newView);
//     };

//     useEffect(()=>{
//             setFySummary(summaryContext);
//             setAllFySummary(summaryContext);
//     },[summaryContext])


//     const handleAddFySummary = async (summaryData) => {
//     try {
//       // const investor = investorOptions.find(m=> m.value === summaryData?.investorId);
//       const newSummary = {
//         ...summaryData,
//         // investor:{_id:summaryData?.investorId,name:investor?.label||""},
//       }
//       setFySummary(prev => [...prev, newSummary]);
//       setAllFySummary(prev => [...prev, newSummary]);
//       setSummaryContext(prev=>[...prev,newSummary]);
//     } catch (error) {
//       console.error("Error adding summary:", error);
//     }
//   };
//    const handleEditFySummary = async(updated) => {
//       //  const investor = investorOptions.find(m=> m.value === updated?.investor);
//       const updatedSummary = {
//         ...updated,
//         // investor:{_id:updated?.investor,name:investor?.label||""},
//       }
//         setFySummary(prev =>
//           prev.map((summary) => summary._id === updated._id ? updatedSummary : summary)
//         );
//        setAllFySummary(prev =>
//           prev.map((summary) => summary._id === updated._id ? updatedSummary : summary)
//         );
//         setSummaryContext(prev =>
//           prev.map((summary) => summary._id === updated._id ?updatedSummary : summary)
//         );
//       setEditingFySummary(null);
//       setShowModal(false);
//   };


//   //  Open Edit Modal
//   const handleEdit = (summary) => {
//     setEditingFySummary(summary); // force new reference
//     setShowModal(true);
//     console.log(summary);
//   };
//   const handleRowClick = (row) => {
//         // navigate(`/summary/${row._id}`);
//     };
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

//   const formatCurrency = (amount) => {
//     return new Intl.NumberFormat('en-IN', {
//       style: 'currency',
//       currency: 'INR',
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0,
//     }).format(amount)
//   }
  
//   const handleDeleteClick = (id) => {
//     setConfirmDialog({ open: true, projectId: id })
//   }
//    //  Delete Summary (Backend)
//      const handleDelete =async () => {
//       const id = confirmDialog.projectId
//        setConfirmDialog({ open: false, projectId: null })
//        try{
          
            
//             await API.delete(`/summary/${id}`);
//             setFySummary(fySummary.filter(summary => summary._id !== id));
//             setAllFySummary(allFySummary.filter(summary => summary._id !== id));
//             setSummaryContext(summaryContext.filter(summary=> summary._id !== id));
//             setInfoDialog({
//                 open: true,
//                 type: "success",
//                 message: "Summary deleted successfully.",
//               });
            
            
//         }
//         catch(err){
//             console.error(err);
//              setInfoDialog({
//               open: true,
//               type: "error",
//               message: "Failed to delete summary.",
//             });
            
//           }
//      }

   


//   // Filter the summary based on filter
//   const applyFilters = (filters) => {
//      if (!filters || Object.values(filters).every((v) => v === ""||  v === null ||(Array.isArray(v) && v.length === 0))) {
//     setFySummary(allFySummary); // ✅ show all again
//     setActiveFilters({}); // Clear active filters
//     return;
//   }
//   let filtered = [...allFySummary];
//   const newActiveFilters = {};
 
// //   if (filters.status) {
// //     filtered = filtered.filter(
// //       (p) => p.status.toLowerCase() === filters.status.toLowerCase()
// //     );
// //     newActiveFilters.status = filters.status;
// //   }

// //   if (filters.startDate) {
// //      const start = new Date(filters.startDate).setHours(0, 0, 0, 0);
// //     filtered = filtered.filter(
// //       (p) => new Date(p.startDate).setHours(0, 0, 0, 0) >= start
// //     );
// //     newActiveFilters.startDate = filters.startDate;
   
// //   }

// //   if (filters.endDate) {
// //      const end = new Date(filters.endDate).setHours(23, 59, 59, 999);
// //     filtered = filtered.filter(
// //       (p) => new Date(p.startDate).setHours(0, 0, 0, 0) <= end
// //     );
// //     newActiveFilters.endDate = filters.endDate;
// //   }
// //   if (filters.location && filters.location.length > 0) {
// //     filtered = filtered.filter(
// //       (p) =>  filters.location.includes(p.location)
// //     );
// //     newActiveFilters.location = filters.location;
// //   }
// //   // ✅ Summary Manager (multi-select by name)
// //   if (filters.investor && filters.investor.length > 0) {
// //     filtered = filtered.filter((p) =>
// //       filters.investor.includes(p?.investor?.name)
// //     );
// //     newActiveFilters.investor = filters.investor;
// //   }

// //   // ✅ Client (multi-select by name)
// //   if (filters.client && filters.client.length > 0) {
// //     filtered = filtered.filter((p) =>
// //       filters.client.includes(p?.clientId?.name)
// //     );
// //     newActiveFilters.client = filters.client;
// //   }


//     setFySummary(filtered);
//     setActiveFilters(newActiveFilters);
//     setFilterValues(filters); // Also store the raw filter values
// };


// const projectsFilterConfig = {
//   labels: {
//     startDate: 'Date From',
//     endDate: 'Date To', 
//     status: 'Status'
//   },
//   fieldTypes: {
//     startDate: 'date',
//     endDate: 'date',
//     status: 'string'
//   },
// };
//  const clearFilter = (filterKey) => {
//     const newActiveFilters = { ...activeFilters };
//     const newFilterValues = { ...filterValues };
    
//     delete newActiveFilters[filterKey];
//     delete newFilterValues[filterKey];
    
//     setActiveFilters(newActiveFilters);
//     setFilterValues(newFilterValues);
    
//     applyFilters(newFilterValues);
//   };

//   // Clear all filters
//   const clearAllFilters = () => {
//     setFySummary(allFySummary);
//     setActiveFilters({});
//     setFilterValues({});
//   };
//   const unique = (arr) => [...new Set(arr.filter(Boolean))]; // Removes duplicates & empty
// const locations = unique(allFySummary.map((p) => p?.location));
//   return (
//     <>
//     <div className="sticky top-12 z-50 flex  justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full  pe-6 ps-4  py-4">

//                 <div className="flex flex-col sm:flex-row gap-4">
//                   <div className="flex items-center ">
//                     <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
//                     <Input
//                       type="text"
//                       placeholder="Search fySummary..."
//                       value={globalFilter || ""}
//                       onChange={(e) => setGlobalFilter(e.target.value)}
//                       className="pl-10 bg-accent w-full"
//                     />
//                   </div>
//                 </div>
                

                
//                 <div className="flex items-center gap-3 ">
//                   <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
//                 </div>

                
//                 <div className="flex items-center gap-2">
//                   {user.role==="Admin"&&(
//                         <Button mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)} >
//                     <Plus className="w-4 h-4 mr-2" />
//                     New Summary
//                   </Button>
//                   )}
                  
                  
//                     {/* <FilterComp  fields={[
//                     // { name: "startDate", label: "Date From", type: "startDate" },
//                     // { name: "endDate", label: "Date To", type: "endDate" },
//                     // { name: "status", label: "Status", type: "select", options: ["Planning", "In Progress", "Completed","On-Hold","Delayed","Cancelled"] },
//                     // { name: "location", label: "Location", type: "multiselect", options:locations },
//                     // { name: "investor", label: "Summary Manager", type: "multiselect",options:memberOptions.map((m) => m.label) },
//                     // { name: "client", label: "Client", type: "multiselect",options:clientOptions.map((m) => m.label) },
//                   ]}
//                   onApplyFilters={(filters) => applyFilters(filters)}
//                   initialValues={filterValues} /> */}
                    
                 
//                 </div>
              
//           </div>
          
// <div className="space-y-6 px-6 w-full ">
//      <div className="mt-16 space-y-6">
//          <AddFySummary
//         isOpen={showModal}
//         onClose={() => {
//           setShowModal(false);
//           setEditingFySummary(null);
//         }}
//         onSubmit={handleAddFySummary}
//         onEdit={handleEditFySummary}
//         editFySummary={editingFySummary}
//       />
//       {view === 'table' &&
//       <>
      
       
//           {/* Add the FilterStatus component */}
//               {/* Filter Status Indicator */}
//               <FilterStatus 
//                 activeFilters={activeFilters}
//                 onClearFilter={clearFilter}
//                 onClearAll={clearAllFilters}
//                 filterConfig={projectsFilterConfig}
//                 data-page-type="fySummary"
//               />
//             <div >
//           <DataTable data={fySummary} columns={fySummaryColumns} globalFilter={globalFilter}
//             onGlobalFilterChange={setGlobalFilter} onRowClick={handleRowClick}/>
// </div>

// </>
//       }
//         {/* Projects Grid */}
//         {view === 'card' &&
//         <>
//         <div>
//               {/* Add the FilterStatus component */}
//               {/* Filter Status Indicator */}
//               <FilterStatus 
//                 activeFilters={activeFilters}
//                 onClearFilter={clearFilter}
//                 onClearAll={clearAllFilters}
//                 filterConfig={projectsFilterConfig}
//                 data-page-type="fySummary"
//               />
//           </div>
        
//         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          
//           {fySummary.filter(summary => {
//           const search = globalFilter?.toLowerCase() || '';
//           return (
//             summary.year?.toLowerCase().includes(search) ||
//              summary.customId?.toLowerCase().includes(search)

//           );
//         }).map((summary) => (
//             <Card key={summary._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group">
//               <CardHeader className="pb-3">
//                 <div className="flex items-start justify-between">
//                   <div className="flex-1">
//                     <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
//                      Financial Year {summary?.year}
//                     </CardTitle>
//                   </div>
//                   <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
//                     {
//                       user.role==="Admin"&&(<>
//                           {/* <Button variant="ghost" size="sm" onClick={()=>navigate(`/summary/${summary._id}`)}>
//                       <Eye className="w-4 h-4" />
//                     </Button> */}
//                     <Button variant="ghost" size="sm" onClick={() => handleEdit(summary)}
//                     title="Edit summary">
//                       <Edit className="w-4 h-4" />
//                     </Button>
                    
                        
//                             <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(summary._id)} className="text-destructive hover:text-destructive">
//                               <Trash2 className="w-4 h-4" />
//                             </Button>
                       
//                       </>
                           
//                       )
//                     }
                   
                  
//                   </div>
//                 </div>
                 
//               </CardHeader>
           
//               <CardContent className="space-y-4">
//                 <p className="text-sm text-muted-foreground line-clamp-2">
//                   {summary.description}
//                 </p>

//                 {/* Summary Details */}
//                 <div className="space-y-2 text-sm">
//                      <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Summary Id:</span>
//                     <span className="font-medium text-foreground"> {summary?.customId}</span>
//                   </div>
//                    <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Year:</span>
//                     <span className="font-medium text-foreground"> {summary?.year}</span>
//                   </div>
//                 {summary.totalInvestment&&  
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Total Investment:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(summary.totalInvestment)} </span>
//                   </div>}
                 
//                {summary.totalIncome&&
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Total Income:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(summary.totalIncome)} </span>
//                   </div>}
//                   {summary.totalExpense&&
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Total Expense:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(summary.totalExpense)} </span>
//                   </div>}
//                   {summary.totalnetProfitBeforeTax&&
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Net Profit Before Tax:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(summary.netProfitBeforeTax)} </span>
//                   </div>}
//                    {summary.incomeTaxPaid&&
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Income Tax to be Paid:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(summary.incomeTaxPaid)} </span>
//                   </div>}
//                   {summary.netProfitAfterTax&&
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <ReceiptIndianRupee className="w-4 h-4" />
//                     <span>Net Profit After Tax:</span>
//                     <span className="font-medium text-foreground"> {formatCurrency(summary.netProfitAfterTax)} </span>
//                   </div>}
//                   {summary.turnoverRatio&&
//                   <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>TurnOver to Investment Ratio:</span>
//                     <span className="font-medium text-foreground"> {summary?.turnoverRatio} %</span>
//                   </div>}
//                   {summary.profitPercentage&&
//                        <div className="flex items-center gap-2 text-muted-foreground">
//                     <Tags className="w-4 h-4" />
//                     <span>Achieved Profit Percentage:</span>
//                     <span className="font-medium text-foreground"> {summary?.profitPercentage} %</span>
//                   </div>
//                   }
                 
    
//                 </div>

              
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//         </>
        
// }
//  {/* Confirm Delete AlertDialog */}
//                   <AlertDialog open={confirmDialog.open} onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}>
//                     <AlertDialogContent>
//                       <AlertDialogHeader>
//                         <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//                         <AlertDialogDescription>
//                           This action cannot be undone. Do you really want to delete this summary?
//                         </AlertDialogDescription>
//                       </AlertDialogHeader>
//                       <AlertDialogFooter>
//                         <AlertDialogCancel>Cancel</AlertDialogCancel>
//                         <AlertDialogAction onClick={handleDelete}>Yes, Delete</AlertDialogAction>
//                       </AlertDialogFooter>
//                     </AlertDialogContent>
//                   </AlertDialog>

//                   {/* Info Dialog (Success / Error) */}
//                   <Dialog open={infoDialog.open} onOpenChange={(open) => setInfoDialog({ ...infoDialog, open })}>
//                     <DialogContent>
//                       <DialogHeader>
//                         <DialogTitle>{infoDialog.type === "error" ? "Error" : "Success"}</DialogTitle>
//                         <DialogDescription>{infoDialog.message}</DialogDescription>
//                       </DialogHeader>
//                       <Button onClick={() => setInfoDialog({ ...infoDialog, open: false })}>OK</Button>
//                     </DialogContent>
//                   </Dialog>
// </div>  

//       </div>
//      </>
//   )
// }

// export default FySummary

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2, ReceiptIndianRupee, Tags } from "lucide-react";

import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";

import { useNavigate } from "react-router-dom";
import DataTable from "@/components/Table/DataTable";
import AddFySummary from "@/components/models/AddFySummary";

import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";
import API from "@/axios";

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
} from "@/components/ui/dialog";

import FilterStatus from "../../components/filter/FilterStatus";

/* ----------------------- Helpers ----------------------- */
const isFilled = (v) => {
  // show 0 as valid
  if (v === 0) return true;

  // hide null/undefined/empty string
  if (v === null || v === undefined) return false;
  if (typeof v === "string") return v.trim().length > 0;

  // numbers (except NaN)
  if (typeof v === "number") return !Number.isNaN(v);

  // arrays
  if (Array.isArray(v)) return v.length > 0;

  // objects
  if (typeof v === "object") return Object.keys(v).length > 0;

  return Boolean(v);
};

const formatCurrency = (amount) => {
  // NOTE: we won't render currency rows unless amount isFilled(),
  // so this formatter can assume amount exists.
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Number(amount));
};

function FySummary() {
  const { user } = useAuth();
  const { summaryContext, setSummaryContext } = useData();

  const [fySummary, setFySummary] = useState([]);
  const [allFySummary, setAllFySummary] = useState([]);
  const [view, setView] = useState("card");
  const [globalFilter, setGlobalFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingFySummary, setEditingFySummary] = useState(null);

  const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, projectId: null });

  const [activeFilters, setActiveFilters] = useState({});
  const [filterValues, setFilterValues] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    setFySummary(summaryContext || []);
    setAllFySummary(summaryContext || []);
  }, [summaryContext]);

  const handleToggle = (newView) => setView(newView);

  const openDetailPage = (id) => {
    if (!id) return;
    navigate(`/summaries/${id}`);
  };

  const fySummaryColumns = useMemo(() => {
    return [
      user.role === "Admin" && {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex gap-2">
            <Button
              size="icon"
              variant="default"
              onClick={(e) => {
                e.stopPropagation();
                handleEdit(row.original);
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

      { accessorKey: "customId", header: "Summary ID" },
      { accessorKey: "year", header: "Financial Year" },

      // Table view: keep as-is (it’s normal for tables to show blanks/N/A).
      // Card view is where we strictly hide unfilled fields.
      {
        accessorKey: "totalInvestment",
        header: "Total Investment",
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? formatCurrency(v) : "";
        },
      },
      {
        accessorKey: "totalIncome",
        header: "Total Income",
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? formatCurrency(v) : "";
        },
      },
      {
        accessorKey: "totalExpense",
        header: "Total Expense",
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? formatCurrency(v) : "";
        },
      },
      {
        accessorKey: "netProfitBeforeTax",
        header: "Net Profit Before Tax",
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? formatCurrency(v) : "";
        },
      },
      {
        accessorKey: "incomeTaxPaid",
        header: "Income Tax Paid",
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? formatCurrency(v) : "";
        },
      },
      {
        accessorKey: "netProfitAfterTax",
        header: "Net Profit After Tax",
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? formatCurrency(v) : "";
        },
      },
      {
        accessorKey: "turnoverRatio",
        header: "TurnOver Ratio",
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? `${v} %` : "";
        },
      },
      {
        accessorKey: "profitPercentage",
        header: "Profit Percentage",
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? `${v} %` : "";
        },
      },
      {
        accessorKey: "description",
        header: "Description",
        size: 200,
        cell: (info) => {
          const v = info.getValue();
          return isFilled(v) ? v.toString().slice(0, 50) : "";
        },
      },
    ].filter(Boolean);
  }, [user.role]);

  const handleAddFySummary = async (summaryData) => {
    try {
      const newSummary = { ...summaryData };
      setFySummary((prev) => [...prev, newSummary]);
      setAllFySummary((prev) => [...prev, newSummary]);
      setSummaryContext((prev) => [...prev, newSummary]);
    } catch (error) {
      console.error("Error adding summary:", error);
    }
  };

  const handleEditFySummary = async (updated) => {
    const updatedSummary = { ...updated };

    setFySummary((prev) => prev.map((s) => (s._id === updated._id ? updatedSummary : s)));
    setAllFySummary((prev) => prev.map((s) => (s._id === updated._id ? updatedSummary : s)));
    setSummaryContext((prev) => prev.map((s) => (s._id === updated._id ? updatedSummary : s)));

    setEditingFySummary(null);
    setShowModal(false);
  };

  const handleEdit = (summary) => {
    setEditingFySummary(summary);
    setShowModal(true);
  };

  const handleDeleteClick = (id) => {
    setConfirmDialog({ open: true, projectId: id });
  };

  const handleDelete = async () => {
    const id = confirmDialog.projectId;
    setConfirmDialog({ open: false, projectId: null });

    try {
      await API.delete(`/summary/${id}`);

      setFySummary((prev) => prev.filter((s) => s._id !== id));
      setAllFySummary((prev) => prev.filter((s) => s._id !== id));
      setSummaryContext((prev) => prev.filter((s) => s._id !== id));

      setInfoDialog({ open: true, type: "success", message: "Summary deleted successfully." });
    } catch (err) {
      console.error(err);
      setInfoDialog({ open: true, type: "error", message: "Failed to delete summary." });
    }
  };

  // filters (kept your structure)
  const applyFilters = (filters) => {
    if (
      !filters ||
      Object.values(filters).every((v) => v === "" || v === null || (Array.isArray(v) && v.length === 0))
    ) {
      setFySummary(allFySummary);
      setActiveFilters({});
      return;
    }

    let filtered = [...allFySummary];
    const newActiveFilters = {};

    setFySummary(filtered);
    setActiveFilters(newActiveFilters);
    setFilterValues(filters);
  };

  const projectsFilterConfig = {
    labels: { startDate: "Date From", endDate: "Date To", status: "Status" },
    fieldTypes: { startDate: "date", endDate: "date", status: "string" },
  };

  const clearFilter = (filterKey) => {
    const newActiveFilters = { ...activeFilters };
    const newFilterValues = { ...filterValues };

    delete newActiveFilters[filterKey];
    delete newFilterValues[filterKey];

    setActiveFilters(newActiveFilters);
    setFilterValues(newFilterValues);
    applyFilters(newFilterValues);
  };

  const clearAllFilters = () => {
    setFySummary(allFySummary);
    setActiveFilters({});
    setFilterValues({});
  };

  const handleRowClick = (row) => {
    const id = row?._id || row?.original?._id;
    openDetailPage(id);
  };

  const filteredForCard = useMemo(() => {
    const search = globalFilter?.toLowerCase().trim() || "";
    if (!search) return fySummary;

    return fySummary.filter(
      (s) =>
        s.year?.toLowerCase().includes(search) ||
        s.customId?.toLowerCase().includes(search)
    );
  }, [fySummary, globalFilter]);

  // Helper to build only-filled rows for card UI
  const buildCardRows = (summary) => {
    const rows = [];

    // Always show these (core identifiers)
    rows.push({
      key: "customId",
      icon: Tags,
      label: "Summary Id:",
      value: summary?.customId,
    });

    rows.push({
      key: "year",
      icon: Tags,
      label: "Year:",
      value: summary?.year,
    });

    // Optional fields (ONLY if filled)
    if (isFilled(summary?.totalInvestment)) {
      rows.push({
        key: "totalInvestment",
        icon: ReceiptIndianRupee,
        label: "Total Investment:",
        value: formatCurrency(summary.totalInvestment),
      });
    }

    if (isFilled(summary?.totalIncome)) {
      rows.push({
        key: "totalIncome",
        icon: ReceiptIndianRupee,
        label: "Total Income:",
        value: formatCurrency(summary.totalIncome),
      });
    }

    if (isFilled(summary?.totalExpense)) {
      rows.push({
        key: "totalExpense",
        icon: ReceiptIndianRupee,
        label: "Total Expense:",
        value: formatCurrency(summary.totalExpense),
      });
    }

    if (isFilled(summary?.netProfitBeforeTax)) {
      rows.push({
        key: "netProfitBeforeTax",
        icon: ReceiptIndianRupee,
        label: "Net Profit Before Tax:",
        value: formatCurrency(summary.netProfitBeforeTax),
      });
    }

    if (isFilled(summary?.incomeTaxPaid)) {
      rows.push({
        key: "incomeTaxPaid",
        icon: ReceiptIndianRupee,
        label: "Income Tax to be Paid:",
        value: formatCurrency(summary.incomeTaxPaid),
      });
    }

    if (isFilled(summary?.netProfitAfterTax)) {
      rows.push({
        key: "netProfitAfterTax",
        icon: ReceiptIndianRupee,
        label: "Net Profit After Tax:",
        value: formatCurrency(summary.netProfitAfterTax),
      });
    }

    if (isFilled(summary?.turnoverRatio)) {
      rows.push({
        key: "turnoverRatio",
        icon: Tags,
        label: "TurnOver to Investment Ratio:",
        value: `${summary.turnoverRatio} %`,
      });
    }

    if (isFilled(summary?.profitPercentage)) {
      rows.push({
        key: "profitPercentage",
        icon: Tags,
        label: "Achieved Profit Percentage:",
        value: `${summary.profitPercentage} %`,
      });
    }

    return rows;
  };

  return (
    <>
      <div className="sticky top-12 z-50 flex justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full pe-6 ps-4 py-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black w-4 h-4" />
            <Input
              type="text"
              placeholder="Search fySummary..."
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="pl-10 bg-accent w-full"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ViewToggleSwitch currentView={view} onToggle={handleToggle} />
        </div>

        <div className="flex items-center gap-2">
          {user.role === "Admin" && (
            <Button
              mobileFloating
              className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none"
              onClick={() => setShowModal(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              New Summary
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-6 px-6 w-full">
        <div className="mt-16 space-y-6">
          <AddFySummary
            isOpen={showModal}
            onClose={() => {
              setShowModal(false);
              setEditingFySummary(null);
            }}
            onSubmit={handleAddFySummary}
            onEdit={handleEditFySummary}
            editFySummary={editingFySummary}
          />

          {/* TABLE VIEW */}
          {view === "table" && (
            <>
              <FilterStatus
                activeFilters={activeFilters}
                onClearFilter={clearFilter}
                onClearAll={clearAllFilters}
                filterConfig={projectsFilterConfig}
                data-page-type="fySummary"
              />
              <DataTable
                data={fySummary}
                columns={fySummaryColumns}
                globalFilter={globalFilter}
                onGlobalFilterChange={setGlobalFilter}
                onRowClick={handleRowClick}
              />
            </>
          )}

          {/* CARD VIEW */}
          {view === "card" && (
            <>
              <FilterStatus
                activeFilters={activeFilters}
                onClearFilter={clearFilter}
                onClearAll={clearAllFilters}
                filterConfig={projectsFilterConfig}
                data-page-type="fySummary"
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredForCard.map((summary) => {
                  const rows = buildCardRows(summary);
                  const showDescription = isFilled(summary?.description);

                  return (
                    <Card
                      key={summary._id}
                      onClick={() => openDetailPage(summary._id)}
                      className="cursor-pointer border-muted-foreground/20 hover:shadow-elevated transition-smooth group"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
                              Financial Year {summary?.year}
                            </CardTitle>
                          </div>

                          {user.role === "Admin" && (
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEdit(summary);
                                }}
                                title="Edit summary"
                              >
                                <Edit className="w-4 h-4" />
                              </Button>

                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteClick(summary._id);
                                }}
                                className="text-destructive hover:text-destructive"
                                title="Delete summary"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          )}
                        </div>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        {/* ✅ Only show description if filled */}
                        {showDescription && (
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {summary.description}
                          </p>
                        )}

                        <div className="space-y-2 text-sm">
                          {rows.map((r) => {
                            const Icon = r.icon;
                            return (
                              <div key={r.key} className="flex items-center gap-2 text-muted-foreground">
                                <Icon className="w-4 h-4" />
                                <span>{r.label}</span>
                                <span className="font-medium text-foreground">{r.value}</span>
                              </div>
                            );
                          })}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </>
          )}

          {/* Confirm Delete */}
          <AlertDialog
            open={confirmDialog.open}
            onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}
          >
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

          {/* Info Dialog */}
          <Dialog
            open={infoDialog.open}
            onOpenChange={(open) => setInfoDialog({ ...infoDialog, open })}
          >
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
  );
}

export default FySummary;