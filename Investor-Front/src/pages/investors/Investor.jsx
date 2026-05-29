import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign,
  Edit,
  Trash2,
  Eye,
  Building2,
  CheckSquare,
  AlertTriangle,
  UserCheck,
  Mail,
  Phone,
  Briefcase,
  Tag
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import ViewToggleSwitch from "@/components/Toggle/ViewToggleSwitch";
import { useNavigate } from "react-router-dom";
import DataTable from "@/components/Table/DataTable";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { AvatarFallback } from "@radix-ui/react-avatar";
import AddInvestors from "@/components/models/AddInvestors";
import { useData } from "@/context/DataContext";
import { useAuth } from "@/context/AuthContext";

import API from "../../axios";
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
import FilterStatus from "../../components/filter/FilterStatus";
import FilterComp from "../../components/filter/FilterComp";

const investorsColumns =[
   {
    accessorKey: 'customId',
    header: 'Investor ID',
  },
  {
    accessorKey: 'name',
    header: 'Investor Name',
  },
  {
    accessorKey: 'description',
    header: 'Description',
  },
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'phone',
    header: 'Phone',
  },
  {
    accessorKey: 'address',
    header: 'Address',
  },
  
]
function Investor() {
    const [allInvestor,setAllInvestor] = useState([]); //All data
  const [investorData, setInvestorData]=useState([]); // Filtered Data
  const [editInvestor, setEditInvestor] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [view,setView] = useState('card');
  const [loading, setLoading] = useState(true);
  const [globalFilter, setGlobalFilter] = useState('');
  const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, investorId: null });
  const [activeFilters, setActiveFilters] = useState({}); //for to show the which filter is applied
  const [filterValues,setFilterValues] = useState({});//for two way filter change
  const [investorOptions, setInvestorOptions] = useState([]);
  const navigate = useNavigate();
  const {user} = useAuth();
  const {investorContext,setInvestorContext,individualSummaryContext} = useData();

  useEffect(() => {
          fetchData();
         
          }, [investorContext]);

const fetchData = async () => {
  const sortedInvestors = [...investorContext].sort((a, b) => a.createdAt - b.createdAt);

  setInvestorData(sortedInvestors);    // <-- corrected line
  setAllInvestor(sortedInvestors);     // <-- corrected line
  setInvestorOptions(
      (investorContext || []).map((inv) => ({
        value: inv?._id,
        label: inv?.name,
      }))
    );
  setLoading(false);
};

const handleToggle = (newView) => {
      setView(newView);
    };

    const handleRowClick = (row) => {
        navigate(`/investor/${row._id}`);
    };
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const handleEditInvestor = async(updated) => {
      try {
        setInvestorData(prev =>
          prev.map((investor) => investor._id === updated._id ? updated : investor)
        );
        setAllInvestor(prev =>
          prev.map((investor) => investor._id === updated._id ? updated : investor)
        );
        setInvestorContext(prev =>
          prev.map((investor) => investor._id === updated._id ? updated : investor)
        );
      setEditInvestor(null);
      setShowModal(false);
    } catch (error) {
      console.error("Error updating investor:", error);
    }
  };

   const handleDeleteClick = (id) => {
    setConfirmDialog({ open: true, investorId: id })
  }
   //  Delete Investor (Backend)
     const handleDelete =async () => {
      const id = confirmDialog.investorId
       setConfirmDialog({ open: false, investorId: null })
       try{ 
        const filteredInvestments = individualSummaryContext.filter((invest) => String(invest?.investorId?._id) === String(id) );
          
          if(filteredInvestments.length>0){
               setInfoDialog({
                  open: true,
                  type: "error",
                  message: "This investor invests in your company. You can't delete it.",
                });
            return;
          }
         
            await API.delete(`/investor/${id}`);
            setInvestorData(prev => prev.filter(m => m._id !== id));
            setAllInvestor(prev => prev.filter(m => m._id !== id));
            setInvestorContext(prev => prev.filter(m => m._id !== id));
            setInfoDialog({
                open: true,
                type: "success",
                message: "Investor deleted successfully.",
              });
        
            
        }
        catch(err){
            console.error(err);
             setInfoDialog({
              open: true,
              type: "error",
              message: "Failed to delete investor.",
            });
            
          }
     }


  const handleAddInvestor = async(investor) => {
     try {
          
        setInvestorData(prev => [...prev, investor]);
        setAllInvestor(prev => [...prev, investor]);
        setInvestorContext(prev => [...prev, investor]);
     
    } catch (error) {
      console.error("Error adding investor:", error);
    }
  };

  const handleEdit = (investor) => {
    setEditInvestor({ ...investor });
     setShowModal(true);
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  // Filter the investor based on filter
  const applyFilters = (filters) => {
     if (!filters || Object.values(filters).every((v) => v === ""||  v === null ||(Array.isArray(v) && v.length === 0))) {
    setInvestorData(allInvestor); // ✅ show all again
    setActiveFilters({}); // Clear active filters
    return;
  }
  let filtered = [...allInvestor];
  const newActiveFilters = {};

  // ✅ Client (multi-select by name)
  if (filters.investor && filters.investor.length > 0) {
    filtered = filtered.filter((p) =>
      filters.investor.includes(p?.name)
    );
    newActiveFilters.investor = filters.investor;
  }
    setInvestorData(filtered);
    setActiveFilters(newActiveFilters);
    setFilterValues(filters); // Also store the raw filter values
};


const investorFilterConfig = {
  labels: { 
   role: 'Role'
  },
  fieldTypes: {
    role: 'string'
  },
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

  // Clear all filters
  const clearAllFilters = () => {
    setInvestorData(allInvestor);
    setActiveFilters({});
    setFilterValues({});
  };
  const unique = (arr) => [...new Set(arr.filter(Boolean))]; // Removes duplicates & empty
const role = unique(allInvestor.map((m) => m?.role));
    return (
    <>
   
      
        {/* Header */}

        <div className="sticky top-12 z-50 flex  justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full  pe-6 ps-4  py-4">

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center ">
                    <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
                    <Input
                      type="text"
                      placeholder="Search investors..."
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
                  <Button onClick={() => setShowModal(true)} mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" >
                    <Plus className="w-4 h-4 mr-2" />
                    New Investor
                  </Button>
                  
                   <FilterComp  fields={[
                    { name: "investor", label: "Investor", type: "multiselect", options: investorOptions.map((m) => m.label) },
                  ]}
                  onApplyFilters={(filters) => applyFilters(filters)}
                  initialValues={filterValues} />
                </div>
              
          </div>
          <AddInvestors
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditInvestor(null);
        }}
        onSubmit={handleAddInvestor}
        onEdit={handleEditInvestor}
        editInvestor={editInvestor}
      />
<div className="space-y-6 px-6">
     <div className="mt-16 space-y-6">
      {view === 'table' &&
        <div>
          {/* Add the FilterStatus component */}
              {/* Filter Status Indicator */}
              <FilterStatus 
                activeFilters={activeFilters}
                onClearFilter={clearFilter}
                onClearAll={clearAllFilters}
                filterConfig={investorFilterConfig}
                data-page-type="investor"
              />

          <DataTable data={investorData} columns={investorsColumns} globalFilter={globalFilter}
            onGlobalFilterChange={setGlobalFilter} onRowClick={handleRowClick}/>
        </div>
      }
        {/* Projects Grid */}
        {view === 'card' &&
        <>
         {/* Add the FilterStatus component */}
              {/* Filter Status Indicator */}
              <FilterStatus 
                activeFilters={activeFilters}
                onClearFilter={clearFilter}
                onClearAll={clearAllFilters}
                filterConfig={investorFilterConfig}
                data-page-type="investor"
              />
        {/* Stats Cards */}
      
        {/* <div  className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {stats.map((stat,index)=>(
          <StatsCard key={index}
            title={stat.title}
            value={stat.count}
            description={stat.description}
            icon={<stat.icon className="w-5 h-5" />}
           
          />
        ))}
     
         
       </div>
           */}
        
        
      
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          
          {investorData.filter(investor => {
          const search = globalFilter?.toLowerCase() || '';
          return (
            investor?.name?.toLowerCase().includes(search) ||
             investor?._id?.toLowerCase().includes(search) 

          );
        }).map((investor) => (

            <Card key={investor?._id} className="border-muted-foreground/20 hover:shadow-elevated transition-smooth group hover:bg-black hover:text-white">
            <CardHeader className="pb-3">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src="AnonymousImage.jpg" alt={investor?.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground group-hover:bg-[#E53935] group-hover:text-white">
                    {getInitials(investor?.name)}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 space-y-1">
                  <CardTitle className="text-lg leading-6 group-hover:text-white">{investor?.name}</CardTitle>
                  {/* <div className="flex items-center gap-2">
                    <Badge variant={getRoleColor(investor?.role)}>
                      {investor?.role}
                    </Badge>
                    {investor.activeProjects > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {investor?.activeProjects} active
                      </Badge>
                    )}
                  </div> */}
                </div>
                   <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-smooth">
                  
                    <Button variant="ghost" size="sm" onClick={() => handleDeleteClick(investor._id)}  className="text-destructive hover:text-destructive group-hover:text-white group-hover:hover:text-red-400">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Contact Information */}
              <div className="space-y-3 text-sm">
                 {/* <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground break-all">{investor?.customId}</span>
                </div> */}
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 group-hover:text-white text-muted-foreground" />
                  <span className="group-hover:text-white text-muted-foreground break-all">{investor?.customId}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 group-hover:text-white text-muted-foreground" />
                  <span className="group-hover:text-white text-muted-foreground break-all">{investor?.email}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 group-hover:text-white text-muted-foreground" />
                  <span className="group-hover:text-white text-muted-foreground">{investor?.phone}</span>
                </div>

                {/* <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    {investor.activeProjects === 0 
                      ? "Not assigned to any tasks" 
                      : `Working on ${investor?.activeProjects} task${investor?.activeProjects > 1 ? 's' : ''}`
                    }
                  </span>
                </div> */}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <Button 
                 onClick={() => navigate(`/investor/${investor._id}`)}
                 variant="outline" size="sm" className="flex-1 transition-all hover:bg-[#E53935] hover:text-white hover:border-[#E53935] group-hover:bg-[#E53935] group-hover:border-[#E53935] group-hover:text-white">
                  View Profile
                </Button>
                <Button onClick={() => handleEdit(investor)} variant="outline" size="sm" className="flex-1 transition-all hover:bg-[#E53935] hover:text-white hover:border-[#E53935] group-hover:bg-[#E53935] group-hover:border-[#E53935] group-hover:text-white">
                  Edit
                </Button>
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
                          This action cannot be undone. Do you really want to delete this investor?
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

export default Investor



