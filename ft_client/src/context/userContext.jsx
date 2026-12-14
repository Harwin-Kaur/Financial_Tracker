import { createContext, useState, useContext } from "react";
import  {fetchTransactions}  from "../../helper/axiosHelper.js";

export const UserContext = createContext();

export const UserProvider = ({ children }) => { 

     const [user, setUser] = useState({});
     const [transactions, setTransaction] = useState([]);
     const [show, setShow] = useState(false);

     const toggleModal = (value) => setShow(value);

     const getTransactions = async() => {
          // call axios helper to call api
               // const response = await fetchTransactions();
               // console.log(response);
          const {status, transactions} = await fetchTransactions();

          //receive data and mount to transactions by setTransactions()

          status === 'success' && setTransaction(transactions);
     };   

return (
     //    <UserContext.Provider value={{ name: "Harwin", add: "Launceston"}}>
      <UserContext.Provider value={{ user, setUser, transactions , getTransactions, toggleModal, show}}>
        {children}
        </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext); //useUser custom hook