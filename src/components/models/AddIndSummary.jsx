// import React, { useState, useEffect } from "react";
// import { IndianRupee, TagIcon, X, CreditCard, DollarSign, CalendarDays, TrendingUp, FileText } from "lucide-react";
// import FormInput from "../ui/FormInput";
// import styles from "./AddModel.module.scss";
// import API from "../../axios";
// import { useData } from "../../context/DataContext";
// import DropdownSelect from "../ui/DropdownSelect";
// import DateSelect from "../ui/DateSelect";

// function AddIndSummary({ isOpen, onClose, editIndSummary, prefillIndSummary, onEdit, onSubmit }) {
//   const emptyForm = {
//     yearSummaryId: "",
//     investorId: "",
//     investId: "",
//     transactionId: "",
//     date: null,
//     amount: "",
//     agreementDate: null,
//     lockinYears: "",
//     maturityDate: null,
//     shareRatio: "",
//     currentYearReturns: "",
//     previousYearDueProfit: "",
//     consolidatedProfit: 0,
//     returnsOnInvestment: "0.00",
//     description: "",
//     action: "",
//     paymentStatus: "",
//     reinvested: false,
//     reinvestedAmount: "",
//     reinvestedDescription: "",
//     addToPrincipal: false, 
//     status: false,
//     paidInvestmentAmount: "",
//     paidInvestmentDate: null, 
//     paidReturnsAmount: "",
//     paidReturnsDate: null,
//     paidAccountNumber: "",
//     paidTransactionId: "",
//     deductFromTotal: true,
//     showOnDashboard: true,
//   };

//   const [formData, setFormData] = useState(emptyForm);
//   const { investorContext, summaryContext } = useData();
//   const [btnLoading, setBtnLoading] = useState(false);
//   const [fySummaryOptions, setFySummaryOptions] = useState([]);
//   const [investorOptions, setInvestorOptions] = useState([]);

//   const currReturns = parseFloat(formData.currentYearReturns) || 0;
//   const prevDue = parseFloat(formData.previousYearDueProfit) || 0;
//   const calculatedConsolidated = currReturns + prevDue;

//   const investedAmount = parseFloat(formData.amount) || 0;
//   const calculatedROI = investedAmount > 0 ? ((currReturns / investedAmount) * 100).toFixed(2) : "0.00";

//   const paidInv = (formData.status && formData.deductFromTotal) ? (parseFloat(formData.paidInvestmentAmount) || 0) : 0;
//   const paidRet = (formData.status && formData.deductFromTotal) ? (parseFloat(formData.paidReturnsAmount) || 0) : 0;

//   const remainingInvestment = Math.max(0, investedAmount - paidInv);
//   const remainingReturns = Math.max(0, calculatedConsolidated - paidRet);

//   useEffect(() => {
//     setFySummaryOptions(summaryContext.map((s) => ({ value: s._id, label: s.year })));
//     setInvestorOptions(investorContext.map((inv) => ({ value: inv._id, label: inv.name })));
//   }, [summaryContext, investorContext]);

//   useEffect(() => {
//     if (editIndSummary) {
//       setFormData({
//         ...editIndSummary,
//         transactionId: editIndSummary.transactionId || "",
//         accountNumber: editIndSummary.accountNumber || "",
//         yearSummaryId: editIndSummary?.yearSummaryId?._id || editIndSummary?.yearSummaryId || "",
//         investorId: editIndSummary?.investorId?._id || editIndSummary?.investorId || "",
//         date: editIndSummary.date ? new Date(editIndSummary.date) : null,
//         agreementDate: editIndSummary.agreementDate ? new Date(editIndSummary.agreementDate) : null,
//         maturityDate: editIndSummary.maturityDate ? new Date(editIndSummary.maturityDate) : null,
//         paidInvestmentDate: editIndSummary.paidInvestmentDate ? new Date(editIndSummary.paidInvestmentDate) : null,
//         paidReturnsDate: editIndSummary.paidReturnsDate ? new Date(editIndSummary.paidReturnsDate) : null,
//         paidTransactionId: editIndSummary.paidTransactionId || "",
//         paidAccountNumber: editIndSummary.paidAccountNumber || "",
//       });
//     } else if (prefillIndSummary) {
//       const { _id, __v, createdAt, updatedAt, customId, ...cleanPrefillData } = prefillIndSummary;
//       setFormData({
//         ...emptyForm, 
//         ...cleanPrefillData,
//         yearSummaryId: cleanPrefillData?.yearSummaryId?._id || cleanPrefillData?.yearSummaryId || "",
//         investorId: cleanPrefillData?.investorId?._id || cleanPrefillData?.investorId || "",
//         date: new Date(), 
//         currentYearReturns: "",
//         previousYearDueProfit: "",
//         transactionId: "",
//         paymentStatus: "",
//         action: "", 
//         description: "", 
//         accountNumber: "",
//         status: false,
//         paidInvestmentAmount: "",
//         paidReturnsAmount: "",
//         paidInvestmentDate: null,
//         paidReturnsDate: null,
//         agreementDate: cleanPrefillData.agreementDate ? new Date(cleanPrefillData.agreementDate) : null,
//         maturityDate: cleanPrefillData.maturityDate ? new Date(cleanPrefillData.maturityDate) : null,
//         reinvested: true, 
//       });
//     } else {
//       setFormData(emptyForm);
//     }
//   }, [editIndSummary, prefillIndSummary, isOpen]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (btnLoading) return;
//     setBtnLoading(true);

//     const formatDate = (date) => (date instanceof Date && !isNaN(date)) ? date.toLocaleDateString('en-CA') : null;

//     let payload = {
//       ...formData,
//       consolidatedProfit: calculatedConsolidated,
//       returnsOnInvestment: calculatedROI,
//       date: formatDate(formData.date),
//       agreementDate: formatDate(formData.agreementDate),
//       maturityDate: formatDate(formData.maturityDate),
//       paidInvestmentDate: formatDate(formData.paidInvestmentDate),
//       paidReturnsDate: formatDate(formData.paidReturnsDate),
//     };

//     try {
//       if (editIndSummary) {
//         const res = await API.put(`/individualSummary/${editIndSummary._id}`, payload);
//         onEdit?.(res.data.individualSummary);
//       } else {
//         delete payload._id;
//         delete payload.__v;
//         delete payload.createdAt;
//         delete payload.updatedAt;
//         delete payload.customId;
//         const res = await API.post("/individualSummary", payload);
//         onSubmit?.(res.data.individualSummary);
//       }
//       onClose();
//       setFormData(emptyForm);
//     } catch (error) {
//       console.error("Submission Error:", error?.response?.data || error.message);
//       alert(error?.response?.data?.message || "Failed to submit. Please check your data.");
//     } finally {
//       setBtnLoading(false);
//     }
//   };

//   if (!isOpen) return null;

//   return (
//     <div className={styles.overlay}>
//       <div className={styles.modal} style={{ maxWidth: '800px' }}>
//         <div className={styles.header}>
//           <h2>{editIndSummary ? "Edit Individual Summary" : prefillIndSummary ? "Re-Invest Summary" : "Add New Individual Summary"}</h2>
//           <button onClick={onClose} className={styles.closeButton}><X size={20} /></button>
//         </div>

//         <form onSubmit={handleSubmit} className={styles.form}>
//           <div className={styles.formGrid}>
//             {/* Section 1: Core Details */}
//             <div style={{ gridColumn: '1 / -1', marginTop: '10px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
//               <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
//                 <TagIcon size={14}/> Core Investment Details
//               </h3>
//             </div>

//             <DropdownSelect label="Investor Name *" options={investorOptions} value={formData.investorId} onChange={(v) => setFormData({ ...formData, investorId: v })} searchable required />
//             <DropdownSelect label="Financial Year *" options={fySummaryOptions} value={formData.yearSummaryId} onChange={(v) => setFormData({ ...formData, yearSummaryId: v })} required />
//             <FormInput label="Investment ID" value={formData.investId} onChange={(v) => setFormData({ ...formData, investId: v })} icon={<TagIcon size={16} />} />
            
//             <FormInput label="Invested Amount" type="number" value={formData.amount} onChange={(v) => setFormData({ ...formData, amount: v })} icon={<IndianRupee size={16} />} required />
           
//             <FormInput 
//               label="Investment Transaction ID / Ref Number" 
//               value={formData.transactionId} 
//               onChange={(v) => setFormData({ ...formData, transactionId: v })} 
//               icon={<TagIcon size={16} />} 
//               placeholder="e.g. UTR12345678"
//             />

//             <FormInput 
//               label="Investment Paid Account Number" 
//               type="text"
//               value={formData.accountNumber} 
//               onChange={(v) => setFormData({ ...formData, accountNumber: v })} 
//               icon={<CreditCard size={16} />} 
//               placeholder="e.g. 1234567890"
//             />
//             <DropdownSelect 
//               label="Show to the Dashboard" 
//               options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
//               value={formData.showOnDashboard} 
//               onChange={(v) => setFormData({ ...formData, showOnDashboard: v })} 
//             />

//             {/* Section 2: Timeline & Returns */}
//             <div style={{ gridColumn: '1 / -1', marginTop: '15px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
//               <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
//                 <CalendarDays size={14}/> Timeline & Returns
//               </h3>
//             </div>

//             <DateSelect label="Investment Date" value={formData.date} onChange={(v) => setFormData({ ...formData, date: v })} />
//             <DateSelect label="Agreement Date" value={formData.agreementDate} onChange={(v) => setFormData({ ...formData, agreementDate: v })} />
//             <DateSelect label="Maturity Date" value={formData.maturityDate} onChange={(v) => setFormData({ ...formData, maturityDate: v })} />
//             <FormInput label="Lock-in Years" type="number" value={formData.lockinYears} onChange={(v) => setFormData({ ...formData, lockinYears: v })} />
            
//             <FormInput label="Share Ratio (%)" type="number" value={formData.shareRatio} onChange={(v) => setFormData({ ...formData, shareRatio: v })} step="0.01" />
//             <FormInput label="Current Year Returns" type="number" value={formData.currentYearReturns} onChange={(v) => setFormData({ ...formData, currentYearReturns: v })} icon={<IndianRupee size={16} />} />
//             <FormInput label="Previous Year Due Profit" type="number" value={formData.previousYearDueProfit} onChange={(v) => setFormData({ ...formData, previousYearDueProfit: v })} icon={<IndianRupee size={16} />} />
            
//             <div style={{ background: '#f8f9fa', padding: '5px', borderRadius: '6px' }}>
//               <FormInput label="Consolidated Profit (Auto)" type="number" value={calculatedConsolidated} disabled icon={<IndianRupee size={16} />} />
//             </div>
//             <div style={{ background: '#f8f9fa', padding: '5px', borderRadius: '6px' }}>
//               <FormInput label="Returns on Investment (Auto)" type="text" value={`${calculatedROI}%`} disabled />
//             </div>

//             {/* Section 3: Reinvestment */}
//             <div style={{ gridColumn: '1 / -1', marginTop: '15px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
//               <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
//                 <TrendingUp size={14}/> Reinvestment Data
//               </h3>
//             </div>

//             <DropdownSelect 
//               label="Is Reinvested?" 
//               options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
//               value={formData.reinvested} 
//               onChange={(v) => setFormData({ ...formData, reinvested: v })} 
//             />

//             {formData.reinvested === true && (
//               <>
//                 <DropdownSelect 
//                   label="Add to Principal?" 
//                   options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
//                   value={formData.addToPrincipal} 
//                   onChange={(v) => setFormData({ ...formData, addToPrincipal: v })} 
//                 />
//                 <FormInput label="Reinvested Amount" type="number" value={formData.reinvestedAmount} onChange={(v) => setFormData({ ...formData, reinvestedAmount: v })} icon={<DollarSign size={16} />} />
//                 <FormInput label="Reinvestment Description" value={formData.reinvestedDescription} onChange={(v) => setFormData({ ...formData, reinvestedDescription: v })} />
//               </>
//             )}

