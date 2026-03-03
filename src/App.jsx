// import React, { useEffect, useState } from 'react'
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Dashboard from './pages/dashboard/Dashboard';
// // import HomePage from './pages/HomePage';
// import { AppLayout } from './components/layout/AppLayout';
// import PrivateRoute from './PrivateRoute';
// import LoginForm from './LoginForm';
// import Unauthorized from './pages/Unauthorized/Unauthorized';
// import NotFound from './pages/NotFound';

// import InstallPopup from './components/ui/InstallPopup';
// import Investor from './pages/investors/Investor';
// import FySummary from './pages/fySummary/FySummary';
// import About from './pages/about/About';           // Public/User View
// import AdminAbout from "./pages/about/AdminAbout";
// import IndvidualSummary from './pages/individualSummary/IndvidualSummary';
// import Investment from './pages/investments/Investment';
// import UserList from './pages/userList/UserList';
// // import About2 from './pages/about/About2';
// import InvestorDetail from './pages/investors/InvestorDetail';

// function App() {
//   return (
//     <>
   
//   <Router>
//       <Routes>
//                {/* <Route path="/homepage" element={<HomePage />} /> */}
//           <Route path="/login" element={<LoginForm />} />
//           <Route path="/" element={<PrivateRoute><AppLayout /></PrivateRoute> }>
//           <Route index element={<PrivateRoute ><Dashboard /></PrivateRoute>} />
//           <Route path="/investors" element={<PrivateRoute roles={['Admin']}><Investor/></PrivateRoute>} />
//            <Route path="/investor/:id" element={<PrivateRoute roles={['Admin']}><InvestorDetail/></PrivateRoute>} />
//           <Route path="/summaries" element={<PrivateRoute ><FySummary/></PrivateRoute>} />
//           <Route path="/individualSummaries" element={<PrivateRoute roles={['Admin']}><IndvidualSummary/></PrivateRoute>} />
//           <Route path="/investments" element={<PrivateRoute ><Investment/></PrivateRoute>} />
//           <Route path="/userLists" element={<PrivateRoute roles={['Admin']}><UserList/></PrivateRoute>} />
//          <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />

//             {/* 2. ADMIN EDITOR: Visible only to Admins, Edit/Reset/Preview */}
//             {/* We include both 'Admin' and 'admin' to prevent case-sensitivity errors */}
//             <Route 
//               path="/admin/about-editor" 
//               element={
//                 <PrivateRoute roles={['Admin', 'admin']}>
//                   <AdminAbout />
//                 </PrivateRoute>
//               } 
//             />      {/* <Route path="/about2" element={<PrivateRoute ><About2/></PrivateRoute>} /> */}
//           {/* <Route path="/projects" element={<PrivateRoute roles={['Admin']}><Projects /></PrivateRoute>} /> */}
//           <Route path="/unauthorized" element={<Unauthorized/>} />
//           {/* add other routes here */}
//           <Route path="*" element={<NotFound />} />
//           </Route>
//       </Routes>
//     </Router>
//       {/* install prompt popup (renders when browser signals installable) */}
//       <InstallPopup />
//       </>
//   )
// }

// export default App;


// src/App.jsx
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// // Layouts & Auth
// import { AppLayout } from './components/layout/AppLayout';
// import PrivateRoute from './PrivateRoute';
// import LoginForm from './LoginForm';
// import Unauthorized from './pages/Unauthorized/Unauthorized';
// import NotFound from './pages/NotFound';
// import InstallPopup from './components/ui/InstallPopup';

// // Pages
// import Dashboard from './pages/dashboard/Dashboard';
// import Investor from './pages/investors/Investor';
// import InvestorDetail from './pages/investors/InvestorDetail';
// import FySummary from './pages/fySummary/FySummary';
// import IndvidualSummary from './pages/individualSummary/IndvidualSummary';
// import Investment from './pages/investments/Investment';
// import UserList from './pages/userList/UserList';
// // Update import path
// import MaturityManager from './pages/MaturityManager/MaturityManager';
// // --- ABOUT PAGE IMPORTS ---
// import About from './pages/about/About';           // Public/User View (Read Only)
// import AdminAbout from "./pages/about/AdminAbout"; // Admin Editor (Edit/Reset)

