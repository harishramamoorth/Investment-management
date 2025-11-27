// import { SidebarProvider } from "@/components/ui/sidebar";
// import { AppSidebar } from "./AppSidebar";
// import { AppHeader } from "./AppHeader";
// import { Outlet,useLocation } from 'react-router-dom';



// export function AppLayout({ children }) {

//     const location = useLocation();

//             const staticTitles = {
//         '/': 'Dashboard',
//         '/investors': 'Investors',
//         '/summaries': 'FY - Summary',
//         '/individualSummaries': 'Individual Summary',
//         '/about': 'About',
//         '/investments':'Investments'

//         };

//         const getPageTitle = () => {
//         const path = location.pathname;
//         if (staticTitles[path]) return staticTitles[path];
//         if (path.startsWith('/investor/')) return 'Investor';
//         if (path.startsWith('/summary/')) return 'FY - Summary';
//         if (path.startsWith('/individualSummary/')) return 'Individual Summary';
//         return 'Dashboard';
//         };
//   return (
//     <SidebarProvider>
//        <div className="min-h-screen  flex w-full  bg-background">
//         <AppSidebar />
//         <div className="flex-1 flex flex-col ">
         
          
//           <main className="flex-1 overflow-visible">
//                <AppHeader title={getPageTitle()}  />
//             <div className="container-fluid mx-auto pb-4  ">
//               <Outlet/>
//             </div>
//           </main>
//         </div>
//       </div>
//     </SidebarProvider>
//   );
// }

import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from "@/context/AuthContext";   // <-- your auth context

export function AppLayout() {

  const location = useLocation();
  const { user } = useAuth();            // <-- get logged-in user role

  // 🔥 Redirect Investors away from Dashboard (/)
  if (user?.role === "Investor" && location.pathname === "/") {
    return <Navigate to="/summaries" replace />;
  }

  const staticTitles = {
    '/': 'Dashboard',
    '/investors': 'Investors',
    '/summaries': 'FY - Summary',
    '/individualSummaries': 'Individual Summary',
    '/about': 'About',
    '/investments': 'Investments'
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (staticTitles[path]) return staticTitles[path];
    if (path.startsWith('/investor/')) return 'Investor';
    if (path.startsWith('/summary/')) return 'FY - Summary';
    if (path.startsWith('/individualSummary/')) return 'Individual Summary';
    return 'Dashboard';
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <main className="flex-1 overflow-visible">
            <AppHeader title={getPageTitle()} />
            <div className="container-fluid mx-auto pb-4">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
