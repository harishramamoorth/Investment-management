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
    reinvested: false,
    reinvestedAmount: "",
    reinvestedDescription: "",
    status: false,
    paidInvestmentAmount: "",
    paidReturnsAmount: "",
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
      reinvested: editIndSummary.reinvested || false,
      reinvestedAmount: clean(editIndSummary.reinvestedAmount || ""),
      reinvestedDescription: clean(editIndSummary.reinvestedDescription || ""),
      status: editIndSummary.status || false,
      paidInvestmentAmount: clean(editIndSummary.paidInvestmentAmount || ""),
      paidReturnsAmount: clean(editIndSummary.paidReturnsAmount || ""),
    });
  }, [editIndSummary]);

  // -------------- Reset form --------------
  const resetForm = () => {
    setFormData(emptyForm);
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.investorId) {
      newErrors.investorId = 'Investor Name is required';
    }

    if (!formData.yearSummaryId) {
      newErrors.yearSummaryId = 'Financial Year is required';
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Valid investment amount is required';
    }

    // Validate paid amounts if status is true (Paid)
    if (formData.status === true) {
      const paidInvestment = parseFloat(formData.paidInvestmentAmount) || 0;
      const paidReturns = parseFloat(formData.paidReturnsAmount) || 0;
      const totalInvestment = parseFloat(formData.amount) || 0;
      const totalReturns = parseFloat(formData.consolidatedProfit) || 0;

      if (!formData.paidInvestmentAmount || formData.paidInvestmentAmount === "") {
        newErrors.paidInvestmentAmount = 'Paid Investment Amount is required when status is Paid';
      } else if (paidInvestment < 0) {
        newErrors.paidInvestmentAmount = 'Paid Investment Amount cannot be negative';
      } else if (paidInvestment > totalInvestment) {
        newErrors.paidInvestmentAmount = 'Paid amount cannot exceed total investment';
      }

      if (!formData.paidReturnsAmount || formData.paidReturnsAmount === "") {
        newErrors.paidReturnsAmount = 'Paid Returns Amount is required when status is Paid';
      } else if (paidReturns < 0) {
        newErrors.paidReturnsAmount = 'Paid Returns Amount cannot be negative';
      } else if (paidReturns > totalReturns) {
        newErrors.paidReturnsAmount = 'Paid returns cannot exceed total returns';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // -------------- Calculate remaining amounts --------------
  const calculateRemaining = () => {
    const totalInvestment = parseFloat(formData.amount) || 0;
    const totalReturns = parseFloat(formData.consolidatedProfit) || 0;
    const paidInvestment = parseFloat(formData.paidInvestmentAmount) || 0;
    const paidReturns = parseFloat(formData.paidReturnsAmount) || 0;

    const remainingInvestment = Math.max(0, totalInvestment - paidInvestment);
    const remainingReturns = Math.max(0, totalReturns - paidReturns);

    return {
      remainingInvestment,
      remainingReturns,
      isInvestmentPaid: paidInvestment >= totalInvestment,
      isReturnsPaid: paidReturns >= totalReturns,
      paymentPercentage: totalInvestment > 0 ? (paidInvestment / totalInvestment) * 100 : 0,
    };
  };

  // -------------- Auto-clear paid amounts when status changes to Unpaid --------------
  useEffect(() => {
    if (formData.status === false) {
      setFormData(prev => ({
        ...prev,
        paidInvestmentAmount: "",
        paidReturnsAmount: ""
      }));
    }
  }, [formData.status]);

  // -------------- Auto-clear reinvestment fields when reinvested changes to No --------------
  useEffect(() => {
    if (formData.reinvested === false) {
      setFormData(prev => ({
        ...prev,
        reinvestedAmount: "",
        reinvestedDescription: ""
      }));
    }
  }, [formData.reinvested]);

  // -------------- Handle paid amount changes with validation --------------
  const handlePaidInvestmentChange = (value) => {
    const totalInvestment = parseFloat(formData.amount) || 0;
    const paidInvestment = parseFloat(value) || 0;

    if (value === "") {
      setFormData({ ...formData, paidInvestmentAmount: value });
      return;
    }

    if (paidInvestment > totalInvestment) {
      setErrors(prev => ({
        ...prev,
        paidInvestmentAmount: 'Paid amount cannot exceed total investment'
      }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.paidInvestmentAmount;
        return newErrors;
      });
    }

    setFormData({ ...formData, paidInvestmentAmount: value });
  };

  const handlePaidReturnsChange = (value) => {
    const totalReturns = parseFloat(formData.consolidatedProfit) || 0;
    const paidReturns = parseFloat(value) || 0;

    if (value === "") {
      setFormData({ ...formData, paidReturnsAmount: value });
      return;
    }

    if (paidReturns > totalReturns) {
      setErrors(prev => ({
        ...prev,
        paidReturnsAmount: 'Paid returns cannot exceed total returns'
      }));
    } else {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors.paidReturnsAmount;
        return newErrors;
      });
    }

    setFormData({ ...formData, paidReturnsAmount: value });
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
        amount: parseFloat(formData.amount) || 0,
        currentYearReturns: parseFloat(formData.currentYearReturns) || 0,
        previousYearDueProfit: parseFloat(formData.previousYearDueProfit) || 0,
        consolidatedProfit: parseFloat(formData.consolidatedProfit) || 0,
        returnsOnInvestment: parseFloat(formData.returnsOnInvestment) || 0,
        shareRatio: parseFloat(formData.shareRatio) || 0,
        reinvestedAmount: parseFloat(formData.reinvestedAmount) || 0,
        paidInvestmentAmount: parseFloat(formData.paidInvestmentAmount) || 0,
        paidReturnsAmount: parseFloat(formData.paidReturnsAmount) || 0,
        reinvested: formData.reinvested || false,
        status: formData.status || false,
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
      } catch (error) {
        console.error("Error submitting form:", error);
        alert("Error submitting form. Please try again.");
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

  const { remainingInvestment, remainingReturns, isInvestmentPaid, isReturnsPaid, paymentPercentage } = calculateRemaining();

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
              label="Investor Name *"
              options={investorOptions}
              value={formData.investorId}
              onChange={(value) => setFormData({ ...formData, investorId: value })}
              searchable
              required
              error={errors.investorId}
            />

            {/* Financial Year */}
            <DropdownSelect
              label="Financial Year "
              options={fySummaryOptions}
              value={formData.yearSummaryId}
              onChange={(value) => setFormData({ ...formData, yearSummaryId: value })}
              searchable
              required
              error={errors.yearSummaryId}
            />

            {/* Investment ID */}
            <FormInput
              label="Investment ID"
              value={formData.investId}
              onChange={(v) => setFormData({ ...formData, investId: v })}
              placeholder="Enter investment ID"
              icon={<TagIcon size={16} />}
            />

            {/* Investment Date */}
            <DateSelect
              label="Investment Date"
              value={formData.date}
              onChange={(v) => setFormData({ ...formData, date: v })}
            />

            {/* Investment Amount */}
            <FormInput
              label="Invested Amount"
              type="number"
              value={formData.amount}
              onChange={(v) => setFormData({ ...formData, amount: v })}
              icon={<IndianRupee size={16} />}
              placeholder="Enter investment amount"
              required
              error={errors.amount}
            />

            {/* Agreement Date */}
            <DateSelect
              label="Agreement Date"
              value={formData.agreementDate}
              onChange={(v) => setFormData({ ...formData, agreementDate: v })}
            />

            {/* Maturity Date */}
            <DateSelect
              label="Maturity Date"
              value={formData.maturityDate}
              onChange={(v) => setFormData({ ...formData, maturityDate: v })}
            />

            {/* Lock-in Years */}
            <FormInput
              type="number"
              label="Lock-in Years"
              value={formData.lockinYears}
              onChange={(v) => setFormData({ ...formData, lockinYears: v })}
              placeholder="Enter lock-in period"
            />

            {/* Share Ratio */}
            <FormInput
              label="Share Ratio (%)"
              type="number"
              value={formData.shareRatio}
              onChange={(v) => setFormData({ ...formData, shareRatio: v })}
              placeholder="Enter share ratio percentage"
              step="0.01"
            />

            {/* Current Year Returns */}
            <FormInput
              label="Current Year Returns"
              type="number"
              value={formData.currentYearReturns}
              onChange={(v) => setFormData({ ...formData, currentYearReturns: v })}
              icon={<IndianRupee size={16} />}
              placeholder="Enter current year returns"
            />

            {/* Previous Year Due Profit */}
            <FormInput
              label="Previous Year Due Profit"
              type="number"
              value={formData.previousYearDueProfit}
              onChange={(v) => setFormData({ ...formData, previousYearDueProfit: v })}
              icon={<IndianRupee size={16} />}
              placeholder="Enter previous year due profit"
            />

            {/* Consolidated Profit (Auto-calculated) */}
            <FormInput
              label="Consolidated Profit"
              type="number"
              value={formData.consolidatedProfit}
              disabled
              icon={<IndianRupee size={16} />}
            />

            {/* Returns on Investment (%) (Auto-calculated) */}
            <FormInput
              label="Returns on Investment (%)"
              type="number"
              value={formData.returnsOnInvestment}
              disabled
              step="0.01"
            />

            {/* Reinvested Dropdown */}
            <DropdownSelect
              label="Reinvested"
              options={[
                { value: true, label: "Yes" },
                { value: false, label: "No" }
              ]}
              value={formData.reinvested}
              onChange={(value) => {
                setFormData({ ...formData, reinvested: value });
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
                  icon={<DollarSign size={16} />}
                  placeholder="Enter reinvested amount"
                />

                <FormInput
                  label="Reinvestment Description"
                  value={formData.reinvestedDescription || ""}
                  onChange={(v) => setFormData({ ...formData, reinvestedDescription: v })}
                  placeholder="Describe the reinvestment"
                  multiline
                  rows={2}
                />
              </>
            )}

            {/* Payment Status Dropdown */}
            <DropdownSelect
              label="Payment Status"
              options={[
                { value: true, label: "Paid" },
                { value: false, label: "Unpaid" }
              ]}
              value={formData.status}
              onChange={(value) => {
                setFormData({ ...formData, status: value });
              }}
            />

            {/* Conditionally show payment details when status is "Paid" (true) */}
            {formData.status === true && (
              <>
                <FormInput
                  label="Paid Investment Amount"
                  type="number"
                  value={formData.paidInvestmentAmount || ""}
                  onChange={handlePaidInvestmentChange}
                  icon={<CreditCard size={16} />}
                  placeholder="Enter paid investment amount"
                 
                />

                {/* Show remaining investment amount */}
                <div className={styles.remainingSection}>
                  <div className={styles.remainingLabel}>Remaining Investment:</div>
                  <div className={`${styles.remainingValue} ${isInvestmentPaid ? styles.paid : styles.unpaid}`}>
                    ₹{remainingInvestment.toFixed(2)}
                    {isInvestmentPaid && <span className={styles.fullyPaid}> (Fully Paid)</span>}
                  </div>
                  {formData.amount && formData.amount > 0 && (
                    <div className={styles.progressBar}>
                      <div 
                        className={styles.progressFill}
                        style={{ width: `${Math.min(100, paymentPercentage)}%` }}
                      ></div>
                    </div>
                  )}
                </div>

                <FormInput
                  label="Paid Returns Amount *"
                  type="number"
                  value={formData.paidReturnsAmount || ""}
                  onChange={handlePaidReturnsChange}
                  icon={<CreditCard size={16} />}
                  placeholder="Enter paid returns amount"
                  
                />

                {/* Show remaining returns amount */}
                <div className={styles.remainingSection}>
                  <div className={styles.remainingLabel}>Remaining Returns:</div>
                  <div className={`${styles.remainingValue} ${isReturnsPaid ? styles.paid : styles.unpaid}`}>
                    ₹{remainingReturns.toFixed(2)}
                    {isReturnsPaid && <span className={styles.fullyPaid}> (Fully Paid)</span>}
                  </div>
                </div>
              </>
            )}

            {/* Payment Status Note */}
            <FormInput
              label="Payment Status Note"
              value={formData.paymentStatus}
              onChange={(v) => setFormData({ ...formData, paymentStatus: v })}
              multiline
              placeholder="Additional payment notes or remarks"
              rows={2}
            />

            {/* Action */}
            <FormInput
              label="Action"
              value={formData.action}
              onChange={(v) => setFormData({ ...formData, action: v })}
              multiline
              placeholder="Any actions taken or pending"
              rows={2}
            />

            {/* Description */}
            <FormInput
              label="Description"
              value={formData.description}
              onChange={(v) => setFormData({ ...formData, description: v })}
              multiline
              placeholder="Description of the investment"
              rows={3}
            />
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={handleCancel} className={styles.cancelButton}>
              Cancel
            </button>

            <button type="submit" disabled={btnLoading} className={styles.submitButton}>
              {btnLoading ? (
                <span className={styles.loadingText}>Uploading...</span>
              ) : editIndSummary ? (
                "Update Summary"
              ) : (
                "Add Summary"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIndSummary;