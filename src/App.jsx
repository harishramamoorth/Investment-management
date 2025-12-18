import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/dashboard/Dashboard';
// import HomePage from './pages/HomePage';
import { AppLayout } from './components/layout/AppLayout';
import PrivateRoute from './PrivateRoute';
import LoginForm from './LoginForm';
import Unauthorized from './pages/Unauthorized/Unauthorized';
import NotFound from './pages/NotFound';

import InstallPopup from './components/ui/InstallPopup';
import Investor from './pages/investors/Investor';
import FySummary from './pages/fySummary/FySummary';
import About from './pages/about/About';
import IndvidualSummary from './pages/individualSummary/IndvidualSummary';
import Investment from './pages/investments/Investment';
import UserList from './pages/userList/UserList';
import About2 from './pages/about/About2';
import InvestorDetail from './pages/investors/InvestorDetail';

function App() {
  return (
    <>
   
  <Router>
      <Routes>
               {/* <Route path="/homepage" element={<HomePage />} /> */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/" element={<PrivateRoute><AppLayout /></PrivateRoute> }>
          <Route index element={<PrivateRoute ><Dashboard /></PrivateRoute>} />
          <Route path="/investors" element={<PrivateRoute roles={['Admin']}><Investor/></PrivateRoute>} />
           <Route path="/investor/:id" element={<PrivateRoute roles={['Admin']}><InvestorDetail/></PrivateRoute>} />
          <Route path="/summaries" element={<PrivateRoute ><FySummary/></PrivateRoute>} />
          <Route path="/individualSummaries" element={<PrivateRoute roles={['Admin']}><IndvidualSummary/></PrivateRoute>} />
          <Route path="/investments" element={<PrivateRoute ><Investment/></PrivateRoute>} />
          <Route path="/userLists" element={<PrivateRoute roles={['Admin']}><UserList/></PrivateRoute>} />
          <Route path="/about" element={<PrivateRoute ><About/></PrivateRoute>} />
           <Route path="/about2" element={<PrivateRoute ><About2/></PrivateRoute>} />
          {/* <Route path="/projects" element={<PrivateRoute roles={['Admin']}><Projects /></PrivateRoute>} /> */}
          <Route path="/unauthorized" element={<Unauthorized/>} />
          {/* add other routes here */}
          <Route path="*" element={<NotFound />} />
          </Route>
      </Routes>
    </Router>
      {/* install prompt popup (renders when browser signals installable) */}
      <InstallPopup />
      </>
  )
}

export default App