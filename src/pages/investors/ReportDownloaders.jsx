import React from "react";
import * as XLSX from "xlsx"; // Requires: npm install xlsx
import { Download } from "lucide-react";

// If you have a specific CSS module, import it here. 
// Otherwise, I have added standard Tailwind classes below for safety.
// import styles from "./ReportDownloader.module.scss"; 

export default function ReportDownloader({ data, title = "Report", columns }) {

  const downloadExcel = () => {
    // 1. Filter out columns that don't have a data key (prevents "undefined" errors)
    // We look for accessorKey (modern React Table) OR id
    const exportableColumns = columns.filter(c => c.accessorKey || c.id);

    // 2. Format the data for Excel
    const formattedData = data.map((row) => {
      const rowData = {};

      exportableColumns.forEach((col) => {
        // Vital Fix: Check for accessorKey first to match your InvestorDetail columns
        const key = col.accessorKey || col.id;
        const headerName = col.header || key;
        
        if (!key) return; // Skip if no key found

        let value = row[key];

        // --- DATA CLEANING LOGIC ---

        // A. Handle Objects (e.g., investorId: { name: "..." })
        if (value && typeof value === 'object' && !Array.isArray(value)) {
          if (value.name) value = value.name;
          else if (value.year) value = value.year;
          else if (value.customId) value = value.customId;
          else if (value._id) value = value._id;
        }

        // B. Handle Dates (Convert ISO to DD/MM/YYYY)
        if (typeof key === 'string' && key.toLowerCase().includes('date') && value) {
           const d = new Date(value);
           if (!isNaN(d.getTime())) {
             value = d.toLocaleDateString('en-IN'); 
           }
        }

        // C. Handle Booleans (true -> "Yes")
        const booleanFields = ['reinvested', 'addToPrincipal', 'status', 'deductFromTotal'];
        if (booleanFields.includes(key) || typeof value === 'boolean') {
           const isTrue = value === true || value === "true" || value === "Yes" || value === 1;
           
           if (key === 'status') {
             value = isTrue ? 'PAID' : 'UNPAID';
           } else {
             value = isTrue ? 'Yes' : 'No';
           }
        }

        // D. Handle Arrays
        if (Array.isArray(value)) {
            value = value.join(", ");
        }

        // E. Handle Empty/Null
        if (value === null || value === undefined) {
          value = "-";
        }

        rowData[headerName] = value;
      });

      return rowData;
    });

    // 3. Create Workbook & Worksheet
    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();

    // Auto-set column width
    const wscols = exportableColumns.map(() => ({ wch: 20 }));
    worksheet['!cols'] = wscols;

    XLSX.utils.book_append_sheet(workbook, worksheet, "Report");

    // 4. Download File
    const cleanTitle = title.replace(/[^a-zA-Z0-9-_]/g, '_');
    const fileName = `${cleanTitle}_${new Date().toISOString().slice(0, 10)}.xlsx`;
    
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <button 
      onClick={downloadExcel}
      // Tailwind classes for styling (Blue button)
      className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
    > 
      <Download size={18} />
      <span>Download Report</span>
    </button>
  );
}