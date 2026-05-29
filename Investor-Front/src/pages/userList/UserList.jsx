// import React, { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom';
// import { useData } from '@/context/DataContext';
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
// import DataTable from '@/components/Table/DataTable';
// import { Edit, Filter, Pencil, Plus, Search, Trash2 } from 'lucide-react';
// import { Input } from "@/components/ui/input";
// import { Button } from '@/components/ui/button';
// import AddUser from '../../components/models/AddUser';
// import API from '../../axios';
// function UserList() {
//     const expenseColumns =[
//    {
//     id: "actions",
//     header: "Actions",
//     size:150,
//     cell: ({ row }) => (
//       <div className="flex gap-2">
//         {/* <Button
//           size="icon"
//           variant="default"
//           onClick={(e) => {
//             e.stopPropagation(); // prevent row click navigation
//             setEditUser(row.original); // pass whole row data
//             setShowModal(true);
//           }}
//         >
//           <Edit className="w-4 h-4" />
//         </Button> */}
//         <Button
//           size="icon"
//           variant="destructive"
//           onClick={(e) => {
//             e.stopPropagation();
//             handleDeleteClick(row.original._id);
//           }}
//         >
//           <Trash2 className="w-4 h-4" />
//         </Button>
//       </div>
//     ),
//   },
  
//       {
//     accessorKey: 'investorId',
//     header: 'Name',
    
//     cell: info => {
//       const investor = info.getValue();
//       return investor?.name || 'N/A'; 
//     },
//   },
//   {
//     accessorKey: 'username',
//     header: 'Username ',
//   },
  
//   {
//     accessorKey: 'role',
//     header: 'Role ',
    
//   },

  

 
// ]
// const [userList,setUserList] = useState([]);
//   const [allUserList, setAllUserList] = useState([]);
//   const [globalFilter, setGlobalFilter] = useState('');
//   const [showModal, setShowModal] = useState(false);
//   const [editingUser, setEditUser] = useState(null);
//   const {allUserContext,setAllUserContext,investorContext} = useData();
//     const [investorOptions,setInvestorOptions]= useState([]);
//   const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
//   const [confirmDialog, setConfirmDialog] = useState({ open: false, expenseId: null });
// //   const [activeFilters, setActiveFilters] = useState({}); //for to show the which filter is applied
// //   const [filterValues,setFilterValues] = useState({});//for two way filter change
//   const navigate = useNavigate();
//   useEffect(()=>{
//     setUserList(allUserContext);
//     setAllUserList(allUserContext);
//     setInvestorOptions(
//                 investorContext.map(investor => ({
//                     value: investor._id,
//                     label: investor.name,
//                 }))
//             );
//   },[allUserContext,investorContext])

//   const handleRowClick = (row) => {
//         // navigate(`/user/${row._id}`);
//     };
//        const handleAddUser = async (userData) => {
//     try {
//       const investor= investorOptions.find(m=>m.value ===userData.investorId);

//       const newUser = {
//         ...userData,
//         investorId:{_id:userData?.investorId,name:investor?.label || ''}
//       }
//       setUserList(prev => [...prev, newUser]);
//       setAllUserList(prev => [...prev, newUser]);
//       setAllUserContext(prev=>[...prev,newUser]);
//     } catch (error) {
//       console.error("Error adding User:", error);
//     }
//   };
//   // ✅ Update Phase in front end for quick response
//     const handleEditUser = async(updated) => {
//         const investor=investorOptions.find(m=>m.value ===updated.investorId);

//         const updatedUser ={
//           ...updated,
//           investorId:{_id:updated?.investorId,name:investor?.label || ''}
//         }
//         setUserList(prev =>
//           prev.map((user) => user._id === updated._id ? updatedUser : user)
//         );
//        setAllUserList(prev =>
//           prev.map((user) => user._id === updated._id ? updatedUser : user)
//         );
//         setAllUserContext(prev =>
//           prev.map((user) => user._id === updated._id ? updatedUser : user)
//         );
//       setEditUser(null);
//       setShowModal(false);
//   };

 
//   const handleDeleteClick = (id) => {
//     setConfirmDialog({ open: true, userId: id })
//   }
//    //  Delete Phase (Backend)
//      const handleDelete =async () => {
//       const id = confirmDialog.userId
//        setConfirmDialog({ open: false, userId: null })
//        try{
          
