// src/pages/about/AboutEditor.jsx
import React, { useState, useEffect } from "react";
import { Save, X, Plus, Trash2 } from "lucide-react";

const AboutEditor = ({ initialData, onSave, onCancel }) => {
  // Initialize state. We use a fallback empty object to prevent crashes if initialData is null.
  const [formData, setFormData] = useState(initialData || {
    overviewTitle: "",
    overviewPoints: [],
    strategyTitle: "",
    strategySubtitle: "",
    strategyContent: "",
    closingStatement: ""
  });

  // Update local state if the prop changes (e.g. when data loads)
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  // Handle text inputs
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  // Handle the list of Overview Points
  const handlePointChange = (index, value) => {
    const newPoints = [...(formData.overviewPoints || [])]; // Safety check for array
    newPoints[index] = value;
    setFormData({ ...formData, overviewPoints: newPoints });
  };

  const addPoint = () => {
    setFormData({ ...formData, overviewPoints: [...(formData.overviewPoints || []), ""] });
  };

  const removePoint = (index) => {
    const newPoints = (formData.overviewPoints || []).filter((_, i) => i !== index);
    setFormData({ ...formData, overviewPoints: newPoints });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-200 my-8">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Edit About Page</h2>
        <button onClick={onCancel} className="text-gray-500 hover:text-red-500">
          <X size={24} />
        </button>
      </div>

      <div className="space-y-6">
        {/* Overview Section */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Company Overview Title</label>
          <input
            type="text"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
            // FIX: Add || "" here
            value={formData.overviewTitle || ""} 
            onChange={(e) => handleChange("overviewTitle", e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Overview Points</label>
          {(formData.overviewPoints || []).map((point, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <textarea
                className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                rows={2}
                // FIX: Add || "" here
                value={point || ""} 
                onChange={(e) => handlePointChange(index, e.target.value)}
              />
              <button 
                onClick={() => removePoint(index)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <button 
            onClick={addPoint}
            className="flex items-center gap-1 text-sm text-green-600 font-medium hover:underline mt-1"
          >
            <Plus size={16} /> Add New Point
          </button>
        </div>

        {/* Strategy Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Strategy Section Title</label>
                <input
                    type="text"
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                    // FIX: Add || "" here
                    value={formData.strategyTitle || ""}
                    onChange={(e) => handleChange("strategyTitle", e.target.value)}
                />
            </div>
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Strategy Subtitle</label>
                <input
                    type="text"
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
                    // FIX: Add || "" here
                    value={formData.strategySubtitle || ""}
                    onChange={(e) => handleChange("strategySubtitle", e.target.value)}
                />
            </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Strategy Content (Paragraphs)</label>
          <p className="text-xs text-gray-500 mb-2">Note: Double line breaks will appear as separate paragraphs.</p>
          <textarea
            className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none h-64"
            // FIX: Add || "" here
            value={formData.strategyContent || ""}
            onChange={(e) => handleChange("strategyContent", e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Closing Statement</label>
          <input
            type="text"
            className="w-full p-2 border rounded focus:ring-2 focus:ring-green-500 outline-none"
            // FIX: Add || "" here
            value={formData.closingStatement || ""}
            onChange={(e) => handleChange("closingStatement", e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-8 pt-4 border-t">
        <button 
          onClick={onCancel} 
          className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg flex items-center gap-2"
        >
          Cancel
        </button>
        <button 
          onClick={() => onSave(formData)} 
          className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
        >
          <Save size={18} /> Save Changes
        </button>
      </div>
    </div>
  );
};

export default AboutEditor;