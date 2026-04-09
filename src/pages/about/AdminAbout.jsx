// import React, { useState } from "react";
// import { Save, RefreshCw, ArrowLeft } from "lucide-react"; 
// import { useAuth } from "../../context/AuthContext"; 
// import AboutEditor from "./AboutEditor";
// import { initialAboutData } from "./aboutData"; 
// import { useNavigate } from "react-router-dom"; // Assuming you use React Router

// const AdminAbout = () => {
//   const { auth } = useAuth(); 
//   const navigate = useNavigate();

//   // 1. ADMIN CHECK (Strict)
//   const userRole = auth?.user?.role || auth?.role || "";
//   const isAdmin = userRole.toLowerCase() === "admin";

//   // 2. LOAD DATA
//   const [aboutData, setAboutData] = useState(() => {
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

//   // 3. SAVE FUNCTION
//   const handleSave = (newData) => {
//     setAboutData(newData);
//     localStorage.setItem("aboutPageData", JSON.stringify(newData));
//     alert("Content updated successfully!");
//   };

//   // 4. RESET FUNCTION
//   const handleReset = () => {
//     if(window.confirm("Reset all content to default?")) {
//         localStorage.removeItem("aboutPageData");
//         setAboutData(initialAboutData);
//         window.location.reload();
//     }
//   };

//   // 5. ACCESS DENIED SCREEN
//   if (!isAdmin) {
//     return (
//       <div className="flex items-center justify-center h-screen bg-gray-100 text-red-600 font-bold">
//         Access Denied. Admins Only.
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">
//       <div className="max-w-5xl mx-auto">
        
//         {/* Header */}
//         <div className="flex justify-between items-center mb-6">
//             <div className="flex items-center gap-4">
//                 <button onClick={() => navigate(-1)} className="p-2 bg-white rounded-full shadow hover:bg-gray-50">
//                     <ArrowLeft size={20} />
//                 </button>
//                 <h1 className="text-3xl font-bold text-gray-800">Edit 'About Us' Page</h1>
//             </div>
            
//             <button
//                onClick={handleReset}
//                className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg hover:bg-red-200 transition-colors"
//              >
//                <RefreshCw size={18} /> Reset to Default
//              </button>
//         </div>

//         {/* The Editor Component */}
//         <AboutEditor 
//             key={Date.now()} // Ensures fresh data load
//             initialData={aboutData} 
//             onSave={handleSave} 
//             onCancel={() => navigate("/about")} // Or wherever you want Cancel to go
//         />
        
//       </div>
//     </div>
//   );
// };

// export default AdminAbout;
// AdminAbout.jsx - The admin-only editor page
// AdminAbout.jsx - The admin-only editor page
// AdminAbout.jsx - Admin-only editor
// import React, { useState } from "react";
// import { Save, X, Plus, Trash2, ArrowLeft, RefreshCw } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { initialAboutData } from "./aboutData";

// const AdminAbout = () => {
//   const navigate = useNavigate();
  
//   // Load data
//   const [data, setData] = useState(() => {
//     try {
//       const saved = localStorage.getItem("aboutPageData");
//       if (saved) return { ...initialAboutData, ...JSON.parse(saved) };
//     } catch (e) {
//       console.error("Error loading data", e);
//     }
//     return initialAboutData;
//   });

//   // Form state
//   const [form, setForm] = useState(data);

//   // Handle changes
//   const handleChange = (field, value) => {
//     setForm({ ...form, [field]: value });
//   };

//   const handlePointChange = (index, value) => {
//     const points = [...(form.overviewPoints || [])];
//     points[index] = value;
//     setForm({ ...form, overviewPoints: points });
//   };

//   const addPoint = () => {
//     setForm({ ...form, overviewPoints: [...(form.overviewPoints || []), ""] });
//   };

//   const removePoint = (index) => {
//     const points = (form.overviewPoints || []).filter((_, i) => i !== index);
//     setForm({ ...form, overviewPoints: points });
//   };