//             await API.delete(`/auth/${id}`);
//             setUserList(userList.filter(user => user._id !== id));
//             setAllUserList(allUserList.filter(user => user._id !== id));
//             setAllUserContext(allUserContext.filter(user=> user._id !== id));
//             setInfoDialog({
//                 open: true,
//                 type: "success",
//                 message: "User deleted successfully.",
//               });         
//         }
//         catch(err){
//             console.error(err);
//              setInfoDialog({
//               open: true,
//               type: "error",
//               message: "Failed to delete user.",
//             });
            
//           }
//      }

//   return (
//       <div >
//           <div className="sticky top-12 z-50 flex  justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full  pe-6 ps-4  py-4">

//                 <div className="flex flex-col sm:flex-row gap-4">
//                   <div className="flex items-center ">
//                     <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
//                     <Input
//                       type="text"
//                       placeholder="Search Users..."
//                       value={globalFilter || ""}
//                       onChange={(e) => setGlobalFilter(e.target.value)}
//                       className="pl-10 bg-accent w-full"
//                     />
//                   </div>
//                 </div>
                

//                 <div className="flex items-center gap-2">
//                   <Button mobileFloating className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" onClick={() => setShowModal(true)} >
//                     <Plus className="w-4 h-4 mr-2" />
//                     New User
//                   </Button>
  
//                 </div>
              
//           </div>
//           <AddUser
//         isOpen={showModal}
//         onClose={() => {
//           setShowModal(false);
//           setEditUser(null);
//         }}
//         onSubmit={handleAddUser}
//         onEdit={handleEditUser}
//         editUser={editingUser}
//       />
// <div className="space-y-6 px-6">
//      <div className="mt-16 space-y-6">
      
//             <div></div>
//           <DataTable data={userList} columns={expenseColumns} globalFilter={globalFilter}
//             onGlobalFilterChange={setGlobalFilter} onRowClick={handleRowClick}/>
//         </div>
//         {/* Confirm Delete AlertDialog */}
//                   <AlertDialog open={confirmDialog.open} onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}>
//                     <AlertDialogContent>
//                       <AlertDialogHeader>
//                         <AlertDialogTitle>Are you sure?</AlertDialogTitle>
//                         <AlertDialogDescription>
//                           This action cannot be undone. Do you really want to delete this User?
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
//         </div>
//         </div>
//   )
// }