// function App() {
//   return (
//     <>
//       <Router>
//         <Routes>
//           {/* Login & Public Routes */}
//           <Route path="/login" element={<LoginForm />} />
//           <Route path="/unauthorized" element={<Unauthorized />} />

//           {/* Protected Routes (Wrapped in AppLayout) */}
//           <Route path="/" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
            
//             {/* Dashboard */}
//             <Route index element={<PrivateRoute><Dashboard /></PrivateRoute>} />

//             {/* Other Pages */}
//             <Route path="/investors" element={<PrivateRoute roles={['Admin', 'admin']}><Investor /></PrivateRoute>} />
//             <Route path="/investor/:id" element={<PrivateRoute roles={['Admin', 'admin']}><InvestorDetail /></PrivateRoute>} />
//             <Route path="/summaries" element={<PrivateRoute><FySummary /></PrivateRoute>} />
//             <Route path="/individualSummaries" element={<PrivateRoute roles={['Admin', 'admin']}><IndvidualSummary /></PrivateRoute>} />
//             <Route path="/investments" element={<PrivateRoute><Investment /></PrivateRoute>} />
//             <Route path="/userLists" element={<PrivateRoute roles={['Admin', 'admin']}><UserList /></PrivateRoute>} />

//             {/* --- ABOUT PAGE ROUTING --- */}
            
//             {/* 1. USER VIEW: Visible to everyone, Read-Only */}
//             <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />

//             {/* 2. ADMIN EDITOR: Visible only to Admins, Edit/Reset/Preview */}
//             {/* We include both 'Admin' and 'admin' to prevent case-sensitivity errors */}
//             <Route 
//               path="/admin/about-editor" 
//               element={
//                 <PrivateRoute roles={['Admin', 'admin']}>
//                   <AdminAbout />
//                 </PrivateRoute>
//               } 
//             />

//             {/* Fallback */}
//             <Route path="*" element={<NotFound />} />
//           </Route>
//         </Routes>
//       </Router>

//       <InstallPopup />
//     </>
//   );
// }

// export default App;
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import PaidInvestments from './pages/dashboard/PaidInvestments';
// // Layouts & Auth
// import { AppLayout } from './components/layout/AppLayout';
// import PrivateRoute from './PrivateRoute';
// import LoginForm from './LoginForm';
// import Unauthorized from './pages/Unauthorized/Unauthorized';
// import NotFound from './pages/NotFound';
// import InstallPopup from './components/ui/InstallPopup';

// // Pages
// import Dashboard from './pages/dashboard/Dashboard';
// import Investor from './pages/investors/Investor';
// import InvestorDetail from './pages/investors/InvestorDetail';
// import FySummary from './pages/fySummary/FySummary';
// import IndvidualSummary from './pages/individualSummary/IndvidualSummary';
// import Investment from './pages/investments/Investment';
// import UserList from './pages/userList/UserList';
// import MaturityManager from './pages/MaturityManager/MaturityManager'; // ✅ Imported

// // --- ABOUT PAGE IMPORTS ---
// import About from './pages/about/About';           
// import AdminAbout from "./pages/about/AdminAbout"; 

// function App() {
//   return (
//     <>
//       <Router>
//         <Routes>
//           {/* Login & Public Routes */}
//           <Route path="/login" element={<LoginForm />} />
//           <Route path="/unauthorized" element={<Unauthorized />} />

//           {/* Protected Routes (Wrapped in AppLayout) */}
//           <Route path="/" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
            
//             {/* Dashboard */}
//             <Route index element={<PrivateRoute><Dashboard /></PrivateRoute>} />

//             {/* Admin Only Routes */}
//             <Route path="/investors" element={<PrivateRoute roles={['Admin', 'admin']}><Investor /></PrivateRoute>} />
//             <Route path="/investor/:id" element={<PrivateRoute roles={['Admin', 'admin']}><InvestorDetail /></PrivateRoute>} />
//             <Route path="/individualSummaries" element={<PrivateRoute roles={['Admin', 'admin']}><IndvidualSummary /></PrivateRoute>} />
//             <Route path="/userLists" element={<PrivateRoute roles={['Admin', 'admin']}><UserList /></PrivateRoute>} />
//             <Route path="/paid-history" element={<PaidInvestments investments={yourInvestmentsData} />} />
//             {/* ✅ NEW: Maturity Manager (Secured for Admins) */}
//             <Route 
//               path="/maturity-manager" 
//               element={
//                 <PrivateRoute roles={['Admin', 'admin']}>
//                   <MaturityManager />
//                 </PrivateRoute>
//               } 
//             />

