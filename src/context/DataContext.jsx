import { createContext, useContext, useEffect, useState } from 'react'
import API from '../axios'
import { useAuth } from './AuthContext'

const DataContext = createContext()

export const DataProvider = ({ children }) => {
  const {user} = useAuth(); // get logged in user
  const [investorContext,setInvestorContext] = useState([]);
  const [summaryContext,setSummaryContext] = useState([]);
  const [individualSummaryContext,setIndividualSummaryContext] = useState([]);
  const [individualReturnsContext,setIndividualReturnsContext] = useState([]);
  const [userContext,setUserContext] =useState('');
  const [allUserContext,setAllUserContext] = useState([]);
  
  useEffect(() => {
    if (user) { // ✅ Only fetch after login
      if(user?.role==="Admin"){
        fetchInvestorData();
        fetchAllUserData();
      }
      
      fetchSummaryData();
      fetchIndividualSummaryData();
      fetchIndividualReturnsData();
      fetchUserData();
    } else {
      setInvestorContext([]); // optional: clear data on logout
      setSummaryContext([]);
      setIndividualSummaryContext([]);
      setIndividualReturnsContext([]);
      setUserContext("");
      setAllUserContext([]);
      
    }
   
  }, [user]); // ✅ rerun whenever login/logout happens

// Get all Investor data
  const fetchInvestorData = async () => {
    try {
      const res = await API.get('/investor')
      const sorted = res.data.sort((a, b) => a.createdAt-b.createdAt)
      setInvestorContext(sorted);
    } catch (err) {
      console.error('Failed to load investors:', err)
    }
  }

  // get user's Investor data
  const fetchUserData = async ()=>{
    if(user.role==="Investor"){ 
    try {
      const res = await API.get(`/investor/${user.investorId}`)
        setUserContext(res.data);
      
    } catch (err) {
      console.error('Failed to load investor:', err)
    }
      }
  }


  // get all user data
  const fetchAllUserData = async()=>{
    try{
      const res = await API.get(`/auth/getUser`);
      setAllUserContext(res.data);
      
    }catch(error){
      console.error('Failed to Load user data:',error);
    }
  }
  //get all Summary data
  const fetchSummaryData = async()=>{
    try{
      const res = await API.get('/summary');
      const sorted = res.data.sort((a, b) => {
          const startA = parseInt(a.year.split("-")[0]);  // 2024
          const startB = parseInt(b.year.split("-")[0]);  // 2023
          return startA - startB; // Ascending order
        });
      setSummaryContext(sorted);
     
    }catch(error){
      console.error("Failed to load Summary in Data Context:",error);
    }
  }

  //get all task data
  const fetchIndividualReturnsData = async()=>{
    try {
            const res= await API.get("/individualReturn");
            const sorted = res.data.sort((a, b) => {
                const startA = parseInt(a.yearSummaryId.year.split("-")[0]);  // 2024
                const startB = parseInt(b.yearSummaryId.year.split("-")[0]);  // 2023
                return startA - startB; // Ascending order
              });
            setIndividualReturnsContext(sorted);
           
            }
        catch (error) {
            console.error("Error fetching Returns in Data Context:", error);
            }

  }

  // get all phase data
  const fetchIndividualSummaryData = async()=>{

    try {
           const res=  await API.get("/individualSummary");
           const sorted = res.data.sort((a,b)=>a.createdAt-b.createdAt)
           setIndividualSummaryContext(sorted);
         
           
            }
        catch (error) {
            console.error("Error fetching Individual Summary in Data Context:", error);
            }
  }


  return (
    <DataContext.Provider value={{
      investorContext,setInvestorContext,summaryContext,setSummaryContext,individualSummaryContext,setIndividualSummaryContext,
      individualReturnsContext,setIndividualReturnsContext,userContext,setUserContext,allUserContext,setAllUserContext}}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => useContext(DataContext)
