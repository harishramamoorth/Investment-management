// import { 
//   Building2, 
//   Calendar, 
//   CheckSquare, 
//   UserCheck, 
//   Home,
// } from "lucide-react";
// import { NavLink, useLocation } from "react-router-dom";
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarTrigger,
//   useSidebar,
// } from "@/components/ui/sidebar";
// import { useAuth } from "../../context/AuthContext";

// export function AppSidebar() {
//   const { state } = useSidebar();
//   const { isMobile, setOpenMobile } = useSidebar();
//   const {user} = useAuth();
 
//   const collapsed = state === "collapsed";
//   let mainItems =[];
//   if(user.role==="Admin"){

//      mainItems = [
//   { title: "Dashboard", url: "/", icon: Home },
//   { title: "Summary", url: "/summaries", icon: Calendar },
//   { title: "Admin Individual Summary", url: "/individualSummaries", icon: CheckSquare },
//   { title: "Admin Investors", url: "/investors", icon: UserCheck },
//   { title: " Admin Users", url: "/userLists", icon: UserCheck },
//   { title: "About", url: "/about", icon: UserCheck },
// ];

//   }
//   else{
//    mainItems=[
//       { title: "Dashboard", url: "/", icon: Home },
//       { title: "Investments", url: "/investments", icon: UserCheck },
//        { title: "Summary", url: "/summaries", icon: Calendar },
//       { title: "About", url: "/about", icon: UserCheck },
//       // { title: "About", url: "/about2", icon: UserCheck },
//    ] 
//   }


  


//   return (
//     <Sidebar
//       className={`${collapsed ? "w-16" : "w-64"} border-r border-sidebar-border bg-sidebar transition-smooth z-100 `}
//       collapsible="icon"
//     >
//       <div className="p-4 border-b border-sidebar-border">
//         <div className="flex items-center gap-3">     
//             <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
//               <Building2 className="w-5 h-5 text-white" />
//             </div>

//           {!collapsed && (
            
//                 <div>
//               <h2 className="font-bold text-sidebar-foreground">MRG Engineering</h2>
//                <p className="text-xs text-sidebar-foreground/70">Investor Management App</p> 
//             </div>
            
            
//           )}
//         </div>
//       </div>

//       <SidebarContent className="px-2 py-4">
//         <SidebarGroup>
//           <SidebarGroupLabel className="text-sidebar-foreground/60 text-xs font-semibold uppercase tracking-wider mb-3">
//             {!collapsed && "Main"}
//           </SidebarGroupLabel>
//           <SidebarGroupContent>
           
//                      <SidebarMenu className="space-y-1">
//               {mainItems.map((item) => (
//                 <SidebarMenuItem key={item.title}>
                 
//                 <NavLink to={item.url} end={item.url === "/"} onClick={() => { if (isMobile) setOpenMobile(false);}} >
//                         {({ isActive }) => (
//                         <SidebarMenuButton isActive={isActive} className={`rounded-lg flex items-center gap-2 p-3 rounded-md cursor-pointer 
//            transition-colors  ${isActive ?"bg-sidebar-accent text-sidebar-accent-foreground" : ""}`}>
//                             <item.icon className="w-5 h-5" />
//                             {!collapsed && <span className="ml-3">{item.title}</span>}
//                         </SidebarMenuButton>
//                         )}
//                     </NavLink>
            
//                 </SidebarMenuItem>
//               ))}
//             </SidebarMenu>
//           </SidebarGroupContent>
//         </SidebarGroup>
//       </SidebarContent>
//     </Sidebar>
//   );
// }
import { 
  Building2, 
  Calendar, 
  CheckSquare, 
  UserCheck, 
  Home,
  Wallet, 
  CheckCircle // ✅ 1. Imported CheckCircle Icon
} from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useAuth } from "../../context/AuthContext";

export function AppSidebar() {
  const { state } = useSidebar();
  const { isMobile, setOpenMobile } = useSidebar();
  const { user } = useAuth();
 
  const collapsed = state === "collapsed";
  let mainItems = [];

  // ✅ 2. Added "Settled History" to both Admin and normal User menus
  if (user?.role === "Admin" || user?.role === "admin") {
      mainItems = [
        { title: "Dashboard", url: "/", icon: Home },
        { title: "Admin Analytics", url: "/maturity-manager", icon: Wallet }, 
        { title: "Admin Paid History", url: "/paid-history", icon: CheckCircle }, // <-- Added Here
        { title: "Summary", url: "/summaries", icon: Calendar },
        { title: "Admin Individual Summary", url: "/individualSummaries", icon: CheckSquare },
        { title: "Admin Investors", url: "/investors", icon: UserCheck },
        { title: "Admin Users", url: "/userLists", icon: UserCheck },
        { title: "About", url: "/about", icon: UserCheck },
      ];
  }
  
  // FOR REGULAR USERS: Show everything
  else {
     mainItems = [
       { title: "Dashboard", url: "/", icon: Home },
       { title: "Investments", url: "/investments", icon: UserCheck },
       { title: "Summary", url: "/summaries", icon: Calendar },
       { title: "About", url: "/about", icon: UserCheck },
     ];
  }

  return (
    <Sidebar
      className={`${collapsed ? "w-16" : "w-64"} border-r border-sidebar-border bg-sidebar transition-smooth z-100 `}
      collapsible="icon"
    >
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">     
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>

          {!collapsed && (
            <div>
              <h2 className="font-bold text-sidebar-foreground">MRG Engineering</h2>
               <p className="text-xs text-sidebar-foreground/70">Investor Management App</p> 
            </div>
          )}
        </div>
      </div>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/60 text-xs font-semibold uppercase tracking-wider mb-3">
            {!collapsed && "Main"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <NavLink 
                    to={item.url} 
                    end={item.url === "/"} 
                    onClick={() => { if (isMobile) setOpenMobile(false);}} 
                  >
                    {({ isActive }) => (
                      <SidebarMenuButton 
                        isActive={isActive} 
                        className={`rounded-lg flex items-center gap-2 p-3 cursor-pointer transition-colors ${isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""}`}
                      >
                        <item.icon className="w-5 h-5" />
                        {!collapsed && <span className="ml-3">{item.title}</span>}
                      </SidebarMenuButton>
                    )}
                  </NavLink>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}