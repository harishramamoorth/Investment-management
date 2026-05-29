import React, {  useState,useEffect } from 'react';
import { X, CheckSquare, FolderOpen, Calendar, Flag } from 'lucide-react';
import FormInput from '../ui/FormInput';
import styles from './AddModel.module.scss';
import API from '../../axios';



function AddFySummary({ isOpen, onClose, editFySummary, onEdit,onSubmit }) {
    const [formData,setFormData] = useState({
        year:"",
        description:"",
        totalInvestment:"",
        totalIncome:"",
        totalExpense:"",
        netProfitBeforeTax:"",
        incomeTaxPaid:"",
        netProfitAfterTax:"",
        turnoverRatio:"",
        profitPercentage:"",
    })
    


    const [errors, setErrors] = useState({});
    const [btnLoading, setBtnLoading] = useState(false);
    const clean = (val) => (val === null || val === undefined ? "" : val);

   useEffect(() =>  {
           
        if (editFySummary) {
            setFormData({
              year: clean(editFySummary.year),
              description: clean(editFySummary.description),
              totalInvestment: clean(editFySummary.totalInvestment),
              totalIncome: clean(editFySummary.totalIncome),
              totalExpense: clean(editFySummary.totalExpense),
              netProfitBeforeTax: clean(editFySummary.netProfitBeforeTax),
              incomeTaxPaid: clean(editFySummary.incomeTaxPaid),
              netProfitAfterTax: clean(editFySummary.netProfitAfterTax),
              turnoverRatio: clean(editFySummary.turnoverRatio),
              profitPercentage: clean(editFySummary.profitPercentage),
            });
          } else {
          setFormData({
                   year:"",
                    description:"",
                    totalInvestment:"",
                    totalIncome:"",
                    totalExpense:"",
                    netProfitBeforeTax:"",
                    incomeTaxPaid:"",
                    netProfitAfterTax:"",
                    turnoverRatio:"",
                    profitPercentage:"",
          });
        }
      }, [editFySummary]);


 const validateForm = () => {
    const newErrors = {};

    if (!formData.year) newErrors.year = ' year is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

    const handleSubmit = async (e) => {
         e.preventDefault();
         if(btnLoading){
        return
      }
      if (validateForm()) {
      setBtnLoading(true);
         const payload = {
                    ...formData,
                   
                };
            
               try {
                if(editFySummary){
                    const res = await API.put(`/summary/${editFySummary._id}`, payload); 
                    onEdit(res.data.summary); // callback to parent
                }
                else{
                     const response = await API.post("/summary",payload);
                      // Call parent to add to local state instantly
                      onSubmit(response.data.summary);
                }    
                 setFormData({
                    year:"",
                    description:"",
                    totalInvestment:"",
                    totalIncome:"",
                    totalExpense:"",
                    netProfitBeforeTax:"",
                    incomeTaxPaid:"",
                    netProfitAfterTax:"",
                    turnoverRatio:"",
                    profitPercentage:"",
                      });
                      setErrors({});
                      onClose();
                      setBtnLoading(false);
                    } 
                catch (err) {
                    alert("Failed to update investor.");
                    console.log(err);
                    }  
            } 
        };
        const handleCancel = () => {
            setFormData({
                   year:"",
                    description:"",
                    totalInvestment:"",
                    totalIncome:"",
                    totalExpense:"",
                    netProfitBeforeTax:"",
                    incomeTaxPaid:"",
                    netProfitAfterTax:"",
                    turnoverRatio:"",
                    profitPercentage:"",
            });
            setErrors({});
            onClose();
  };

        if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
                        <div className={styles.modal}>
                            <div className={styles.header}>
                            <h2>{editFySummary ? 'Edit FySummary' : 'Add New FySummary'}</h2>
                            <button onClick={handleCancel} className={styles.closeButton}>
                                <X size={20} />
                            </button>
                            </div>
                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.formGrid}>
                                        <FormInput
                                        label="Year"
                                        value={formData.year}
                                        onChange={(value) => setFormData({ ...formData, year: value })}
                                        placeholder="Enter FySummary year"
                                        required
                                        error={errors.year}
                                        
                                        />
                                        <FormInput
                                        label="Description"
                                        value={formData.description}
                                        onChange={(value) => setFormData({ ...formData, description: value })}  
                                        multiline
                                        />                               
                                           
                                        <FormInput
                                        type='number'
                                        label="Total Investment"
                                        value={formData.totalInvestment}
                                        onChange={(value) => setFormData({ ...formData,totalInvestment: value })}
                                        placeholder="Enter total investment"

                                        />
                                        <FormInput
                                        type='number'
                                        label="Total Income"
                                        value={formData.totalIncome}
                                        onChange={(value) => setFormData({ ...formData,totalIncome: value })}
                                        placeholder="Enter total income"

                                        />
                                        <FormInput
                                        type='number'
                                        label="Total Expense"
                                        value={formData.totalExpense}
                                        onChange={(value) => setFormData({ ...formData,totalExpense: value })}
                                        placeholder="Enter total Expense"

                                        />
              
                                        <FormInput
                                        type='number'
                                        label="Net Profit Before Tax"
                                        value={formData.netProfitBeforeTax}
                                        onChange={(value) => setFormData({ ...formData,netProfitBeforeTax: value })}
                                        placeholder="Enter net profit before tax"

                                        />
                                          <FormInput
                                        type='number'
                                        label="Net Profit After Tax"
                                        value={formData.netProfitAfterTax}
                                        onChange={(value) => setFormData({ ...formData,netProfitAfterTax: value })}
                                        placeholder="Enter net profit after tax"

                                        />          
                                        <FormInput
                                        type='number'
                                        label="Tax Paid"
                                        value={formData.incomeTaxPaid}
                                        onChange={(value) => setFormData({ ...formData,incomeTaxPaid: value })}
                                        placeholder="Enter tax paid amount"

                                        />
                                        <FormInput
                                        type='number'
                                        label="Turnover Ratio"
                                        value={formData.turnoverRatio}
                                        onChange={(value) => setFormData({ ...formData,turnoverRatio: value })}
                                        placeholder="Enter turnover ratio"

                                        />
                                        <FormInput
                                        type='number'
                                        label="Profit Percentage"
                                        value={formData.profitPercentage}
                                        onChange={(value) => setFormData({ ...formData,profitPercentage: value })}
                                        placeholder="Enter Profit Percentage"

                                        />
                                    
                                        
                                </div>                        
                                                              
                                <div className={styles.actions}>
                                    <button type="button" onClick={handleCancel} className={styles.cancelButton}>
                                    Cancel
                                    </button>
                                    <button type="submit" disabled={btnLoading} className={styles.submitButton}>
                                    {btnLoading? "Uploading":(editFySummary ? 'Update FySummary' : 'Add FySummary')}
                                    </button>
                                </div>
                                
                            </form>
                        </div>  
                        </div>
  )
}

export default AddFySummary