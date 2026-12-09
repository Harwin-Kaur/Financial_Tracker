import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import TransactionTable from '../components/TransactionTable';
import TransactionForm from '../components/TransactionForm';
import { useUser } from '../context/userContext';
import { useEffect } from 'react';


const Transaction = () => {
    const {getTransactions} = useUser();
    useEffect(() => {
        getTransactions()
    }, []);

    return (
    <Container className="p-5">
        <Row className= "bg-dark mt-5 p-5 rounded">
            <Col>
            <TransactionForm />
            <hr />
            <TransactionTable />
            </Col>
        </Row>
    </Container>
    )
};

export default Transaction;