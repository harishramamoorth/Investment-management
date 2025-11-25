import React, {  useState,useEffect } from 'react';
import { X, CheckSquare, FolderOpen, Calendar, Flag } from 'lucide-react';
import FormInput from '../ui/FormInput';
import styles from './AddModel.module.scss';
import API from '../../axios';



function AddInvestors({ isOpen, onClose, editInvestor, onEdit,onSubmit }) {
    const [formData,setFormData]=useState({
      name:"",
      phone:"",
      email:"",
      description:"",
      address:"",
      //  image: null, // ✅ new
       
    });
    const [errors, setErrors] = useState({});
    const [btnLoading, setBtnLoading] = useState(false);
   useEffect(() =>  {
           
        if (editInvestor) {
          setFormData({...editInvestor,
          //  image: null, // when editing, leave image empty unless uploading new one
          });
        } else {
          setFormData({
           name:"",
            phone:"",
            email:"",
            description:"",
            address:"",
      //  image: null, // ✅ new
          });
        }
      }, [editInvestor]);


 const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = ' name is required';
    // if (!formData.dateOfBirth ) newErrors.dateOfBirth = 'Birth date is required';
    if (!formData.phone) newErrors.phone = 'Mobile Number is required';
    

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
                if(editInvestor){
                    const res = await API.patch(`/investor/${editInvestor._id}`, payload); // PATCH only these fields
                    onEdit(res.data.investor); // callback to parent
                }
                else{
                     const response = await API.post("/investor",payload);
                      // Call parent to add to local state instantly
                      onSubmit(response.data.investor);
                }    
                 setFormData({
                       name:"",
                        phone:"",
                        email:"",
                        description:"",
                        address:"",
                //  image: null, // ✅ new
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
                     name:"",
                    phone:"",
                    email:"",
                    description:"",
                    address:"",
            //  image: null, // ✅ new
            });
            setErrors({});
            onClose();
  };

        if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
                        <div className={styles.modal}>
                            <div className={styles.header}>
                            <h2>{editInvestor ? 'Edit Investor' : 'Add New Investor'}</h2>
                            <button onClick={handleCancel} className={styles.closeButton}>
                                <X size={20} />
                            </button>
                            </div>
                            <form onSubmit={handleSubmit} className={styles.form}>
                                <div className={styles.formGrid}>
                                        <FormInput
                                        label="Name"
                                        value={formData.name}
                                        onChange={(value) => setFormData({ ...formData, name: value })}
                                        placeholder="Enter Investor name"
                                        required
                                        error={errors.name}
                                        
                                        />
                               
                                           
                                        <FormInput
                                        type='number'
                                        label="Mobile Number"
                                        value={formData.phone}
                                        onChange={(value) => setFormData({ ...formData, phone: value })}
                                        placeholder="Enter Mobile Number"
                                        required
                                         error={errors.phone}
                                        />

              

            
                                        <FormInput
                                        label="Personal Email"
                                        value={formData.email}
                                        onChange={(value) => setFormData({ ...formData, email: value })}
                                        placeholder="Enter Personal Email"
                                        />
                                  

                                        <FormInput
                                        label="Address"
                                        value={formData.address}
                                        onChange={(value) => setFormData({ ...formData, address: value })}  
                                        placeholder="Enter Address details"
                                        multiline
                                        />
                                        <FormInput
                                        label="About him/her"
                                        value={formData.description}
                                        onChange={(value) => setFormData({ ...formData, description: value })}  
                                        multiline
                                        />
                                    
                                        
                                </div>                        
                                                              
                                <div className={styles.actions}>
                                    <button type="button" onClick={handleCancel} className={styles.cancelButton}>
                                    Cancel
                                    </button>
                                    <button type="submit" disabled={btnLoading} className={styles.submitButton}>
                                    {btnLoading? "Uploading":(editInvestor ? 'Update Investor' : 'Add Investor')}
                                    </button>
                                </div>
                                
                            </form>
                        </div>  
                        </div>
  )
}

export default AddInvestors