//             {/* General Routes */}
//             <Route path="/summaries" element={<PrivateRoute><FySummary /></PrivateRoute>} />
//             <Route path="/investments" element={<PrivateRoute><Investment /></PrivateRoute>} />

//             {/* --- ABOUT PAGE ROUTING --- */}
//             <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />
//             <Route 
//               path="/admin/about-editor" 
//               element={
//                 <PrivateRoute roles={['Admin', 'admin']}>
//                   <AdminAbout />
//                 </PrivateRoute>
//               } 
//             />

//             {/* Fallback */}
//             <Route path="*" element={<NotFound />} />
//           </Route>
//         </Routes>
//       </Router>

//       <InstallPopup />
//     </>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PaidInvestments from "./components/dashboard/PaidInvestments";

// Layouts & Auth
import { AppLayout } from './components/layout/AppLayout';
import PrivateRoute from './PrivateRoute';
import LoginForm from './LoginForm';
import Unauthorized from './pages/Unauthorized/Unauthorized';
import NotFound from './pages/NotFound';
import InstallPopup from './components/ui/InstallPopup';

// Pages
import Dashboard from './pages/dashboard/Dashboard';
import Investor from './pages/investors/Investor';
import InvestorDetail from './pages/investors/InvestorDetail';
import FySummary from './pages/fySummary/FySummary';
import FySummaryDetail from './pages/fySummary/FYSummaryDetail';
import IndvidualSummary from './pages/individualSummary/IndvidualSummary';
import Investment from './pages/investments/Investment';
import UserList from './pages/userList/UserList';
import MaturityManager from './pages/MaturityManager/MaturityManager';

// --- ABOUT PAGE IMPORTS ---
import About from './pages/about/About';           
import AdminAbout from "./pages/about/AdminAbout"; 

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Login & Public Routes */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Protected Routes (Wrapped in AppLayout) */}
          <Route path="/" element={<PrivateRoute><AppLayout /></PrivateRoute>}>
            
            {/* Dashboard */}
            <Route index element={<PrivateRoute><Dashboard /></PrivateRoute>} />

            {/* Admin Only Routes */}
            <Route path="/investors" element={<PrivateRoute roles={['Admin', 'admin']}><Investor /></PrivateRoute>} />
            <Route path="/investor/:id" element={<PrivateRoute roles={['Admin', 'admin']}><InvestorDetail /></PrivateRoute>} />
            <Route
              path="/summaries"
              element={
                <PrivateRoute>
                  <FySummary />
                </PrivateRoute>
              }
            />

            {/* ✅ NEW: FY Summary Details Page */}
            <Route
              path="/summaries/:id"
              element={
                <PrivateRoute>
                  <FySummaryDetail />
                </PrivateRoute>
              }
            />
            <Route path="/individualSummaries" element={<PrivateRoute roles={['Admin', 'admin']}><IndvidualSummary /></PrivateRoute>} />
            <Route path="/userLists" element={<PrivateRoute roles={['Admin', 'admin']}><UserList /></PrivateRoute>} />
            
            {/* ✅ FIXED: Removed undefined prop and added PrivateRoute */}
            <Route path="/paid-history" element={<PrivateRoute><PaidInvestments /></PrivateRoute>} />
            
            {/* Maturity Manager (Secured for Admins) */}
            
            <Route 
              path="/maturity-manager" 
              element={
                <PrivateRoute roles={['Admin', 'admin']}>
                  <MaturityManager />
                </PrivateRoute>
              } 
            />

            {/* General Routes */}
            <Route path="/summaries" element={<PrivateRoute><FySummary /></PrivateRoute>} />
            <Route path="/investments" element={<PrivateRoute><Investment /></PrivateRoute>} />

            {/* --- ABOUT PAGE ROUTING --- */}
            <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />
            <Route 
              path="/admin/about-editor" 
              element={
                <PrivateRoute roles={['Admin', 'admin']}>
                  <AdminAbout />
                </PrivateRoute>
              } 
            />

            {/* Fallback */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>

      <InstallPopup />
    </>
  );
}

export default App;