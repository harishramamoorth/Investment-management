import React, {  useState,useEffect } from 'react';
import { IndianRupee, TagIcon, X, } from 'lucide-react';
import FormInput from '../ui/FormInput';
import styles from './AddModel.module.scss';
import API from '../../axios';
import { useData } from '../../context/DataContext';
import DropdownSelect from '../ui/DropdownSelect';
import DateSelect from '../ui/DateSelect';

function AddIndSummary({ isOpen, onClose, editIndSummary, onEdit,onSubmit }) {
    const [formData,setFormData] = useState({
        yearSummaryId:"",
        investorId:"",
        investId:"",
        date:null,
        amount:"",
        agreementDate:null,
        lockinYears:"",
        maturityDate:null,
        shareRatio:"",
        currentYearReturns:"",
        previousYearDueProfit:"",
        consolidatedProfit:"",
        returnsOnInvestment:"",
        description:""
    })
    const [fySummaryOptions,setFySummaryOptions] = useState([]);
    const [investorOptions,setInvestorOptions] = useState([]);
    const {investorContext,summaryContext} = useData();

    const [errors, setErrors] = useState({});
    const [btnLoading, setBtnLoading] = useState(false);


    useEffect(() => {
  const curr = parseFloat(formData.currentYearReturns) || 0;
  const prev = parseFloat(formData.previousYearDueProfit) || 0;

  setFormData((prevData) => ({
    ...prevData,
    consolidatedProfit: curr + prev
  }));
}, [formData.currentYearReturns, formData.previousYearDueProfit]);


useEffect(() => {
  const returns = parseFloat(formData.currentYearReturns) || 0;
  const amount = parseFloat(formData.amount) || 0;

  const roi = amount > 0 ? (returns / amount) * 100 : 0;

  setFormData((prevData) => ({
    ...prevData,
    returnsOnInvestment: roi.toFixed(2)   // shows 2-decimal percentage
  }));
}, [formData.currentYearReturns, formData.amount]);

    useEffect(()=>{
      setFySummaryOptions(summaryContext.map(summary=>({
          value:summary._id,
          label:summary.year,
        })));
     
        setInvestorOptions(
      investorContext.map(investor => ({
        value: investor._id,
        label: investor.name,
        // image: getDirectImageUrl(member?.photoUrl),
      }))
    );
   },[summaryContext,investorContext]);
   
   useEffect(() => {
     if (!editIndSummary ) return;
      let fySummaryFromEdit='';
      let investorFromEdit='';
        if (editIndSummary) {
           fySummaryFromEdit = editIndSummary?.yearSummaryId?._id || editIndSummary?.yearSummaryId;
           investorFromEdit = editIndSummary?.investorId?._id || editIndSummary?.investorId;
        }
        else{
            fySummaryFromEdit='';
            investorFromEdit='';
        }  
        if (editIndSummary) {
          setFormData({...editIndSummary,
            yearSummaryId:fySummaryFromEdit,
            investorId:investorFromEdit,
            date: editIndSummary.date ? new Date(editIndSummary.date) : null,
            agreementDate: editIndSummary.agreementDate ? new Date(editIndSummary.agreementDate) : null,
            maturityDate: editIndSummary.maturityDate ? new Date(editIndSummary.maturityDate) : null,});
        } else {
          setFormData({
            yearSummaryId:"",
            investorId:"",
            investId:"",
            date:null,
            amount:"",
            agreementDate:null,
            lockinYears:"",
            maturityDate:null,
            shareRatio:"",
            currentYearReturns:"",
            previousYearDueProfit:"",
            consolidatedProfit:"",
            returnsOnInvestment:"",
            description:""
          });
        }
      }, [editIndSummary]);

    const validateForm = () => {
    const newErrors = {};

    // if (!formData.name.trim()) newErrors.name = 'Task name is required';
    // if (!formData.startDate) newErrors.startDate = 'Start date is required';
    // // if (!formData.endDate) newErrors.endDate = 'End date is required';
    // if (!formData.status) newErrors.status = 'Status is required';
    // if (!formData.projectId) newErrors.projectId = 'Project is required';
    // if (!formData.phaseId) newErrors.phaseId = 'Phase is required';
    // if (!formData.assignedTo || formData.assignedTo.length === 0) newErrors.assignedTo = 'Assigned To  is required';
    // //  if (!formData.budget) newErrors.budget = 'Budget is required';

    // if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
    //   newErrors.endDate = 'End date must be after start date';
    // }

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
         if(btnLoading){
        return
      }
            if (validateForm()) {
              setBtnLoading(true);
               const payload = {
                      ...formData,
                      date: formData.date ? formData.date.toISOString().split("T")[0] : "",
                      agreementDate: formData.agreementDate ? formData.agreementDate.toISOString().split("T")[0] : "",
                      maturityDate: formData.maturityDate ? formData.maturityDate.toISOString().split("T")[0] : "",
                    };
                if (editIndSummary) {
                  const res=await API.put(`/individualSummary/${editIndSummary._id}`, payload);
                    onEdit?.(res.data.individualSummary);
                    
                } else {
                     const response = await API.post("/individualSummary",payload);

                      // Call parent to add to local state instantly
                      onSubmit(response.data.individualSummary);
                      
                       }
                    
       
                setFormData({
                    yearSummaryId:"",
                    investorId:"",
                    investId:"",
                    date:null,
                    amount:"",
                    agreementDate:null,
                    lockinYears:"",
                    maturityDate:null,
                    shareRatio:"",
                    currentYearReturns:"",
                    previousYearDueProfit:"",
                    consolidatedProfit:"",
                    returnsOnInvestment:"",
                    description:""
                        
                       
     
                });
                setErrors({});
                onClose();
                setBtnLoading(false);
            }
        };
        const handleCancel = () => {
            setFormData({
                    yearSummaryId:"",
                    investorId:"",
                    investId:"",
                    date:null,
                    amount:"",
                    agreementDate:null,
                    lockinYears:"",
                    maturityDate:null,
                    shareRatio:"",
                    currentYearReturns:"",
                    previousYearDueProfit:"",
                    consolidatedProfit:"",
                    returnsOnInvestment:"",
                    description:""
          
            });
            setErrors({});
            onClose();
  };
  
        if (!isOpen) return null;

  return (
                   <div className={styles.overlay}>
                        <div className={styles.modal}>
                            <div className={styles.header}>
                            <h2>{editIndSummary ? 'Edit Individual Summary' : 'Add New Individual Summary'}</h2>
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
                                        onChange={(value) => setFormData({ ...formData, investId: value })}
                                        placeholder="Enter investment Id"
                                        icon={<TagIcon size={16} />}
                                        />
                                       

                                        <FormInput
                                        label="Description"
                                        value={formData.description}
                                        onChange={(value) => setFormData({ ...formData, description: value })}
                                        placeholder="Enter task description"
                                        multiline
                                        />
                                       
                                        <DateSelect
                                        label="Investment Date"
                                        value={formData.date}
                                        onChange={(value) => setFormData({ ...formData, date: value })}
                                        
                                       
                                        
                                        />
                                         <FormInput
                                        label="Invested Amount"
                                        type='number'
                                        value={formData.amount}
                                        onChange={(value) => setFormData({ ...formData, amount: value })}
                                        placeholder="Enter invested amount"
                                        icon={<IndianRupee size={16} />}
                                        
                                        />
                                        <DateSelect
                                        label="Agreement Date"
                                        value={formData.agreementDate}
                                        onChange={(value) => setFormData({ ...formData, agreementDate: value })}
                                        
                                       
                                        />
                                        <DateSelect
                                        label="Maturity Date"
                                        value={formData.maturityDate}
                                        onChange={(value) => setFormData({ ...formData, maturityDate: value })}
                                        
                                       
                                        />
                                        <FormInput
                                        type='number'
                                        label="Lockin Years"
                                        value={formData.lockinYears}
                                        onChange={(value) => setFormData({ ...formData,lockinYears: value })}
                                        placeholder="Enter year number"

                                        />
                                   
                                         
                                 
                                         <FormInput
                                        label="Share Ratio"
                                        type='number'
                                        value={formData.shareRatio}
                                        onChange={(value) => setFormData({ ...formData, shareRatio: value })}
                                        placeholder="Enter share ratio"
                                        icon={<IndianRupee size={16} />}
                                        
                                        />
                                        <FormInput
                                        label="Current Year Returns"
                                        type='number'
                                        value={formData.currentYearReturns}
                                        onChange={(value) => setFormData({ ...formData, currentYearReturns: value })}
                                        placeholder="Current Year Returns"
                                        icon={<IndianRupee size={16} />}
                                        
                                        />
                                        <FormInput
                                        label="Previous year due profit"
                                        type='number'
                                        value={formData.previousYearDueProfit}
                                        onChange={(value) => setFormData({ ...formData, previousYearDueProfit: value })}
                                        placeholder="Enter Previous year due profit"
                                        icon={<IndianRupee size={16} />}
                                        
                                        />
                                        {/* <FormInput
                                        label="Consolidated Profit"
                                        type='number'
                                        value={formData.consolidatedProfit}
                                        onChange={(value) => setFormData({ ...formData, consolidatedProfit: value })}
                                        placeholder="Enter Consolidated Profit"
                                        icon={<IndianRupee size={16} />}
                                        
                                        /> */}
                                        <FormInput
                                      label="Consolidated Profit"
                                      type="number"
                                      value={formData.consolidatedProfit}
                                      disabled={true}
                                    />

                                        {/* <FormInput
                                        label="Returns on investment"
                                        type='number'
                                        value={formData.returnsOnInvestment}
                                        onChange={(value) => setFormData({ ...formData, returnsOnInvestment: value })}
                                        placeholder="Enter Returns on investment"
                                        icon={<IndianRupee size={16} />}
                                        
                                        /> */}

                                        <FormInput
                                              label="Returns on investment (%)"
                                              type="number"
                                              value={formData.returnsOnInvestment}
                                              disabled={true}
                                            />

                                        
                                </div>                        
                                                              
                                <div className={styles.actions}>
                                    <button type="button" onClick={handleCancel} className={styles.cancelButton}>
                                    Cancel
                                    </button>
                                    <button type="submit" disabled={btnLoading} className={styles.submitButton}>
                                    {btnLoading? "Uploading" : (editIndSummary ? 'Update summary' : 'Add summary')}
                                    </button>
                                </div>
                                
                            </form>
                        </div>  
                        </div>
  )
  
}

export default AddIndSummary