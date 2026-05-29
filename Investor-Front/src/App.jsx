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
import FullYearSummary from './pages/individualSummary/FullYearSummary';
// Pages
import Dashboard from './pages/dashboard/Dashboard';
import Investor from './pages/investors/Investor';
import InvestorDetail from './pages/investors/InvestorDetail';
import FySummary from './pages/fySummary/FySummary';
import FySummaryDetail from './pages/fySummary/FYSummaryDetail';

import IndvidualSummary from './pages/individualSummary/IndvidualSummary';          // multi‑year
import IndividualSummarySingleYear from './pages/individualSummary/IndividualSummarySingleYear'; // 👈 single‑year
import Investment from './pages/investments/Investment';
import UserList from './pages/userList/UserList';
import MaturityManager from './pages/MaturityManager/MaturityManager';
import Returns from './pages/returns/Returns';
import ReturnsDetail from './pages/returns/ReturnsDetail';

// About pages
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
            
            <Route path="/summaries" element={<PrivateRoute><FySummary /></PrivateRoute>} />
            <Route path="/summaries/:id" element={<PrivateRoute><FySummaryDetail /></PrivateRoute>} />
            
            <Route path="/returns" element={<PrivateRoute><Returns /></PrivateRoute>} />
            <Route path="/returns/investor/:investorId" element={<PrivateRoute><ReturnsDetail /></PrivateRoute>} />
            
            {/* 👇 Multi‑year individual summary (original, with year‑range filter) */}
            <Route path="/individualSummaries" element={<PrivateRoute roles={['Admin', 'admin']}><IndvidualSummary /></PrivateRoute>} />
            <Route path="/full-portfolio" element={<PrivateRoute roles={['Admin','admin']}><FullYearSummary /></PrivateRoute>} />
            {/* 👇 NEW: Single‑year individual summary (simplified, one chart) */}
            <Route path="/individualSummaries/single-year" element={<PrivateRoute roles={['Admin', 'admin']}><IndividualSummarySingleYear /></PrivateRoute>} />
            
            <Route path="/userLists" element={<PrivateRoute roles={['Admin', 'admin']}><UserList /></PrivateRoute>} />
            <Route path="/paid-history" element={<PrivateRoute><PaidInvestments /></PrivateRoute>} />
            
            {/* Maturity Manager */}
            <Route path="/maturity-manager" element={<PrivateRoute roles={['Admin', 'admin']}><MaturityManager /></PrivateRoute>} />

            {/* General Routes */}
            <Route path="/investments" element={<PrivateRoute><Investment /></PrivateRoute>} />

            {/* About pages */}
            <Route path="/about" element={<PrivateRoute><About /></PrivateRoute>} />
            <Route path="/admin/about-editor" element={<PrivateRoute roles={['Admin', 'admin']}><AdminAbout /></PrivateRoute>} />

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