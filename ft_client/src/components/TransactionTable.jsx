import React from 'react'
import Table from 'react-bootstrap/Table';

const TransactionTable = () => {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>#</th>
          <th>Title</th>
          <th>Out</th>
          <th>In</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Income</td>
          <td>Otto</td>
          <td>@mdo</td>
        </tr>

        <tr>
          <td>2</td>
          <td>Shopping</td>
          <td>Otto</td>
          <td>@mdo</td>
        </tr>
        
        <tr>
          <td>3</td>
          <td>Found on the street</td>
          <td>Otto</td>
          <td>@mdo</td>
        </tr>

        <tr>
          <td>Total Balance</td>
          <td>Salary</td>
          <td></td>
          <td>$3339</td>
        </tr>
      </tbody>
    </Table>
  );
}

export default TransactionTable
