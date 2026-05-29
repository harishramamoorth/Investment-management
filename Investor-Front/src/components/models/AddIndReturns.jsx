import React, { useState, useEffect } from 'react';
import { IndianRupee, TagIcon, X } from 'lucide-react';
import FormInput from '../ui/FormInput';
import styles from './AddModel.module.scss';
import API from '../../axios';
import { useData } from '../../context/DataContext';
import DropdownSelect from '../ui/DropdownSelect';
import DateSelect from '../ui/DateSelect';

function AddIndReturns({ isOpen, onClose, editIndReturns, onEdit, onSubmit }) {
  const [formData, setFormData] = useState({
    investorId: "",
    investId: "",
    date: null,
    amount: "",
    description: "",
    reinvested: "", // Added reinvested field
  });

  const { investorContext } = useData();
  const [investorOptions, setInvestorOptions] = useState([]);
  const [errors, setErrors] = useState({});
  const [btnLoading, setBtnLoading] = useState(false);

  useEffect(() => {
    setInvestorOptions(
      investorContext.map(investor => ({
        value: investor._id,
        label: investor.name,
        image: getDirectImageUrl(investor?.photoUrl), // Fixed: changed 'member' to 'investor'
      }))
    );
  }, [investorContext]);

  useEffect(() => {
    if (!editIndReturns) {
      setFormData({
        investorId: "",
        investId: "",
        date: null,
        amount: "",
        description: "",
        reinvested: "", // Reset reinvested field
      });
      return;
    }

    let investorFromEdit = '';
    if (editIndReturns) {
      investorFromEdit = editIndReturns?.investorId?._id || editIndReturns?.investorId || '';
    }

    setFormData({
      ...editIndReturns,
      investorId: investorFromEdit,
      date: editIndReturns.date ? new Date(editIndReturns.date) : null,
      reinvested: editIndReturns.reinvested || "", // Handle reinvested field
    });
  }, [editIndReturns]);

  const validateForm = () => {
    const newErrors = {};
    // Add validation logic here if needed
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const getDirectImageUrl = (driveUrl) => {
    if (!driveUrl) return null;
    const match = driveUrl.match(/id=([^&]+)/);
    return match ? `https://drive.google.com/thumbnail?id=${match[1]}` : driveUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (btnLoading) {
      return;
    }

    if (validateForm()) {
      setBtnLoading(true);
      const payload = {
        ...formData,
        date: formData.date ? formData.date.toISOString().split("T")[0] : "",
        // Convert reinvested string to boolean if needed
        reinvested: formData.reinvested === "true" ? true : (formData.reinvested === "false" ? false : null)
      };

      try {
        if (editIndReturns) {
          const res = await API.put(`/individualReturns/${editIndReturns._id}`, payload);
          onEdit?.(res.data.data);
        } else {
          const response = await API.post("/individualReturns", payload);
          onSubmit?.(response.data.data);
        }
      } catch (error) {
        console.error("Error submitting form:", error);
      } finally {
        setFormData({
          investorId: "",
          investId: "",
          date: null,
          amount: "",
          description: "",
          reinvested: "", // Reset reinvested field
        });
        setErrors({});
        onClose();
        setBtnLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      investorId: "",
      investId: "",
      date: null,
      amount: "",
      description: "",
      reinvested: "", // Reset reinvested field
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>{editIndReturns ? 'Edit Individual Returns' : 'Add New Individual Returns'}</h2>
          <button onClick={handleCancel} className={styles.closeButton}>
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <DropdownSelect
              label="Investor Name"
              options={investorOptions}
              value={formData.investorId}
              onChange={(value) => setFormData({ ...formData, investorId: value })}
              searchable
            />

            {/* Add Reinvested Dropdown */}
            <DropdownSelect
              label="Reinvested"
              options={[
                { value: "", label: "Select option" },
                { value: true, label: "Yes" },
                { value: false, label: "No" }
              ]}
              value={formData.reinvested}
              onChange={(value) => setFormData({ ...formData, reinvested: value })}
            />

            <FormInput
              label="Investment Id"
              value={formData.investId}
              onChange={(value) => setFormData({ ...formData, investId: value })}
              placeholder="Enter investment Id"
              icon={<TagIcon size={16} />}
            />

            <FormInput
              label="Description"
              value={formData.description}
              onChange={(value) => setFormData({ ...formData, description: value })}
              placeholder="Enter description"
              multiline
            />

            <DateSelect
              label="Investment Date"
              value={formData.date}
              onChange={(value) => setFormData({ ...formData, date: value })}
            />

            <FormInput
              label="Amount"
              type='number'
              value={formData.amount}
              onChange={(value) => setFormData({ ...formData, amount: value })}
              placeholder="Enter amount"
              icon={<IndianRupee size={16} />}
            />
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={handleCancel} className={styles.cancelButton}>
              Cancel
            </button>
            <button type="submit" disabled={btnLoading} className={styles.submitButton}>
              {btnLoading ? "Uploading" : (editIndReturns ? 'Update Returns' : 'Add Returns')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddIndReturns;