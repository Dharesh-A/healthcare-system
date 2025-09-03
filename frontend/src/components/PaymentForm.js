import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { paymentAPI } from '../services/api';

const PaymentForm = ({ appointmentId, serviceId, amount, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const paymentData = {
        patientId: user.id,
        appointmentId,
        serviceId,
        amount
      };

      await paymentAPI.processPayment(paymentData);
      onSuccess && onSuccess();
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}
      
      <div className="mb-3">
  <strong>Amount: ₹{amount} INR</strong>
      </div>
      
      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? 'Processing...' : 'Pay Now'}
      </Button>
    </Form>
  );
};

export default PaymentForm;