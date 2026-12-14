import React from 'react'
import Table from 'react-bootstrap/Table';
import { useUser } from '../context/userContext';
import { FaCirclePlus } from "react-icons/fa6";
import Form from 'react-bootstrap/Form';
import { useEffect, useState } from 'react';
import { CustomModal } from './CustomModal';

export const TransactionTable = () => {

  const [displayTran, setDisplayTran] = useState([]);
  const {transactions, toggleModal} = useUser();
  useEffect(() => {
    setDisplayTran(transactions);
  }, [transactions]);
  console.log(transactions);
  const balance = displayTran.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount
  }, 0);


  const handleOnsearch = e => {
    const {value} = e.target
    // console.log(value);
    const filteredArg = transactions.filter(({title}) => {
      return title.toLowerCase().includes(value);
    });

      setDisplayTran(filteredArg);

  };

  return (<>
  <div className='d-flex justify-content-between pt-3 mb-4'>
    <div>
      {displayTran.length} transaction(s) found!
    </div>
    <div><Form.Control type="text" onChange={handleOnsearch} /></div>
    <div>
      
      
      <button onClick={() => toggleModal(true)}>
        <FaCirclePlus /> Add New Transaction</button>
    </div>
  </div>
    <Table striped hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Date</th>
          <th>Title</th>
          <th>Out</th>
          <th>In</th>
        </tr>
      </thead>
      <tbody>
        {
          displayTran.length > 0 && displayTran.map((t, i)=> (
          <tr key={t._id}>
          <td>{i + 1}</td>
          <td>{t.createdAt.slice(0, 10)}</td>
          <td>{t.title}</td>
          {t.type === "expenses" && (<>
          <td></td>
          <td className="out">-${t.amount}</td>
          <td></td>
          </>)}
          {t.type === "income" && (<>
          <td className="in">$ {t.amount}</td>
          <td></td>
          </>)}
          
        </tr> ) 
        )}
        {/* <tr>
          <td>1</td>
          <td>20-3-2024</td>
          <td>Salary</td>
          <td></td>
          <td>$3456</td>
        </tr>

        <tr>
          <td>2</td>
          <td>20-3-2024</td>
          <td>Shopping</td>
          <td>$ -345</td>
          <td></td>
        </tr> */}
        
        {/* <tr>
          <td>3</td>
          <td>Found on the street</td>
          <td></td>
          <td>$300</td>
        </tr> */}



        <tr className = "fw-bold text-end">
          <td colSpan={3}>Total Balance</td>
          
          <td colSpan={2}>{displayTran.reduce((acc, t) => { 
          return t.type === 'income' ? acc + t.amount : acc - t.amount }, 0)}{" "} </td>
        </tr>
      </tbody>
    </Table>
    </>
  );
}

export default TransactionTable