//   // Save function
//   const handleSave = () => {
//     localStorage.setItem("aboutPageData", JSON.stringify(form));
//     alert("Saved!");
//     navigate("/about");
//   };

//   // Reset function
//   const handleReset = () => {
//     if (window.confirm("Reset to default?")) {
//       localStorage.removeItem("aboutPageData");
//       window.location.reload();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-6">
//       <div className="max-w-4xl mx-auto">
//         {/* Header */}
//         <div className="flex justify-between items-center mb-8">
//           <div className="flex items-center gap-4">
//             <button
//               onClick={() => navigate("/about")}
//               className="p-2 bg-white rounded-full shadow"
//             >
//               <ArrowLeft size={20} />
//             </button>
//             <h1 className="text-2xl font-bold">Edit About Page</h1>
//           </div>
//           <div className="flex gap-3">
//             <button
//               onClick={handleReset}
//               className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded"
//             >
//               <RefreshCw size={16} /> Reset
//             </button>
//             <button
//               onClick={handleSave}
//               className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded"
//             >
//               <Save size={16} /> Save
//             </button>
//           </div>
//         </div>

//         {/* Editor Form */}
//         <div className="bg-white p-6 rounded-xl shadow">
//           {/* Title */}
//           <div className="mb-6">
//             <label className="block font-medium mb-2">Title</label>
//             <input
//               type="text"
//               className="w-full p-2 border rounded"
//               value={form.title || ""}
//               onChange={(e) => handleChange("title", e.target.value)}
//             />
//           </div>

//           {/* Overview Title */}
//           <div className="mb-6">
//             <label className="block font-medium mb-2">Overview Title</label>
//             <input
//               type="text"
//               className="w-full p-2 border rounded"
//               value={form.overviewTitle || ""}
//               onChange={(e) => handleChange("overviewTitle", e.target.value)}
//             />
//           </div>

//           {/* Overview Points */}
//           <div className="mb-6">
//             <label className="block font-medium mb-2">Overview Points</label>
//             {(form.overviewPoints || []).map((point, i) => (
//               <div key={i} className="flex gap-2 mb-2">
//                 <input
//                   type="text"
//                   className="flex-1 p-2 border rounded"
//                   value={point || ""}
//                   onChange={(e) => handlePointChange(i, e.target.value)}
//                 />
//                 <button
//                   onClick={() => removePoint(i)}
//                   className="p-2 text-red-500"
//                 >
//                   <Trash2 size={18} />
//                 </button>
//               </div>
//             ))}
//             <button
//               onClick={addPoint}
//               className="flex items-center gap-1 text-blue-600 mt-2"
//             >
//               <Plus size={16} /> Add Point
//             </button>
//           </div>

//           {/* Strategy Title */}
//           <div className="mb-6">
//             <label className="block font-medium mb-2">Strategy Title</label>
//             <input
//               type="text"
//               className="w-full p-2 border rounded"
//               value={form.strategyTitle || ""}
//               onChange={(e) => handleChange("strategyTitle", e.target.value)}
//             />
//           </div>

//           {/* Strategy Subtitle */}
//           <div className="mb-6">
//             <label className="block font-medium mb-2">Strategy Subtitle</label>
//             <input
//               type="text"
//               className="w-full p-2 border rounded"
//               value={form.strategySubtitle || ""}
//               onChange={(e) => handleChange("strategySubtitle", e.target.value)}
//             />
//           </div>

//           {/* Strategy Content */}
//           <div className="mb-6">
//             <label className="block font-medium mb-2">Strategy Content</label>
//             <textarea
//               className="w-full p-2 border rounded h-48"
//               value={form.strategyContent || ""}
//               onChange={(e) => handleChange("strategyContent", e.target.value)}
//             />
//           </div>

//           {/* Closing Statement */}
//           <div className="mb-6">
//             <label className="block font-medium mb-2">Closing Statement</label>
//             <input
//               type="text"
//               className="w-full p-2 border rounded"
//               value={form.closingStatement || ""}
//               onChange={(e) => handleChange("closingStatement", e.target.value)}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminAbout;