//             {/* Section 4: Payment Status */}
//             <div style={{ gridColumn: '1 / -1', marginTop: '15px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
//               <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
//                 <CreditCard size={14}/> Settlement / Payment Status
//               </h3>
//             </div>

//             <DropdownSelect 
//               label="Has Payment Been Made?" 
//               options={[{ value: true, label: "Paid" }, { value: false, label: "Unpaid" }]} 
//               value={formData.status} 
//               onChange={(v) => setFormData({ ...formData, status: v })} 
//             />

//             {formData.status === true && (
//               <>
//                 <DropdownSelect 
//                   label="Deduct from Total?" 
//                   options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
//                   value={formData.deductFromTotal} 
//                   onChange={(v) => setFormData({ ...formData, deductFromTotal: v })} 
//                 />
//                 <FormInput 
//                   label="Paid Transaction ID / Ref Number" 
//                   value={formData.paidTransactionId} 
//                   onChange={(v) => setFormData({ ...formData, paidTransactionId: v })} 
//                   icon={<TagIcon size={16} />} 
//                   placeholder="e.g. UTR12345678"
//                 />
//                 <FormInput 
//                   label="Paid Account Number" 
//                   type="text"
//                   value={formData.paidAccountNumber} 
//                   onChange={(v) => setFormData({ ...formData, paidAccountNumber: v })} 
//                   icon={<CreditCard size={16} />} 
//                   placeholder="e.g. 1234567890"
//                 />
//                 <div style={{ gridColumn: '1 / -1' }}></div>
//                 <FormInput label="Paid Investment Amount" type="number" value={formData.paidInvestmentAmount} onChange={(v) => setFormData({ ...formData, paidInvestmentAmount: v })} icon={<CreditCard size={16} />} />
//                 <DateSelect label="Paid Investment Date" value={formData.paidInvestmentDate} onChange={(v) => setFormData({ ...formData, paidInvestmentDate: v })} />
//                 <FormInput label="Paid Returns Amount" type="number" value={formData.paidReturnsAmount} onChange={(v) => setFormData({ ...formData, paidReturnsAmount: v })} icon={<CreditCard size={16} />} />
//                 <DateSelect label="Paid Returns Date" value={formData.paidReturnsDate} onChange={(v) => setFormData({ ...formData, paidReturnsDate: v })} />
//               </>
//             )}

//             <div style={{ gridColumn: '1 / -1', marginTop: '15px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
//               <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
//                 <FileText size={14}/> Notes & Additional Details
//               </h3>
//             </div>

//             <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
//               <FormInput 
//                 label="Payment Status Note" 
//                 value={formData.paymentStatus} 
//                 onChange={(v) => setFormData({ ...formData, paymentStatus: v })} 
//                 multiline 
//                 rows={4} 
//                 placeholder="Details about the payment..."
//               />
//               <FormInput 
//                 label="Action Taken" 
//                 value={formData.action} 
//                 onChange={(v) => setFormData({ ...formData, action: v })} 
//                 multiline 
//                 rows={4} 
//                 placeholder="Describe actions taken..."
//               />
//             </div>
            
//             <div style={{ gridColumn: '1 / -1' }}>
//               <FormInput 
//                 label="General Description" 
//                 value={formData.description} 
//                 onChange={(v) => setFormData({ ...formData, description: v })} 
//                 multiline 
//                 rows={5} 
//                 placeholder="Write a detailed paragraph description here..."
//               />
//             </div>

//             <div className={styles.remainingSection} style={{ gridColumn: '1 / -1', padding: '15px', background: '#f0f7ff', borderRadius: '8px', border: '1px solid #E53935', marginTop: '10px' }}>
//                 <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#0056b3' }}>Live Balance Summary</h4>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '500' }}>
//                   <p style={{ margin: 0 }}>Remaining Investment: <span style={{color: '#333'}}>₹{remainingInvestment.toLocaleString('en-IN')}</span></p>
//                   <p style={{ margin: 0 }}>Remaining Returns: <span style={{color: '#333'}}>₹{remainingReturns.toLocaleString('en-IN')}</span></p>
//                 </div>
//             </div>

