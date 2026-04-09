
// import React, { useState } from 'react';
// import { X, Save, User, ShieldCheck, MapPin, Users, AlertCircle } from 'lucide-react';

// const InvestorAgreementForm = ({ isOpen, onClose, formData, handleInputChange, onSave, mode }) => {
//   // 1. Local state to track validation errors
//   const [errors, setErrors] = useState({});

//   if (!isOpen) return null;

//   // 2. Validation Function: Called when "Update PDF Data" is clicked
//   const validateAndSave = () => {
//     const newErrors = {};
//     let isValid = true;

//     // Validate Investor Aadhaar (Required & Must be 12 digits)
//     if (!formData.aadhaarNo) {
//       newErrors.aadhaarNo = "Investor Aadhaar is required.";
//       isValid = false;
//     } else if (formData.aadhaarNo.length !== 12) {
//       newErrors.aadhaarNo = "Investor Aadhaar must be exactly 12 digits.";
//       isValid = false;
//     }

//     // Validate Nominee Aadhaar (Only in individual mode, Required & Must be 12 digits)
//     if (mode === 'individual') {
//       if (!formData.nomineeAadhaarNo) {
//          // If you want it optional, remove this block. Currently set to Required per your request.
//          newErrors.nomineeAadhaarNo = "Nominee Aadhaar is required.";
//          isValid = false;
//       } else if (formData.nomineeAadhaarNo.length !== 12) {
//          newErrors.nomineeAadhaarNo = "Nominee Aadhaar must be exactly 12 digits.";
//          isValid = false;
//       }
//     }

//     setErrors(newErrors);

//     // 3. If Valid, proceed to Save
//     if (isValid) {
//       onSave();
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
//       <div className="bg-white dark:bg-gray-950 rounded-2xl shadow-2xl w-full max-w-2xl border border-gray-200 dark:border-gray-800 overflow-hidden animate-in fade-in zoom-in duration-200">
        
//         {/* Header */}
//         <div className="bg-primary/5 px-6 py-4 border-b flex justify-between items-center">
//           <div>
//             <h3 className="text-xl font-bold flex items-center gap-2">
//               <ShieldCheck className="w-5 h-5 text-primary" />
//               {mode === 'individual' ? 'Detailed Agreement Info' : 'Basic Agreement Info'}
//             </h3>
//             <p className="text-xs text-muted-foreground mt-1">Updates will reflect in the generated PDF documents</p>
//           </div>
//           <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
//             <X className="w-5 h-5" />
//           </button>
//         </div>

//         {/* Form Body */}
//         <div className="p-6 max-h-[70vh] overflow-y-auto">
//           <div className="space-y-6">
            
//             {/* SECTION 1: INVESTOR CORE */}
//             <div className="space-y-4">
//               <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
//                 <User className="w-4 h-4" /> Investor Identity
//               </div>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">S/o or W/o Name</label>
//                   <input type="text" name="fatherName" value={formData.fatherName} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" placeholder="Father/Spouse Name" />
//                 </div>
                
//                 {/* --- INVESTOR AADHAAR INPUT --- */}
//                 <div>
//                   <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">
//                     Investor Aadhaar <span className="text-red-500">*</span>
//                   </label>
//                   <input 
//                     type="text" 
//                     name="aadhaarNo" 
//                     value={formData.aadhaarNo} 
//                     onChange={(e) => {
//                       const val = e.target.value;
//                       // Only allow numbers and max 12 digits
//                       if (/^\d*$/.test(val) && val.length <= 12) {
//                         handleInputChange(e);
//                         // Clear error if typing
//                         if (errors.aadhaarNo) setErrors({...errors, aadhaarNo: null});
//                       }
//                     }}
//                     className={`w-full px-3 py-2 border rounded-md focus:ring-2 outline-none bg-transparent ${errors.aadhaarNo ? 'border-red-500 focus:ring-red-200' : 'focus:ring-primary'}`} 
//                     placeholder="0000 0000 0000" 
//                   />
//                   {/* Error Message */}
//                   {errors.aadhaarNo && (
//                     <div className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
//                         <AlertCircle className="w-3 h-3" /> {errors.aadhaarNo}
//                     </div>
//                   )}
//                 </div>
//                 {/* ----------------------------- */}

//                 <div className="md:col-span-2">
//                   <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Residential Address</label>
//                   <textarea name="address" value={formData.address} onChange={handleInputChange} rows="2" className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" placeholder="Complete address for agreement" />
//                 </div>
//               </div>
//             </div>

//             {/* SECTION 2: NOMINEE (Only in Individual Mode) */}
//             {mode === 'individual' && (
//               <div className="space-y-4 pt-4 border-t border-dashed animate-in slide-in-from-top-2">
//                 <div className="flex items-center gap-2 text-orange-600 font-bold text-sm uppercase tracking-wider">
//                   <Users className="w-4 h-4" /> Nominee Details
//                 </div>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                     <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Nominee Name</label>
//                     <input type="text" name="nomineeName" value={formData.nomineeName} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" />
//                   </div>
//                   <div>
//                     <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Relationship</label>
//                     <input type="text" name="nomineeRelationship" value={formData.nomineeRelationship} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" />
//                   </div>
                  
//                   {/* --- NOMINEE AADHAAR INPUT --- */}
//                   <div>
//                     <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">
//                         Nominee Aadhaar <span className="text-red-500">*</span>
//                     </label>
//                     <input 
//                         type="text" 
//                         name="nomineeAadhaarNo" 
//                         value={formData.nomineeAadhaarNo} 
//                         onChange={(e) => {
//                             const val = e.target.value;
//                             // Only allow numbers and max 12 digits
//                             if (/^\d*$/.test(val) && val.length <= 12) {
//                                 handleInputChange(e);
//                                 // Clear error if typing
//                                 if (errors.nomineeAadhaarNo) setErrors({...errors, nomineeAadhaarNo: null});
//                             }
//                         }}
//                         className={`w-full px-3 py-2 border rounded-md focus:ring-2 outline-none bg-transparent ${errors.nomineeAadhaarNo ? 'border-red-500 focus:ring-red-200' : 'focus:ring-primary'}`} 
//                     />
//                     {/* Error Message */}
//                     {errors.nomineeAadhaarNo && (
//                         <div className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
//                             <AlertCircle className="w-3 h-3" /> {errors.nomineeAadhaarNo}
//                         </div>
//                     )}
//                   </div>
//                   {/* ----------------------------- */}

//                   <div>
//                     <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Nominee Address</label>
//                     <input type="text" name="nomineeAddress" value={formData.nomineeAddress} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" />
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Footer */}
//         <div className="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-t flex justify-end gap-3">
//           <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors">Cancel</button>
          
//           {/* Change onClick from onSave to validateAndSave */}
//           <button onClick={validateAndSave} className="px-6 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg hover:shadow-primary/20 hover:bg-primary/90 transition-all">
//             <Save className="w-4 h-4" /> Update PDF Data
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InvestorAgreementForm;
import React, { useState } from 'react';
import { X, Save, User, ShieldCheck, MapPin, Users, AlertCircle } from 'lucide-react';