// src/pages/about/AdminAbout.jsx
// src/pages/about/AdminAbout.jsx
// src/pages/about/AdminAbout.jsx
import React, { useState, useEffect } from "react";
import { Save, RefreshCw, Eye, Edit, ArrowLeft } from "lucide-react"; 
import { useNavigate } from "react-router-dom";
import axios from "../../axios"; // Import your configured axios instance
import AboutEditor from "./AboutEditor";
import AboutView from "./AboutView"; 
import { initialAboutData } from "./aboutData"; 

const AdminAbout = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(true);
  const [loading, setLoading] = useState(false);

  // 1. LOAD DATA FROM API (Database)
  const [aboutData, setAboutData] = useState(initialAboutData);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/about");
        if (response.data) {
          // Merge API data with default structure to prevent errors
          setAboutData({ ...initialAboutData, ...response.data });
        }
      } catch (error) {
        console.error("Error fetching about data:", error);
        // Fallback to initialData if DB is empty or error occurs
      }
    };
    fetchData();
  }, []);

  // 2. SAVE FUNCTION (Send to Database)
  const handleSave = async (newData) => {
    setLoading(true);
    try {
      // Send PUT request to your backend
      await axios.put("/about", newData);
      
      setAboutData(newData);
      alert("About Us page updated in Database successfully!");
      setIsEditing(false); // Switch to preview mode
    } catch (error) {
      console.error("Error saving data:", error);
      alert("Failed to save changes. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  // 3. RESET FUNCTION
  const handleReset = async () => {
    if(window.confirm("WARNING: This will reset the data in the database to defaults. Continue?")) {
        try {
            await axios.put("/about", initialAboutData);
            setAboutData(initialAboutData);
            alert("Restored to defaults.");
        } catch (error) {
            console.error("Error resetting data:", error);
            alert("Failed to reset.");
        }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* --- ADMIN TOOLBAR --- */}
        <div className="bg-white p-4 rounded-xl shadow-md mb-6 flex flex-wrap justify-between items-center gap-4 sticky top-4 z-50 border border-gray-200">
            
            <div className="flex items-center gap-4">
                <button onClick={() => navigate("/about")} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors" title="Back to Public View">
                    <ArrowLeft size={20} />
                </button>
                <h1 className="text-2xl font-bold text-gray-800">
                    {isEditing ? "Editing Mode" : "Preview Mode"}
                </h1>
            </div>

            <div className="flex gap-3">
               <button
                 onClick={() => setIsEditing(!isEditing)}
                 className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all text-white ${
                    isEditing 
                    ? "hover:shadow-md" 
                    : "hover:shadow-md"
                 }`}
                 style={{
                    backgroundColor: isEditing ? '#1f2937' : '#E53935'
                 }}
               >
                 {isEditing ? <><Eye size={18} /> Preview</> : <><Edit size={18} /> Edit</>}
               </button>

               <button
                  onClick={handleReset}
                  className="flex items-center gap-2 text-white px-4 py-2.5 rounded-lg transition-colors"
                  style={{ backgroundColor: '#000000' }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#333333'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#000000'}
               >
                  <RefreshCw size={18} /> Reset Defaults
               </button>
            </div>
        </div>

        {/* --- MAIN CONTENT AREA --- */}
        <div className="bg-white rounded-2xl shadow-sm min-h-[500px] overflow-hidden">
            {loading && <div className="text-center p-4 text-blue-600">Processing...</div>}
            
            {isEditing ? (
                <div className="p-2">
                    <AboutEditor 
                        key="editor" 
                        initialData={aboutData} 
                        onSave={handleSave} 
                        onCancel={() => navigate("/about")} 
                    />
                </div>
            ) : (
                <div className="relative">
                     <div className="text-white text-center py-2 text-sm font-bold border-b transition-colors" style={{ backgroundColor: '#E53935' }}>
                        You are viewing a preview. Click "Edit" above to make changes.
                    </div>
                    <AboutView data={aboutData} />
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default AdminAbout;