import React from 'react'
import Table from 'react-bootstrap/Table';
import { useUser } from '../context/userContext';

const TransactionTable = () => {

  const {transactions} = useUser();
  console.log(transactions);
  const balance = transactions.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount
  }, 0);

  return (
    <Table striped bordered hover>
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
          transactions.length > 0 && transactions.map((t, i)=> (
          <tr key={t._id}>
          <td>{i + 1}</td>
          <td>{t.createdAt.slice(0, 10)}</td>
          <td>{t.title}</td>
          {t.type === "expenses" && (<>
          <td></td>
          <td>-${t.amount}</td>
          <td></td>
          </>)}
          {t.type === "income" && (<>
          <td>$ {t.amount}</td>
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
          
          <td colSpan={2}>${balance}</td>
        </tr>
      </tbody>
    </Table>
  );
}

export default TransactionTable
