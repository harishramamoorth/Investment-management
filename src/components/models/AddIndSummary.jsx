import React, { useState, useEffect } from "react";
import { IndianRupee, TagIcon, X } from "lucide-react";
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
    date: null,
    amount: "",
    agreementDate: null,
    lockinYears: "",
    maturityDate: null,
    shareRatio: "",
    currentYearReturns: "",
    previousYearDueProfit: "",
    consolidatedProfit: "",
    returnsOnInvestment: "",
    description: "",
    action: "",
    paymentStatus: "",
     reinvested: " ",  
    // Changed from "" to false (boolean)
  reinvestedAmount: "",  // Added new field
  reinvestedDescription: "",
    // Fixed: removed extra quote
  };

  const [formData, setFormData] = useState(emptyForm);

  const { investorContext, summaryContext } = useData();

  const [errors, setErrors] = useState({});
  const [btnLoading, setBtnLoading] = useState(false);

  const [fySummaryOptions, setFySummaryOptions] = useState([]);
  const [investorOptions, setInvestorOptions] = useState([]);

  // ----------- Auto calculate consolidated profit -------------
  useEffect(() => {
    const curr = parseFloat(formData.currentYearReturns) || 0;
    const prev = parseFloat(formData.previousYearDueProfit) || 0;

    const newValue = curr + prev;

    if (newValue !== formData.consolidatedProfit) {
      setFormData((p) => ({ ...p, consolidatedProfit: newValue }));
    }
  }, [formData.currentYearReturns, formData.previousYearDueProfit]);

  // ----------- Auto calculate ROI (%) -------------
  useEffect(() => {
    const returns = parseFloat(formData.currentYearReturns) || 0;
    const amount = parseFloat(formData.amount) || 0;

    const roi = amount > 0 ? (returns / amount) * 100 : 0;
    const formatted = roi.toFixed(2);

    if (formatted !== formData.returnsOnInvestment) {
      setFormData((p) => ({ ...p, returnsOnInvestment: formatted }));
    }
  }, [formData.currentYearReturns, formData.amount]);

  // -------- Load dropdown options --------
  useEffect(() => {
    setFySummaryOptions(
      summaryContext.map((s) => ({
        value: s._id,
        label: s.year,
      }))
    );

    setInvestorOptions(
      investorContext.map((inv) => ({
        value: inv._id,
        label: inv.name,
      }))
    );
  }, [summaryContext, investorContext]);

  // ---------- Clean NULL/undefined values ----------
  const clean = (v) =>
    v === null || v === undefined || v === "null" ? "" : v;

  // -------- Load edit data --------
  useEffect(() => {
    if (!editIndSummary) {
      setFormData(emptyForm);
      return;
    }

    const fyId =
      editIndSummary?.yearSummaryId?._id || editIndSummary?.yearSummaryId || "";
    const investorId =
      editIndSummary?.investorId?._id || editIndSummary?.investorId || "";

    setFormData({
      yearSummaryId: clean(fyId),
      investorId: clean(investorId),
      investId: clean(editIndSummary.investId),
      date: editIndSummary.date ? new Date(editIndSummary.date) : null,
      amount: clean(editIndSummary.amount),
      agreementDate: editIndSummary.agreementDate
        ? new Date(editIndSummary.agreementDate)
        : null,
      lockinYears: clean(editIndSummary.lockinYears),
      maturityDate: editIndSummary.maturityDate
        ? new Date(editIndSummary.maturityDate)
        : null,
      shareRatio: clean(editIndSummary.shareRatio),
      currentYearReturns: clean(editIndSummary.currentYearReturns),
      previousYearDueProfit: clean(editIndSummary.previousYearDueProfit),
      consolidatedProfit: clean(editIndSummary.consolidatedProfit),
      returnsOnInvestment: clean(editIndSummary.returnsOnInvestment),
      description: clean(editIndSummary.description),
      action: clean(editIndSummary.action),
      paymentStatus: clean(editIndSummary.paymentStatus),
       reinvested: editIndSummary.reinvested , 
  // Handle boolean
    reinvestedAmount: clean(editIndSummary.reinvestedAmount || ""),  // Added
    reinvestedDescription: clean(editIndSummary.reinvestedDescription || ""), 
    });
  }, [editIndSummary]);

  // -------------- Reset form --------------
  const resetForm = () => {
    setFormData(emptyForm);
    setErrors({});
  };

 const validateForm = () => {
    const newErrors = {};

    if (!formData.investorId) newErrors.investorId = ' Investor Name is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  // -------------- Form submit --------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (btnLoading) return;
if (validateForm()) {
    setBtnLoading(true);

    const payload = {
      ...formData,
      date: formData.date ? formData.date.toISOString().split("T")[0] : "",
      agreementDate: formData.agreementDate
        ? formData.agreementDate.toISOString().split("T")[0]
        : "",
      maturityDate: formData.maturityDate
        ? formData.maturityDate.toISOString().split("T")[0]
        : "",
           
    };

    try {
      if (editIndSummary) {
        const res = await API.put(
          `/individualSummary/${editIndSummary._id}`,
          payload
        );
        onEdit?.(res.data.individualSummary);
      } else {
        const res = await API.post("/individualSummary", payload);
        onSubmit?.(res.data.individualSummary);
      }
    } finally {
      resetForm();
      onClose();
      setBtnLoading(false);
    }
  }
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>{editIndSummary ? "Edit Individual Summary" : "Add New Individual Summary"}</h2>
          <button onClick={handleCancel} className={styles.closeButton}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            {/* Investor */}
            <DropdownSelect
              label="Investor Name"
              options={investorOptions}
              value={formData.investorId}
              onChange={(value) => setFormData({ ...formData, investorId: value })}
              searchable
              required
                error={errors.investorId}
            />
            
            {/* Add Reinvested Dropdown */}
             {/* Reinvested Dropdown */}
            <DropdownSelect
              label="Reinvested"
              options={[
                { value: true, label: "Yes" },
                { value: false, label: "No" }
              ]}
              value={formData.reinvested}
              onChange={(value) => {
                const newData = { ...formData, reinvested: value };
                // Clear reinvestment fields when switching to "No"
                if (value === false) {
                  newData.reinvestedAmount = "";
                  newData.reinvestedDescription = "";
                }
                setFormData(newData);
              }}
            />

            {/* Conditionally show reinvestment fields when "Yes" is selected */}
            {formData.reinvested === true && (
              <>
                <FormInput
                  label="Reinvested Amount"
                  type="number"
                  value={formData.reinvestedAmount || ""}
                  onChange={(v) => setFormData({ ...formData, reinvestedAmount: v })}
                  icon={<IndianRupee size={16} />}
                  placeholder="Enter reinvested amount"
                />

                <FormInput
                  label="Reinvestment Description"
                  value={formData.reinvestedDescription || ""}
                  onChange={(v) => setFormData({ ...formData, reinvestedDescription: v })}
                  placeholder="Describe the reinvestment"
                  multiline
                  rows={3}
                />
              </>
            )}
             {formData.reinvested === false  &&(
              <>
               

                <FormInput
                  label="Reinvestment Description"
                  value={formData.reinvestedDescription || ""}
                  onChange={(v) => setFormData({ ...formData, reinvestedDescription: v })}
                  placeholder="Describe the reinvestment"
                  multiline
                  rows={3}
                />
              </>
            )}
            {/* Financial Year */}
            <DropdownSelect
              label="Financial Year"
              options={fySummaryOptions}
              value={formData.yearSummaryId}
              onChange={(value) => setFormData({ ...formData, yearSummaryId: value })}
              searchable
            />

            <FormInput
              label="Investment Id"
              value={formData.investId}
              onChange={(v) => setFormData({ ...formData, investId: v })}
              placeholder="Enter investment Id"
              icon={<TagIcon size={16} />}
            />
            
            <FormInput
              label="Payment Status"
              value={formData.paymentStatus}
              onChange={(v) => setFormData({ ...formData, paymentStatus: v })}
              multiline
            />
            
            <FormInput
              label="Action"
              value={formData.action}
              onChange={(v) => setFormData({ ...formData, action: v })}
              multiline
            />
            
            <FormInput
              label="Description"
              value={formData.description}
              onChange={(v) => setFormData({ ...formData, description: v })}
              multiline
            />

            <DateSelect
              label="Investment Date"
              value={formData.date}
              onChange={(v) => setFormData({ ...formData, date: v })}
            />

            <FormInput
              label="Invested Amount"
              type="number"
              value={formData.amount}
              onChange={(v) => setFormData({ ...formData, amount: v })}
              icon={<IndianRupee size={16} />}
            />
            
            <DateSelect
              label="Agreement Date"
              value={formData.agreementDate}
              onChange={(v) => setFormData({ ...formData, agreementDate: v })}
            />

            <DateSelect
              label="Maturity Date"
              value={formData.maturityDate}
              onChange={(v) => setFormData({ ...formData, maturityDate: v })}
            />

            <FormInput
              type="number"
              label="Lockin Years"
              value={formData.lockinYears}
              onChange={(v) => setFormData({ ...formData, lockinYears: v })}
            />

            <FormInput
              label="Share Ratio"
              type="number"
              value={formData.shareRatio}
              onChange={(v) => setFormData({ ...formData, shareRatio: v })}
              icon={<IndianRupee size={16} />}
            />

            <FormInput
              label="Current Year Returns"
              type="number"
              value={formData.currentYearReturns}
              onChange={(v) => setFormData({ ...formData, currentYearReturns: v })}
              icon={<IndianRupee size={16} />}
            />

            <FormInput
              label="Previous Year Due Profit"
              type="number"
              value={formData.previousYearDueProfit}
              onChange={(v) => setFormData({ ...formData, previousYearDueProfit: v })}
              icon={<IndianRupee size={16} />}
            />

            <FormInput
              label="Consolidated Profit"
              type="number"
              value={formData.consolidatedProfit}
              disabled
            />

            <FormInput
              label="Returns on Investment (%)"
              type="number"
              value={formData.returnsOnInvestment}
              disabled
            />
           
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={handleCancel} className={styles.cancelButton}>
              Cancel
            </button>

            <button type="submit" disabled={btnLoading} className={styles.submitButton}>
              {btnLoading ? "Uploading..." : editIndSummary ? "Update Summary" : "Add Summary"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIndSummary;