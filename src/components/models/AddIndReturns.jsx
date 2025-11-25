import React, {  useState,useEffect } from 'react';
import { IndianRupee, TagIcon, X, } from 'lucide-react';
import FormInput from '../ui/FormInput';
import styles from './AddModel.module.scss';
import API from '../../axios';
import { useData } from '../../context/DataContext';

function AddIndReturns({ isOpen, onClose, editIndReturns, onEdit,onSubmit }) {
  const [formData,setFormData] = useState({
        investorId:"",
        investId:"",
        date:null,
        amount:"",
        description:"",
    })
    const {investorContext} = useData();
    const [investorOptions,setInvestorOptions] = useState([]);

     const [errors, setErrors] = useState({});
    const [btnLoading, setBtnLoading] = useState(false);

    useEffect(()=>{
        setInvestorOptions(
      investorContext.map(investor => ({
        value: investor._id,
        label: investor.name,
        image: getDirectImageUrl(member?.photoUrl),
      }))
    );
   },[investorContext]);

   useEffect(() => {
     if (!editIndReturns ) return;
      let investorFromEdit='';
        if (editIndReturns) {
           investorFromEdit = editIndReturns?.investorId?._id || editIndReturns?.investorId;
        }
        else{
            investorFromEdit='';
        }  
        if (editIndReturns) {
          setFormData({...editIndReturns,
            investorId:investorFromEdit,
            date: editIndReturns.date ? new Date(editIndReturns.date) : null,
           });
        } else {
          setFormData({
            investorId:"",
            investId:"",
            date:null,
            amount:"",
            description:"",
          });
        }
      }, [editIndReturns]);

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
                    };
                if (editIndReturns) {
                  const res=await API.put(`/individualReturns/${editIndReturns._id}`, payload);
                    onEdit?.(res.data.data);
                    
                } else {
                     const response = await API.post("/individualReturns",payload);

                      // Call parent to add to local state instantly
                      onSubmit(response.data.data);
                      
                       }
                    
       
                setFormData({
                    investorId:"",
                    investId:"",
                    date:null,
                    amount:"",
                    description:"",
                                
                       
     
                });
                setErrors({});
                onClose();
                setBtnLoading(false);
            }
        };
        const handleCancel = () => {
            setFormData({
                    investorId:"",
                    investId:"",
                    date:null,
                    amount:"",
                    description:"",
          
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
                                    {btnLoading? "Uploading" : (editIndReturns ? 'Update Returns' : 'Add Returns')}
                                    </button>
                                </div>
                                
                            </form>
                        </div>  
                        </div>
  )
  
}

export default AddIndReturns
