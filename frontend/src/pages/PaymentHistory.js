import React, { useState, useEffect } from 'react';
import { Table, Alert, Badge } from 'react-bootstrap';
import { paymentAPI } from '../services/api';
import { getUser } from '../utils/auth';

const PaymentHistory = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const user = getUser();
      const response = await paymentAPI.getPatientPayments(user.id);
      setPayments(response.data);
    } catch (err) {
      setError('Failed to load payment history.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const variant = status === 'SUCCESS' ? 'success' : 
                   status === 'PENDING' ? 'warning' : 'danger';
    return <Badge bg={variant}>{status}</Badge>;
  };

  if (loading) return <div>Loading payments...</div>;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <div>
      <h2>Payment History</h2>
      
      {payments.length === 0 ? (
        <Alert variant="info">No payments found.</Alert>
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(payment => (
              <tr key={payment.id}>
                <td>{payment.transactionId}</td>
                <td>₹{payment.amount} INR</td>
                <td>{new Date(payment.paymentDate).toLocaleDateString()}</td>
                <td>{getStatusBadge(payment.paymentStatus)}</td>
                <td>{payment.appointmentId ? 'Appointment' : 'Wellness Service'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </div>
  );
};

export default PaymentHistory;