const InvestorAgreementForm = ({ isOpen, onClose, formData, handleInputChange, onSave, mode }) => {
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  // --- VALIDATION LOGIC ---
  const validateAndSave = () => {
    const newErrors = {};
    let isValid = true;

    // 1. Validate Investor Aadhaar (Optional, but must be 12 digits if entered)
    if (formData.aadhaarNo && formData.aadhaarNo.length !== 12) {
      newErrors.aadhaarNo = "Investor Aadhaar must be 12 digits.";
      isValid = false;
    }

    // 2. Validate Nominee Aadhaar (Optional, but must be 12 digits if entered)
    if (mode === 'individual') {
      if (formData.nomineeAadhaarNo && formData.nomineeAadhaarNo.length !== 12) {
         newErrors.nomineeAadhaarNo = "Nominee Aadhaar must be 12 digits.";
         isValid = false;
      }
    }

    setErrors(newErrors);

    // 3. If Valid, Save
    if (isValid) {
      onSave();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-950 rounded-2xl shadow-2xl w-full max-w-2xl border border-[#E53935] dark:border-[#E53935] overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-primary/5 px-6 py-4 border-b flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              {mode === 'individual' ? 'Detailed Agreement Info' : 'Basic Agreement Info'}
            </h3>
            <p className="text-xs text-muted-foreground mt-1">Updates will reflect in the generated PDF documents</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <div className="space-y-6">
            
            {/* SECTION 1: INVESTOR CORE */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
                <User className="w-4 h-4" /> Investor Identity
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">S/o or W/o Name</label>
                  <input type="text" name="fatherName" value={formData.fatherName} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" placeholder="Father/Spouse Name" />
                </div>
                
                {/* --- INVESTOR AADHAAR INPUT (Optional) --- */}
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">
                    Investor Aadhaar
                  </label>
                  <input 
                    type="text" 
                    name="aadhaarNo" 
                    value={formData.aadhaarNo} 
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*$/.test(val) && val.length <= 12) {
                        handleInputChange(e);
                        if (errors.aadhaarNo) setErrors({...errors, aadhaarNo: null});
                      }
                    }}
                    className={`w-full px-3 py-2 border rounded-md focus:ring-2 outline-none bg-transparent ${errors.aadhaarNo ? 'border-red-500 focus:ring-red-200' : 'focus:ring-primary'}`} 
                    placeholder="0000 0000 0000" 
                  />
                  {errors.aadhaarNo && (
                    <div className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
                        <AlertCircle className="w-3 h-3" /> {errors.aadhaarNo}
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Residential Address</label>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} rows="2" className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" placeholder="Complete address for agreement" />
                </div>
              </div>
            </div>

            {/* SECTION 2: NOMINEE (Only in Individual Mode) */}
            {mode === 'individual' && (
              <div className="space-y-4 pt-4 border-t border-dashed animate-in slide-in-from-top-2">
                <div className="flex items-center gap-2 text-orange-600 font-bold text-sm uppercase tracking-wider">
                  <Users className="w-4 h-4" /> Nominee Details
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Nominee Name</label>
                    <input type="text" name="nomineeName" value={formData.nomineeName} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Relationship</label>
                    <input type="text" name="nomineeRelationship" value={formData.nomineeRelationship} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" />
                  </div>
                  
                  {/* --- NOMINEE AADHAAR INPUT (Optional) --- */}
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">
                        Nominee Aadhaar
                    </label>
                    <input 
                        type="text" 
                        name="nomineeAadhaarNo" 
                        value={formData.nomineeAadhaarNo} 
                        onChange={(e) => {
                            const val = e.target.value;
                            if (/^\d*$/.test(val) && val.length <= 12) {
                                handleInputChange(e);
                                if (errors.nomineeAadhaarNo) setErrors({...errors, nomineeAadhaarNo: null});
                            }
                        }}
                        className={`w-full px-3 py-2 border rounded-md focus:ring-2 outline-none bg-transparent ${errors.nomineeAadhaarNo ? 'border-red-500 focus:ring-red-200' : 'focus:ring-primary'}`} 
                    />
                    {errors.nomineeAadhaarNo && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-red-500 font-medium">
                            <AlertCircle className="w-3 h-3" /> {errors.nomineeAadhaarNo}
                        </div>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase mb-1 block">Nominee Address</label>
                    <input type="text" name="nomineeAddress" value={formData.nomineeAddress} onChange={handleInputChange} className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary outline-none bg-transparent" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-900/50 px-6 py-4 border-t flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors">Cancel</button>
          <button onClick={validateAndSave} className="px-6 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg hover:shadow-primary/20 hover:bg-primary/90 transition-all">
            <Save className="w-4 h-4" /> Update PDF Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvestorAgreementForm;