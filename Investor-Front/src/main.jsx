
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { AuthProvider } from './context/AuthContext.jsx'
// import { DataProvider } from './context/DataContext.jsx'

// createRoot(document.getElementById('root')).render(
//  <AuthProvider>
//     <DataProvider>
//         <App />
//     </DataProvider>
//  </AuthProvider>
    

// )
// --- ADD THESE 2 LINES AT THE VERY TOP ---
import { Buffer } from 'buffer';

// --- Polyfills for React-PDF ---
window.Buffer = Buffer;
window.global = window;
window.process = { env: {} };
// ------------------------------

import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { DataProvider } from './context/DataContext.jsx';

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <DataProvider>
        <App />
    </DataProvider>
  </AuthProvider>
);