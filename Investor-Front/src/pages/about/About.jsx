// import React from "react";
// import { ChevronRight } from "lucide-react";

// const About = () => {
//   return (
//     <div className="w-full bg-gray-50 py-12">
//       <div className="max-w-5xl mx-auto px-4">
        
//         {/* Page Title */}
//         <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
//           About Us
//         </h1>

//         {/* Company Overview */}
//         <section className="mb-12 bg-white p-6 rounded-2xl shadow">
//           <h2 className="text-2xl font-semibold text-green-700 mb-4">
//             Company Overview – Delivering Global Engineering Solutions
//           </h2>
          
//           <div className="space-y-4 text-gray-700 leading-relaxed">
//             <p className="flex items-start gap-2">
//               <ChevronRight className="mt-1 text-green-600" size={18} />
//               We offer end-to-end engineering design solutions in Mechanical, Electrical, Civil, Instrumentation, and Information Technology — all aligned with global standards.
//             </p>

//             <p className="flex items-start gap-2">
//               <ChevronRight className="mt-1 text-green-600" size={18} />
//               Building on a strong foundation of engineering design expertise, strategic partnerships, and professional consulting & procurement services.
//             </p>

//             <p className="flex items-start gap-2">
//               <ChevronRight className="mt-1 text-green-600" size={18} />
//               We deliver globally to give organizations a competitive edge in the modern knowledge revolution.
//             </p>
//           </div>
//         </section>

//         {/* Future Strategy */}
//         <section className="bg-white p-6 rounded-2xl shadow">
//           <h2 className="text-2xl font-semibold text-green-700 mb-4">
//             Future Growth Strategy
//           </h2>

//           <div className="space-y-4 text-gray-700 leading-relaxed">
//             <p className="font-medium text-gray-800">
//               Stepping into a New Era of Global Growth
//             </p>

//             <p>
//               We are pleased to announce our ambitious plans to expand into additional Gulf countries as part of our broader vision for sustainable global growth. This move reflects our commitment to strengthening our international presence and tapping into emerging opportunities.
//             </p>

//             <p>
//               In the financial year <strong>2024–25</strong>, we achieved a significant milestone by surpassing a turnover of <strong>₹1.5 crore</strong> — a testament to our team's hard work, resilience, and the consistent trust of clients and partners.
//             </p>

//             <p>
//               Despite global challenges — including geopolitical tensions in the Gulf and potential US tariff increases — we remain focused on innovation, operational efficiency, and strategic collaborations to achieve even higher growth in the coming financial year.
//             </p>

//             <p>
//               Our expansion is more than market entry; it's about creating value, amplifying our impact, and reinforcing our position as a forward-thinking, adaptable organization.
//             </p>

//             <p className="font-medium text-gray-800">
//               Join us as we take bold steps toward a stronger, more resilient, and prosperous future — together.
//             </p>
//           </div>
//         </section>

//       </div>
//     </div>
//   );
// };

// export default About;
// src/pages/about/About.jsx
// src/pages/about/About.jsx
// src/pages/about/About.jsx
// src/pages/about/About.jsx
// import React, { useState, useEffect } from "react";
// import { Edit, Eye, RefreshCw } from "lucide-react"; 
// import { useAuth } from "../../context/AuthContext"; 
// import AboutView from "./AboutView";
// import AboutEditor from "./AboutEditor";
// import { initialAboutData } from "./aboutData"; 

// const About = () => {
//   const { auth } = useAuth(); 
//   const [isEditing, setIsEditing] = useState(false);

//   // 1. LOAD DATA: Merge saved data with initialData to prevent missing fields
//   const [aboutData, setAboutData] = useState(() => {
//     try {
//       const savedData = localStorage.getItem("aboutPageData");
//       if (savedData) {
//         const parsed = JSON.parse(savedData);
//         // MERGE: This ensures new fields in initialData show up even if localStorage is old
//         return { ...initialAboutData, ...parsed };
//       }
//     } catch (e) {
//       console.error("Error loading data", e);
//     }
//     return initialAboutData;
//   });

