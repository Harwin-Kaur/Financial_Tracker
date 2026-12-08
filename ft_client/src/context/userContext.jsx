import { createContext, useState, useContext } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => { 

     const [user, setUser] = useState({});
     const [transactions, setTransaction] = useState([]);

     const getTransactions = () => {
          // call axios helper to call api


          //receive data and mount to transactions by setTransactions()
     }

return (
     //    <UserContext.Provider value={{ name: "Harwin", add: "Launceston"}}>
      <UserContext.Provider value={{ user, setUser, transactions , getTransactions}}>
        {children}
        </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext); //useUser custom hook