import React, { useState } from 'react';
import useForm from '../hooks/useForm';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import CustomInput from './CustomInput';
import {postNewTransaction} from '../../helper/axiosHelper';
import { toast } from "react-toastify";
import { useUser } from '../context/userContext';

export const initialState = {
  type: "",
  title: "",
  amount: "",
  tdate: "",
}

const TransactionForm = () => {

  const { form, setForm, handleOnChange } = useForm(initialState);
  const { getTransactions, toggleModal } = useUser();

  const handleOnSubmit = async(e) => {
    e.preventDefault()
    console.log(form);

  
  const pending =  postNewTransaction(form);
  toast.promise(pending, {
    pending: "please wait..."
  })

  const { status, message } = await pending;
  toast[status](message);
  if (status === 'success') { 
    setForm(initialState);
    getTransactions(); 

    //close the modal
    toggleModal(false);
  }

  //TODO: call the function to fetch all transaction

  };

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