//           </div>

//           <div className={styles.actions} style={{ marginTop: '25px', paddingTop: '15px', borderTop: '1px solid #E53935' }}>
//             <button type="button" onClick={onClose} className={styles.cancelButton}>Cancel</button>
//             <button type="submit" disabled={btnLoading} className={styles.submitButton}>
//               {btnLoading ? "Processing..." : editIndSummary ? "Update Summary" : prefillIndSummary ? "Submit Re-Investment" : "Add Summary"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default AddIndSummary;
import React, { useState, useEffect } from "react";
import { IndianRupee, TagIcon, X, CreditCard, DollarSign, CalendarDays, TrendingUp, FileText } from "lucide-react";
import FormInput from "../ui/FormInput";
import styles from "./AddModel.module.scss";
// API import removed because the parent component handles the database saving now!
import { useData } from "../../context/DataContext";
import DropdownSelect from "../ui/DropdownSelect";
import DateSelect from "../ui/DateSelect";

function AddIndSummary({ isOpen, onClose, editIndSummary, prefillIndSummary, onEdit, onSubmit }) {
  const emptyForm = {
    yearSummaryId: "",
    investorId: "",
    investId: "",
    transactionId: "",
    date: null,
    amount: "",
    agreementDate: null,
    lockinYears: "",
    maturityDate: null,
    shareRatio: "",
    currentYearReturns: "",
    previousYearDueProfit: "",
    consolidatedProfit: 0,
    returnsOnInvestment: "0.00",
    description: "",
    action: "",
    paymentStatus: "",
    reinvested: false,
    reinvestedAmount: "",
    reinvestedDescription: "",
    addToPrincipal: false, 
    status: false,
    paidInvestmentAmount: "",
    paidInvestmentDate: null, 
    paidReturnsAmount: "",
    paidReturnsDate: null,
    paidAccountNumber: "",
    paidTransactionId: "",
    deductFromTotal: true,
    showOnDashboard: true,
  };

  const [formData, setFormData] = useState(emptyForm);
  const { investorContext, summaryContext } = useData();
  const [btnLoading, setBtnLoading] = useState(false);
  const [fySummaryOptions, setFySummaryOptions] = useState([]);
  const [investorOptions, setInvestorOptions] = useState([]);

  const currReturns = parseFloat(formData.currentYearReturns) || 0;
  const prevDue = parseFloat(formData.previousYearDueProfit) || 0;
  const calculatedConsolidated = currReturns + prevDue;

  const investedAmount = parseFloat(formData.amount) || 0;
  const calculatedROI = investedAmount > 0 ? ((currReturns / investedAmount) * 100).toFixed(2) : "0.00";

  const paidInv = (formData.status && formData.deductFromTotal) ? (parseFloat(formData.paidInvestmentAmount) || 0) : 0;
  const paidRet = (formData.status && formData.deductFromTotal) ? (parseFloat(formData.paidReturnsAmount) || 0) : 0;

  const remainingInvestment = Math.max(0, investedAmount - paidInv);
  const remainingReturns = Math.max(0, calculatedConsolidated - paidRet);

  useEffect(() => {
    setFySummaryOptions(summaryContext.map((s) => ({ value: s._id, label: s.year })));
    setInvestorOptions(investorContext.map((inv) => ({ value: inv._id, label: inv.name })));
  }, [summaryContext, investorContext]);

  useEffect(() => {
    if (editIndSummary) {
      setFormData({
        ...editIndSummary,
        transactionId: editIndSummary.transactionId || "",
        accountNumber: editIndSummary.accountNumber || "",
        yearSummaryId: editIndSummary?.yearSummaryId?._id || editIndSummary?.yearSummaryId || "",
        investorId: editIndSummary?.investorId?._id || editIndSummary?.investorId || "",
        date: editIndSummary.date ? new Date(editIndSummary.date) : null,
        agreementDate: editIndSummary.agreementDate ? new Date(editIndSummary.agreementDate) : null,
        maturityDate: editIndSummary.maturityDate ? new Date(editIndSummary.maturityDate) : null,
        paidInvestmentDate: editIndSummary.paidInvestmentDate ? new Date(editIndSummary.paidInvestmentDate) : null,
        paidReturnsDate: editIndSummary.paidReturnsDate ? new Date(editIndSummary.paidReturnsDate) : null,
        paidTransactionId: editIndSummary.paidTransactionId || "",
        paidAccountNumber: editIndSummary.paidAccountNumber || "",
      });
    } else if (prefillIndSummary) {
      const { _id, __v, createdAt, updatedAt, customId, ...cleanPrefillData } = prefillIndSummary;
      setFormData({
        ...emptyForm, 
        ...cleanPrefillData,
        yearSummaryId: cleanPrefillData?.yearSummaryId?._id || cleanPrefillData?.yearSummaryId || "",
        investorId: cleanPrefillData?.investorId?._id || cleanPrefillData?.investorId || "",
        date: new Date(), 
        currentYearReturns: "",
        previousYearDueProfit: "",
        transactionId: "",
        paymentStatus: "",
        action: "", 
        description: "", 
        accountNumber: "",
        status: false,
        paidInvestmentAmount: "",
        paidReturnsAmount: "",
        paidInvestmentDate: null,
        paidReturnsDate: null,
        agreementDate: cleanPrefillData.agreementDate ? new Date(cleanPrefillData.agreementDate) : null,
        maturityDate: cleanPrefillData.maturityDate ? new Date(cleanPrefillData.maturityDate) : null,
        reinvested: true, 
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editIndSummary, prefillIndSummary, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (btnLoading) return;
    setBtnLoading(true);

    const formatDate = (date) => (date instanceof Date && !isNaN(date)) ? date.toLocaleDateString('en-CA') : null;

    let payload = {
      ...formData,
      consolidatedProfit: calculatedConsolidated,
      returnsOnInvestment: calculatedROI,
      date: formatDate(formData.date),
      agreementDate: formatDate(formData.agreementDate),
      maturityDate: formatDate(formData.maturityDate),
      paidInvestmentDate: formatDate(formData.paidInvestmentDate),
      paidReturnsDate: formatDate(formData.paidReturnsDate),
    };

    try {
      if (editIndSummary) {
        // 🔥 FIX: We removed API.put. Let the parent component handle the save!
        await onEdit?.(payload);
      } else {
        // 🔥 FIX: We removed API.post. Let the parent component handle the save!
        delete payload._id;
        delete payload.__v;
        delete payload.createdAt;
        delete payload.updatedAt;
        delete payload.customId;
        await onSubmit?.(payload);
      }
      onClose();
      setFormData(emptyForm);
    } catch (error) {
      console.error("Submission Error:", error?.response?.data || error.message);
      alert(error?.response?.data?.message || "Failed to submit. Please check your data.");
    } finally {
      setBtnLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} style={{ maxWidth: '800px' }}>
        <div className={styles.header}>
          <h2>{editIndSummary ? "Edit Individual Summary" : prefillIndSummary ? "Re-Invest Summary" : "Add New Individual Summary"}</h2>
          <button onClick={onClose} className={styles.closeButton}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            {/* Section 1: Core Details */}
            <div style={{ gridColumn: '1 / -1', marginTop: '10px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
              <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
                <TagIcon size={14}/> Core Investment Details
              </h3>
            </div>

            <DropdownSelect label="Investor Name *" options={investorOptions} value={formData.investorId} onChange={(v) => setFormData({ ...formData, investorId: v })} searchable required />
            <DropdownSelect label="Financial Year *" options={fySummaryOptions} value={formData.yearSummaryId} onChange={(v) => setFormData({ ...formData, yearSummaryId: v })} required />
            <FormInput label="Investment ID" value={formData.investId} onChange={(v) => setFormData({ ...formData, investId: v })} icon={<TagIcon size={16} />} />
            
            <FormInput label="Invested Amount" type="number" value={formData.amount} onChange={(v) => setFormData({ ...formData, amount: v })} icon={<IndianRupee size={16} />} required />
           
            <FormInput 
              label="Investment Transaction ID / Ref Number" 
              value={formData.transactionId} 
              onChange={(v) => setFormData({ ...formData, transactionId: v })} 
              icon={<TagIcon size={16} />} 
              placeholder="e.g. UTR12345678"
            />

            <FormInput 
              label="Investment Paid Account Number" 
              type="text"
              value={formData.accountNumber} 
              onChange={(v) => setFormData({ ...formData, accountNumber: v })} 
              icon={<CreditCard size={16} />} 
              placeholder="e.g. 1234567890"
            />
            <DropdownSelect 
              label="Show to the Dashboard" 
              options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
              value={formData.showOnDashboard} 
              onChange={(v) => setFormData({ ...formData, showOnDashboard: v })} 
            />

            {/* Section 2: Timeline & Returns */}
            <div style={{ gridColumn: '1 / -1', marginTop: '15px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
              <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
                <CalendarDays size={14}/> Timeline & Returns
              </h3>
            </div>

            <DateSelect label="Investment Date" value={formData.date} onChange={(v) => setFormData({ ...formData, date: v })} />
            <DateSelect label="Agreement Date" value={formData.agreementDate} onChange={(v) => setFormData({ ...formData, agreementDate: v })} />
            <DateSelect label="Maturity Date" value={formData.maturityDate} onChange={(v) => setFormData({ ...formData, maturityDate: v })} />
            <FormInput label="Lock-in Years" type="number" value={formData.lockinYears} onChange={(v) => setFormData({ ...formData, lockinYears: v })} />
            
            <FormInput label="Share Ratio (%)" type="number" value={formData.shareRatio} onChange={(v) => setFormData({ ...formData, shareRatio: v })} step="0.01" />
            <FormInput label="Current Year Returns" type="number" value={formData.currentYearReturns} onChange={(v) => setFormData({ ...formData, currentYearReturns: v })} icon={<IndianRupee size={16} />} />
            <FormInput label="Previous Year Due Profit" type="number" value={formData.previousYearDueProfit} onChange={(v) => setFormData({ ...formData, previousYearDueProfit: v })} icon={<IndianRupee size={16} />} />
            
            <div style={{ background: '#f8f9fa', padding: '5px', borderRadius: '6px' }}>
              <FormInput label="Consolidated Profit (Auto)" type="number" value={calculatedConsolidated} disabled icon={<IndianRupee size={16} />} />
            </div>
            <div style={{ background: '#f8f9fa', padding: '5px', borderRadius: '6px' }}>
              <FormInput label="Returns on Investment (Auto)" type="text" value={`${calculatedROI}%`} disabled />
            </div>

            {/* Section 3: Reinvestment */}
            <div style={{ gridColumn: '1 / -1', marginTop: '15px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
              <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
                <TrendingUp size={14}/> Reinvestment Data
              </h3>
            </div>

            <DropdownSelect 
              label="Is Reinvested?" 
              options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
              value={formData.reinvested} 
              onChange={(v) => setFormData({ ...formData, reinvested: v })} 
            />

            {formData.reinvested === true && (
              <>
                <DropdownSelect 
                  label="Add to Principal?" 
                  options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
                  value={formData.addToPrincipal} 
                  onChange={(v) => setFormData({ ...formData, addToPrincipal: v })} 
                />
                <FormInput label="Reinvested Amount" type="number" value={formData.reinvestedAmount} onChange={(v) => setFormData({ ...formData, reinvestedAmount: v })} icon={<DollarSign size={16} />} />
                <FormInput label="Reinvestment Description" value={formData.reinvestedDescription} onChange={(v) => setFormData({ ...formData, reinvestedDescription: v })} />
              </>
            )}

            {/* Section 4: Payment Status */}
            <div style={{ gridColumn: '1 / -1', marginTop: '15px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
              <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
                <CreditCard size={14}/> Settlement / Payment Status
              </h3>
            </div>

            <DropdownSelect 
              label="Has Payment Been Made?" 
              options={[{ value: true, label: "Paid" }, { value: false, label: "Unpaid" }]} 
              value={formData.status} 
              onChange={(v) => setFormData({ ...formData, status: v })} 
            />

            {formData.status === true && (
              <>
                <DropdownSelect 
                  label="Deduct from Total?" 
                  options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
                  value={formData.deductFromTotal} 
                  onChange={(v) => setFormData({ ...formData, deductFromTotal: v })} 
                />
                <FormInput 
                  label="Paid Transaction ID / Ref Number" 
                  value={formData.paidTransactionId} 
                  onChange={(v) => setFormData({ ...formData, paidTransactionId: v })} 
                  icon={<TagIcon size={16} />} 
                  placeholder="e.g. UTR12345678"
                />
                <FormInput 
                  label="Paid Account Number" 
                  type="text"
                  value={formData.paidAccountNumber} 
                  onChange={(v) => setFormData({ ...formData, paidAccountNumber: v })} 
                  icon={<CreditCard size={16} />} 
                  placeholder="e.g. 1234567890"
                />
                <div style={{ gridColumn: '1 / -1' }}></div>
                <FormInput label="Paid Investment Amount" type="number" value={formData.paidInvestmentAmount} onChange={(v) => setFormData({ ...formData, paidInvestmentAmount: v })} icon={<CreditCard size={16} />} />
                <DateSelect label="Paid Investment Date" value={formData.paidInvestmentDate} onChange={(v) => setFormData({ ...formData, paidInvestmentDate: v })} />
                <FormInput label="Paid Returns Amount" type="number" value={formData.paidReturnsAmount} onChange={(v) => setFormData({ ...formData, paidReturnsAmount: v })} icon={<CreditCard size={16} />} />
                <DateSelect label="Paid Returns Date" value={formData.paidReturnsDate} onChange={(v) => setFormData({ ...formData, paidReturnsDate: v })} />
              </>
            )}

            <div style={{ gridColumn: '1 / -1', marginTop: '15px', borderBottom: '1px solid #E53935', paddingBottom: '5px' }}>
              <h3 style={{ fontSize: '14px', color: '#666', display: 'flex', alignItems: 'center', gap: '5px', margin: 0 }}>
                <FileText size={14}/> Notes & Additional Details
              </h3>
            </div>

            <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <FormInput 
                label="Payment Status Note" 
                value={formData.paymentStatus} 
                onChange={(v) => setFormData({ ...formData, paymentStatus: v })} 
                multiline 
                rows={4} 
                placeholder="Details about the payment..."
              />
              <FormInput 
                label="Action Taken" 
                value={formData.action} 
                onChange={(v) => setFormData({ ...formData, action: v })} 
                multiline 
                rows={4} 
                placeholder="Describe actions taken..."
              />
            </div>
            
            <div style={{ gridColumn: '1 / -1' }}>
              <FormInput 
                label="General Description" 
                value={formData.description} 
                onChange={(v) => setFormData({ ...formData, description: v })} 
                multiline 
                rows={5} 
                placeholder="Write a detailed paragraph description here..."
              />
            </div>

            <div className={styles.remainingSection} style={{ gridColumn: '1 / -1', padding: '15px', background: '#f0f7ff', borderRadius: '8px', border: '1px solid #E53935', marginTop: '10px' }}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#0056b3' }}>Live Balance Summary</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '500' }}>
                  <p style={{ margin: 0 }}>Remaining Investment: <span style={{color: '#333'}}>₹{remainingInvestment.toLocaleString('en-IN')}</span></p>
                  <p style={{ margin: 0 }}>Remaining Returns: <span style={{color: '#333'}}>₹{remainingReturns.toLocaleString('en-IN')}</span></p>
                </div>
            </div>

          </div>

          <div className={styles.actions} style={{ marginTop: '25px', paddingTop: '15px', borderTop: '1px solid #E53935' }}>
            <button type="button" onClick={onClose} className={styles.cancelButton}>Cancel</button>
            <button type="submit" disabled={btnLoading} className={styles.submitButton}>
              {btnLoading ? "Processing..." : editIndSummary ? "Update Summary" : prefillIndSummary ? "Submit Re-Investment" : "Add Summary"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIndSummary;