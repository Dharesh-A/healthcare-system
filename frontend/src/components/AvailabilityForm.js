import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { availabilityAPI } from '../services/api';

const AvailabilityForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    availableDate: '',
    startTime: '',
    endTime: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const availabilityData = {
        ...formData,
        providerId: user.id
      };

      await availabilityAPI.addAvailability(availabilityData);
      setFormData({ availableDate: '', startTime: '', endTime: '' });
      onSuccess && onSuccess();
    } catch (err) {
      setError('Failed to add availability.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form.Group className="mb-3">
        <Form.Label>Date</Form.Label>
        <Form.Control
          type="date"
          value={formData.availableDate}
          onChange={(e) => setFormData({...formData, availableDate: e.target.value})}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Start Time</Form.Label>
        <Form.Control
          type="time"
          value={formData.startTime}
          onChange={(e) => setFormData({...formData, startTime: e.target.value})}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>End Time</Form.Label>
        <Form.Control
          type="time"
          value={formData.endTime}
          onChange={(e) => setFormData({...formData, endTime: e.target.value})}
          required
        />
      </Form.Group>

      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? 'Adding...' : 'Add Availability'}
      </Button>
    </Form>
  );
};

export default AvailabilityForm;