//   const isAdmin = auth?.user?.role === "admin" || auth?.role === "admin";
//   const showEditButton = isAdmin || true; 

//   // 2. SAVE FUNCTION
//   const handleSave = (newData) => {
//     setAboutData(newData);
//     localStorage.setItem("aboutPageData", JSON.stringify(newData));
//     setIsEditing(false);
//     // alert("Content saved!"); 
//   };

//   // 3. RESET FUNCTION (Fixes "Stuck" Data)
//   const handleReset = () => {
//     if(window.confirm("This will reset all content to default. Are you sure?")) {
//         localStorage.removeItem("aboutPageData");
//         setAboutData(initialAboutData);
//         window.location.reload(); 
//     }
//   };

//   return (
//     <div className="relative min-h-screen">
      
//       {/* Floating Buttons */}
//       {showEditButton && (
//         <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-3">
          
//           {/* Reset Button (Only visible when editing - helps fix broken data) */}
//           {isEditing && (
//              <button
//              onClick={handleReset}
//              className="flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-700 transition-all w-40 text-sm"
//            >
//              <RefreshCw size={16} /> Reset Default
//            </button>
//           )}

//           {!isEditing ? (
//             <button
//               onClick={() => setIsEditing(true)}
//               className="flex items-center justify-center gap-2 bg-green-700 text-white px-6 py-3 rounded-full shadow-xl hover:bg-green-800 transition-all transform hover:scale-105 w-40"
//             >
//               <Edit size={20} />
//               <span className="font-bold">Edit Page</span>
//             </button>
//           ) : (
//             <button
//               onClick={() => setIsEditing(false)}
//               className="flex items-center justify-center gap-2 bg-gray-700 text-white px-6 py-3 rounded-full shadow-xl hover:bg-gray-800 transition-all w-40"
//             >
//               <Eye size={20} />
//               <span className="font-bold">View Page</span>
//             </button>
//           )}
//         </div>
//       )}

//       {/* Toggle View */}
//       {isEditing ? (
//         <div className="w-full bg-gray-100 min-h-screen py-8">
//             <div className="max-w-5xl mx-auto px-4">
//                 {/* KEY PROP IS CRITICAL: It forces the component to re-render fresh when opened */}
//                 <AboutEditor 
//                     key={isEditing ? "editing" : "viewing"} 
//                     initialData={aboutData} 
//                     onSave={handleSave} 
//                     onCancel={() => setIsEditing(false)} 
//                 />
//             </div>
//         </div>
//       ) : (
//         <AboutView data={aboutData} />
//       )}
//     </div>
//   );
// };

// export default About;
// About.jsx - The user view page (no editing)
// About.jsx - The user view page (no editing)
// About.jsx - View-only for all users
// src/pages/about/About.jsx
// src/pages/about/About.jsx
// src/pages/about/About.jsx
// src/pages/about/About.jsx
// import React, { useState } from "react";
// import { Edit } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext"; // Ensure path is correct
// import AboutView from "./AboutView";
// import { initialAboutData } from "./aboutData"; 

// const About = () => {
//   const navigate = useNavigate();
//   const { user, auth } = useAuth(); // Handle both context structures just in case

//   // 1. CHECK ADMIN ROLE (Robust check)
//   // Tries to find role in user object or auth object, handles lowercase/uppercase
//   const userRole = user?.role || auth?.user?.role || auth?.role || "";
//   const isAdmin = userRole.toLowerCase() === "admin";

//   // 2. LOAD DATA (Read-Only)
//   const [aboutData] = useState(() => {
//     try {
//       const savedData = localStorage.getItem("aboutPageData");
//       if (savedData) {
//         return { ...initialAboutData, ...JSON.parse(savedData) };
//       }
//     } catch (e) {
//       console.error("Error loading data", e);
//     }
//     return initialAboutData;
//   });

//   return (
//     <div className="relative min-h-screen bg-gray-50">
       
