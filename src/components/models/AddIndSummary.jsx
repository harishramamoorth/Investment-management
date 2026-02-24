import React, { useState, useEffect } from "react";
import { IndianRupee, TagIcon, X, CreditCard, DollarSign } from "lucide-react";
import FormInput from "../ui/FormInput";
import styles from "./AddModel.module.scss";
import API from "../../axios";
import { useData } from "../../context/DataContext";
import DropdownSelect from "../ui/DropdownSelect";
import DateSelect from "../ui/DateSelect";

function AddIndSummary({ isOpen, onClose, editIndSummary, onEdit, onSubmit }) {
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
    deductFromTotal: true,
    showOnDashboard: true,
  };

  const [formData, setFormData] = useState(emptyForm);
  const { investorContext, summaryContext } = useData();
  const [btnLoading, setBtnLoading] = useState(false);
  const [fySummaryOptions, setFySummaryOptions] = useState([]);
  const [investorOptions, setInvestorOptions] = useState([]);

  // ----------- Sync Calculations (Calculates on every change) -------------
  // We calculate these derived values during render rather than extra useEffects 
  // to keep the UI in perfect sync.
  const currReturns = parseFloat(formData.currentYearReturns) || 0;
  const prevDue = parseFloat(formData.previousYearDueProfit) || 0;
  const calculatedConsolidated = currReturns + prevDue;

  const investedAmount = parseFloat(formData.amount) || 0;
  const calculatedROI = investedAmount > 0 ? ((currReturns / investedAmount) * 100).toFixed(2) : "0.00";

  const paidInv = (formData.status && formData.deductFromTotal) ? (parseFloat(formData.paidInvestmentAmount) || 0) : 0;
  const paidRet = (formData.status && formData.deductFromTotal) ? (parseFloat(formData.paidReturnsAmount) || 0) : 0;

  const remainingInvestment = Math.max(0, investedAmount - paidInv);
  const remainingReturns = Math.max(0, calculatedConsolidated - paidRet);

  // -------- Load dropdown options --------
  useEffect(() => {
    setFySummaryOptions(summaryContext.map((s) => ({ value: s._id, label: s.year })));
    setInvestorOptions(investorContext.map((inv) => ({ value: inv._id, label: inv.name })));
  }, [summaryContext, investorContext]);

  // -------- Load edit data --------
  useEffect(() => {
    if (!editIndSummary) {
      setFormData(emptyForm);
      return;
    }
    setFormData({
      ...editIndSummary,
      transactionId: editIndSummary.transactionId || "",
      yearSummaryId: editIndSummary?.yearSummaryId?._id || editIndSummary?.yearSummaryId || "",
      investorId: editIndSummary?.investorId?._id || editIndSummary?.investorId || "",
      date: editIndSummary.date ? new Date(editIndSummary.date) : null,
      agreementDate: editIndSummary.agreementDate ? new Date(editIndSummary.agreementDate) : null,
      maturityDate: editIndSummary.maturityDate ? new Date(editIndSummary.maturityDate) : null,
      paidInvestmentDate: editIndSummary.paidInvestmentDate ? new Date(editIndSummary.paidInvestmentDate) : null,
      paidReturnsDate: editIndSummary.paidReturnsDate ? new Date(editIndSummary.paidReturnsDate) : null,
    });
  }, [editIndSummary, isOpen]);

  // -------------- Form submit --------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (btnLoading) return;
    setBtnLoading(true);

    // Format Date for Backend (YYYY-MM-DD) without timezone issues
    const formatDate = (date) => (date instanceof Date && !isNaN(date)) ? date.toLocaleDateString('en-CA') : null;

    const payload = {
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
        const res = await API.put(`/individualSummary/${editIndSummary._id}`, payload);
        onEdit?.(res.data.individualSummary);
      } else {
        const res = await API.post("/individualSummary", payload);
        onSubmit?.(res.data.individualSummary);
      }
      onClose();
      setFormData(emptyForm);
    } catch (error) {
      console.error("Submission Error:", error);
    } finally {
      setBtnLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>{editIndSummary ? "Edit Individual Summary" : "Add New Individual Summary"}</h2>
          <button onClick={onClose} className={styles.closeButton}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            
            <DropdownSelect label="Investor Name *" options={investorOptions} value={formData.investorId} onChange={(v) => setFormData({ ...formData, investorId: v })} searchable required />
            <DropdownSelect label="Financial Year *" options={fySummaryOptions} value={formData.yearSummaryId} onChange={(v) => setFormData({ ...formData, yearSummaryId: v })} required />
            <FormInput label="Investment ID" value={formData.investId} onChange={(v) => setFormData({ ...formData, investId: v })} icon={<TagIcon size={16} />} />
            <DateSelect label="Investment Date" value={formData.date} onChange={(v) => setFormData({ ...formData, date: v })} />
            
            <FormInput label="Invested Amount" type="number" value={formData.amount} onChange={(v) => setFormData({ ...formData, amount: v })} icon={<IndianRupee size={16} />} required />
            <FormInput 
      label="Transaction ID / Ref Number" 
      value={formData.transactionId} 
      onChange={(v) => setFormData({ ...formData, transactionId: v })} 
      icon={<TagIcon size={16} />} 
      placeholder="e.g. UTR12345678"
    />
            <DateSelect label="Agreement Date" value={formData.agreementDate} onChange={(v) => setFormData({ ...formData, agreementDate: v })} />
            <DateSelect label="Maturity Date" value={formData.maturityDate} onChange={(v) => setFormData({ ...formData, maturityDate: v })} />
            <FormInput label="Lock-in Years" type="number" value={formData.lockinYears} onChange={(v) => setFormData({ ...formData, lockinYears: v })} />
            
            <FormInput label="Share Ratio (%)" type="number" value={formData.shareRatio} onChange={(v) => setFormData({ ...formData, shareRatio: v })} step="0.01" />
            <FormInput label="Current Year Returns" type="number" value={formData.currentYearReturns} onChange={(v) => setFormData({ ...formData, currentYearReturns: v })} icon={<IndianRupee size={16} />} />
            <FormInput label="Previous Year Due Profit" type="number" value={formData.previousYearDueProfit} onChange={(v) => setFormData({ ...formData, previousYearDueProfit: v })} icon={<IndianRupee size={16} />} />
            
            <FormInput label="Consolidated Profit" type="number" value={calculatedConsolidated} disabled icon={<IndianRupee size={16} />} />
            <FormInput label="Returns on Investment (%)" type="text" value={`${calculatedROI}%`} disabled />

            {/* --- Reinvested Section --- */}
            <DropdownSelect 
              label="Reinvested" 
              options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
              value={formData.reinvested} 
              onChange={(v) => setFormData({ ...formData, reinvested: v })} 
            />

            {formData.reinvested === true && (
              <>
                <DropdownSelect 
                  label="Reinvested add to principal" 
                  options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
                  value={formData.addToPrincipal} 
                  onChange={(v) => setFormData({ ...formData, addToPrincipal: v })} 
                />
                <FormInput label="Reinvested Amount" type="number" value={formData.reinvestedAmount} onChange={(v) => setFormData({ ...formData, reinvestedAmount: v })} icon={<DollarSign size={16} />} />
                <FormInput label="Reinvestment Description" value={formData.reinvestedDescription} onChange={(v) => setFormData({ ...formData, reinvestedDescription: v })} multiline rows={2} />
              </>
            )}

            {/* --- Payment Status Section --- */}
            <DropdownSelect 
              label="Payment Status" 
              options={[{ value: true, label: "Paid" }, { value: false, label: "Unpaid" }]} 
              value={formData.status} 
              onChange={(v) => setFormData({ ...formData, status: v })} 
            />

            {formData.status === true && (
              <>
                <FormInput label="Paid Investment Amount" type="number" value={formData.paidInvestmentAmount} onChange={(v) => setFormData({ ...formData, paidInvestmentAmount: v })} icon={<CreditCard size={16} />} />
                <DateSelect label="Paid Investment Date" value={formData.paidInvestmentDate} onChange={(v) => setFormData({ ...formData, paidInvestmentDate: v })} />
                
                <FormInput label="Paid Returns Amount" type="number" value={formData.paidReturnsAmount} onChange={(v) => setFormData({ ...formData, paidReturnsAmount: v })} icon={<CreditCard size={16} />} />
                <DateSelect label="Paid Returns Date" value={formData.paidReturnsDate} onChange={(v) => setFormData({ ...formData, paidReturnsDate: v })} />
                
                <DropdownSelect 
                  label="Payment will minus the total" 
                  options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
                  value={formData.deductFromTotal} 
                  onChange={(v) => setFormData({ ...formData, deductFromTotal: v })} 
                />
              </>
            )}

            <DropdownSelect 
              label="Show to the Dashboard" 
              options={[{ value: true, label: "Yes" }, { value: false, label: "No" }]} 
              value={formData.showOnDashboard} 
              onChange={(v) => setFormData({ ...formData, showOnDashboard: v })} 
            />

            {/* --- Live Calculation Summary Box --- */}
            <div className={styles.remainingSection} style={{ gridColumn: '1 / -1', padding: '15px', background: '#f0f7ff', borderRadius: '8px', border: '1px solid #cce3ff' }}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#0056b3' }}>Live Balance Summary</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <p style={{ margin: 0 }}><strong>Remaining Investment:</strong> ₹{remainingInvestment.toLocaleString('en-IN')}</p>
                  <p style={{ margin: 0 }}><strong>Remaining Returns:</strong> ₹{remainingReturns.toLocaleString('en-IN')}</p>
                </div>
            </div>

            <FormInput label="Payment Status Note" value={formData.paymentStatus} onChange={(v) => setFormData({ ...formData, paymentStatus: v })} multiline rows={2} />
            <FormInput label="Action" value={formData.action} onChange={(v) => setFormData({ ...formData, action: v })} multiline rows={2} />
            <FormInput label="Description" value={formData.description} onChange={(v) => setFormData({ ...formData, description: v })} multiline rows={3} />
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={onClose} className={styles.cancelButton}>Cancel</button>
            <button type="submit" disabled={btnLoading} className={styles.submitButton}>
              {btnLoading ? "Processing..." : editIndSummary ? "Update Summary" : "Add Summary"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIndSummary;