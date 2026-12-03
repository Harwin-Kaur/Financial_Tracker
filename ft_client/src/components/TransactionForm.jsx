import React, { useState } from 'react';
import useForm from '../hooks/useForm';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import CustomInput from './CustomInput';

export const initialState = {
  type: "",
  title: "",
  amount: "",
  tdate: "",
}

const TransactionForm = () => {

  const { form, setForm, handleOnChange } = useForm(initialState);

  const handleOnSubmit = e => {
    e.preventDefault()
    console.log(form);
  }

  const fields = [
    {label: "Name",
    placeholder: "John",
    required: true,
    type: "text",
    name: "name"
  },
  {
    label: "Title",
    placeholder: "Salary",
    required: true,
    type: "text",
    name: "title",
    value: form.title
  },
{
    label: "Amount",
    placeholder: "44",
    required: true,
    type: "number",
    name: "amount",
    value: form.amount,
  },
{
    label: "Transaction Date",
    
    required: true,
    type: "date",
    name: "tdate",
    value: form.tdate,

  }];
  return <div className='border p-4 rounded'>
        <h4 className='mb-5'>Add Your Transaction</h4>
       <Form onSubmit = {handleOnSubmit}>
        <Form.Group className="mb-3">
        <Form.Label>Transaction Type</Form.Label>
        <Form.Select name='type' onChange={handleOnChange}>
            <option value="">-- Select --</option>
            <option value="income">Income</option>
            <option value="expenses">Expenses</option>
        </Form.Select>
      </Form.Group>

       {fields.map((input) => (<CustomInput key={input.name} {...input} onChange={handleOnChange}/>))}

      <div className="d-grid">
        <Button variant="primary" type="submit">Submit</Button>
        </div>
    </Form>
    </div>
}

export default TransactionForm
