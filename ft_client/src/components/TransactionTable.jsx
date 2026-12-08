import React from 'react'
import Table from 'react-bootstrap/Table';

const TransactionTable = () => {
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
        <tr>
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
        </tr>
        
        <tr>
          <td>3</td>
          <td>Found on the street</td>
          <td></td>
          <td>$300</td>
        </tr>

        <tr className = "fw-bold text-end">
          <td colSpan={3}>Total Balance</td>
          
          <td colSpan={2}>$3339</td>
        </tr>
      </tbody>
    </Table>
  );
}

export default TransactionTable