//        {/* 1. Show the content (Visible to everyone) */}
//        <AboutView data={aboutData} />

//        {/* 2. ADMIN ONLY: Floating Edit Button */}
//        {/* This button sends the Admin to the separate Editor Page */}
//        {isAdmin && (
//          <div className="fixed bottom-8 right-8 z-50">
//            <button
//              onClick={() => navigate("/admin/about-editor")}
//              className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-full shadow-xl hover:bg-green-800 transition-all transform hover:scale-105"
//            >
//              <Edit size={20} />
//              <span className="font-bold">Edit Page</span>
//            </button>
//          </div>
//        )}
//     </div>
//   );
// };

// export default About;
// import React, { useState, useEffect } from "react"; // 1. Import useEffect
// import { Edit } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext"; 
// import AboutView from "./AboutView";
// import { initialAboutData } from "./aboutData"; 

// const About = () => {
//   const navigate = useNavigate();
//   const { user, auth } = useAuth(); 

//   // Check Admin Role
//   const userRole = user?.role || auth?.user?.role || auth?.role || "";
//   const isAdmin = userRole.toLowerCase() === "admin";

//   // 2. STATE MANAGEMENT
//   // Start with default data first
//   const [aboutData, setAboutData] = useState(initialAboutData);

//   // 3. FORCE REFRESH DATA (The Fix)
//   // This runs every time the component mounts (every time you visit the page)
//   useEffect(() => {
//     try {
//       const savedData = localStorage.getItem("aboutPageData");
//       if (savedData) {
//         // Merge saved data with initial structure to ensure no missing fields
//         setAboutData({ ...initialAboutData, ...JSON.parse(savedData) });
//       }
//     } catch (e) {
//       console.error("Error loading data from storage", e);
//     }
//   }, []); // Empty dependency array [] means "run once when page loads"

//   return (
//     <div className="relative min-h-screen bg-gray-50">
       
//        {/* 1. Show the content */}
//        <AboutView data={aboutData} />

//        {/* 2. ADMIN ONLY: Floating Edit Button */}
//        {isAdmin && (
//          <div className="fixed bottom-8 right-8 z-50">
//            <button
//              onClick={() => navigate("/admin/about-editor")}
//              className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-full shadow-xl hover:bg-green-800 transition-all transform hover:scale-105"
//            >
//              <Edit size={20} />
//              <span className="font-bold">Edit Page</span>
//            </button>
//          </div>
//        )}
//     </div>
//   );
// };

// export default About;

import React, { useState, useEffect } from "react";
import { Edit } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../axios"; // Import axios
import { useAuth } from "../../context/AuthContext"; 
import AboutView from "./AboutView";
import { initialAboutData } from "./aboutData"; 

const About = () => {
  const navigate = useNavigate();
  const { user, auth } = useAuth(); 

  const userRole = user?.role || auth?.user?.role || auth?.role || "";
  const isAdmin = userRole.toLowerCase() === "admin";

  // 1. Initialize with fallback data
  const [aboutData, setAboutData] = useState(initialAboutData);

  // 2. Fetch from Database on load
  useEffect(() => {
    const fetchFromDB = async () => {
      try {
        const response = await axios.get("/about");
        if (response.data) {
          setAboutData({ ...initialAboutData, ...response.data });
        }
      } catch (e) {
        console.error("Error loading data from DB", e);
        // If DB fails, it silently keeps using initialAboutData
      }
    };
    
    fetchFromDB();
  }, []);

  return (
    <div className="relative min-h-screen bg-gray-50">
       
       <AboutView data={aboutData} />

       {isAdmin && (
         <div className="fixed bottom-8 right-8 z-50">
           <button
             onClick={() => navigate("/admin/about-editor")}
             className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-full shadow-xl hover:bg-green-800 transition-all transform hover:scale-105"
           >
             <Edit size={20} />
             <span className="font-bold">Edit Page</span>
           </button>
         </div>
       )}
    </div>
  );
};

export default About;