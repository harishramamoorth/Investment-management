import { 
  Building2, 
  Calendar, 
  CheckSquare, 
  UserCheck, 
  Home,
  Wallet, 
  CheckCircle,
  TrendingUp,
  CalendarDays,
  Layers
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

  if (user?.role === "Admin" || user?.role === "admin") {
    mainItems = [
      { title: "Dashboard", url: "/", icon: Home },
      { title: "Admin Analytics", url: "/maturity-manager", icon: Wallet },
      { title: "Returns", url: "/returns", icon: TrendingUp }, 
      { title: "Admin Paid History", url: "/paid-history", icon: CheckCircle },
      { title: "Summary", url: "/summaries", icon: Calendar },
      // Optional other individual summary links can be uncommented if needed
      // { 
      //   title: "Admin Individual Summary (Multi‑Year)", 
      //   url: "/individualSummaries", 
      //   icon: CheckSquare 
      // },
      // { 
      //   title: "Admin Individual Summary (Single Year)", 
      //   url: "/individualSummaries/single-year", 
      //   icon: CalendarDays
      // },
      { 
        title: "Admin Individual Summary (Full Portfolio)",
        url: "/full-portfolio",    // ✅ CORRECT – matches route in App.jsx
        icon: Building2
      },
      { title: "Admin Investors", url: "/investors", icon: UserCheck },
      { title: "Admin Users", url: "/userLists", icon: UserCheck },
      { title: "About", url: "/about", icon: UserCheck },
    ];
  } else {
    mainItems = [
      { title: "Dashboard", url: "/", icon: Home },
      { title: "Investments", url: "/investments", icon: UserCheck },
      { title: "Summary", url: "/summaries", icon: Calendar },
      { title: "About", url: "/about", icon: UserCheck },
    ];
  }

  return (
    <Sidebar
      className={`${collapsed ? "w-16" : "w-64"} border-r border-white/10 bg-black transition-smooth z-100 flex flex-col`}
      collapsible="icon"
    >
      {/* HEADER SECTION */}
      <div 
        className={`border-b border-white/10 bg-[#E53935] flex items-center justify-center shrink-0 transition-all duration-300 
          ${collapsed ? "h-16 p-2" : "h-32 p-4"}`}
      >
        <img 
          src="/logo3.jpeg" 
          alt="MRG Logo" 
          className={`object-contain transition-all duration-500 ease-in-out
            ${collapsed 
              ? "w-8 h-8 rounded-md" 
              : "w-full h-full max-h-24 rounded-lg drop-shadow-md" 
            }`} 
        />
      </div>

      {/* Sidebar Content area */}
      <SidebarContent className="px-2 py-4 bg-black flex-1 overflow-y-auto overflow-x-hidden">
        <SidebarGroup className="bg-black">
          <SidebarGroupLabel className="text-white/40 text-xs font-semibold uppercase tracking-wider mb-3">
            {!collapsed && "Main"}
          </SidebarGroupLabel>
          <SidebarGroupContent className="bg-black">
            <SidebarMenu className="space-y-1 bg-black">
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title} className="bg-black">
                  <NavLink 
                    to={item.url} 
                    end={item.url === "/"} 
                    onClick={() => { if (isMobile) setOpenMobile(false); }} 
                  >
                    {({ isActive }) => (
                      <SidebarMenuButton 
                        isActive={isActive} 
                        className={`rounded-lg flex items-center gap-2 p-3 cursor-pointer transition-colors 
                          ${isActive 
                            ? "bg-white text-black font-semibold" 
                            : "bg-black text-white hover:bg-white/10" 
                          }`}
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