// export default UserList
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useData } from '@/context/DataContext';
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
import DataTable from '@/components/Table/DataTable';
import { Edit, Plus, Search, Trash2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from '@/components/ui/button';
import AddUser from '../../components/models/AddUser';
import API from '../../axios';

function UserList() {
  const expenseColumns = [
    {
      id: "actions",
      header: "Actions",
      size: 150,
      cell: ({ row }) => (
        <div className="flex gap-2">
          {/* ✅ EDIT BUTTON UNCOMMENTED & FIXED */}
          <Button
            size="icon"
            variant="default"
            onClick={(e) => {
              e.stopPropagation(); 
              setEditUser(row.original); 
              setShowModal(true);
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
      accessorKey: 'investorId',
      header: 'Name',
      cell: info => {
        const investor = info.getValue();
        
        // ✅ FIXED: Correctly grab the row data using `info.row.original`
        return investor?.name || info.row.original.investorName || 'N/A'; 
      },
    },
    {
      accessorKey: 'username',
      header: 'Username',
    },
    {
      accessorKey: 'password',
      header: 'Password',
      cell: () => (
        <span className="text-gray-400 tracking-widest text-lg">••••••••</span>
      )
    },
    {
      accessorKey: 'role',
      header: 'Role',
    },
  ];

  const [userList, setUserList] = useState([]);
  const [allUserList, setAllUserList] = useState([]);
  const [globalFilter, setGlobalFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditUser] = useState(null);
  
  const { allUserContext, setAllUserContext, investorContext } = useData();
  const [infoDialog, setInfoDialog] = useState({ open: false, type: "", message: "" });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, expenseId: null });
  
  const navigate = useNavigate();

  useEffect(() => {
    setUserList(allUserContext);
    setAllUserList(allUserContext);
  }, [allUserContext]);

  const handleRowClick = (row) => {
    // navigate(`/user/${row._id}`);
  };

  // ✅ FIXED: Uses the exact data sent from the backend so "N/A" doesn't happen
  const handleAddUser = async (userData) => {
    try {
      setUserList(prev => [...prev, userData]);
      setAllUserList(prev => [...prev, userData]);
      setAllUserContext(prev => [...prev, userData]);
    } catch (error) {
      console.error("Error adding User:", error);
    }
  };

  // ✅ FIXED: Directly maps the updated user payload without breaking the ID structure
  const handleEditUser = async (updatedUser) => {
    setUserList(prev =>
      prev.map((user) => user._id === updatedUser._id ? updatedUser : user)
    );
    setAllUserList(prev =>
      prev.map((user) => user._id === updatedUser._id ? updatedUser : user)
    );
    setAllUserContext(prev =>
      prev.map((user) => user._id === updatedUser._id ? updatedUser : user)
    );
    setEditUser(null);
    setShowModal(false);
  };

  const handleDeleteClick = (id) => {
    setConfirmDialog({ open: true, userId: id });
  };

  // Delete User (Backend)
  const handleDelete = async () => {
    const id = confirmDialog.userId;
    setConfirmDialog({ open: false, userId: null });
    
    try {
      await API.delete(`/auth/${id}`);
      setUserList(userList.filter(user => user._id !== id));
      setAllUserList(allUserList.filter(user => user._id !== id));
      setAllUserContext(allUserContext.filter(user => user._id !== id));
      setInfoDialog({
        open: true,
        type: "success",
        message: "User deleted successfully.",
      });         
    } catch(err) {
      console.error(err);
      setInfoDialog({
        open: true,
        type: "error",
        message: "Failed to delete user.",
      });
    }
  };

  return (
    <div>
      <div className="sticky top-12 z-50 flex justify-between items-center border-b border-border bg-card/80 backdrop-blur-sm w-full pe-6 ps-4 py-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center">
            <Search className="absolute left-8 top-1/2 transform -translate-y-1/2 text-black w-4 h-4" />
            <Input
              type="text"
              placeholder="Search Users..."
              value={globalFilter || ""}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="pl-10 bg-accent w-full"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            className="bg-gradient-primary hover:opacity-90 transition-smooth shadow-construction flex-1 sm:flex-none" 
            onClick={() => {
              setEditUser(null);
              setShowModal(true);
            }} 
          >
            <Plus className="w-4 h-4 mr-2" />
            New User
          </Button>
        </div>
      </div>

      <AddUser
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditUser(null);
        }}
        onSubmit={handleAddUser}
        onEdit={handleEditUser}
        editUser={editingUser}
      />

      <div className="space-y-6 px-6">
        <div className="mt-16 space-y-6">
          <DataTable 
            data={userList} 
            columns={expenseColumns} 
            globalFilter={globalFilter}
            onGlobalFilterChange={setGlobalFilter} 
            onRowClick={handleRowClick}
          />
        </div>

        {/* Confirm Delete AlertDialog */}
        <AlertDialog open={confirmDialog.open} onOpenChange={(open) => setConfirmDialog({ ...confirmDialog, open })}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. Do you really want to delete this User?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">Yes, Delete</AlertDialogAction>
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
  )
}

export default UserList