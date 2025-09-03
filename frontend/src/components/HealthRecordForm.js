import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { healthRecordAPI } from '../services/api';

const HealthRecordForm = ({ patientId, onSuccess }) => {
  const [formData, setFormData] = useState({
    diagnosis: '',
    treatment: '',
    prescription: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const recordData = {
        ...formData,
        patientId,
        providerId: user.id,
        visitDate: new Date().toISOString()
      };

      await healthRecordAPI.addHealthRecord(recordData);
      setFormData({ diagnosis: '', treatment: '', prescription: '', notes: '' });
      onSuccess && onSuccess();
    } catch (err) {
      setError('Failed to add health record.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form.Group className="mb-3">
        <Form.Label>Diagnosis</Form.Label>
        <Form.Control
          type="text"
          value={formData.diagnosis}
          onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Treatment</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={formData.treatment}
          onChange={(e) => setFormData({...formData, treatment: e.target.value})}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Prescription</Form.Label>
        <Form.Control
          as="textarea"
          rows={2}
          value={formData.prescription}
          onChange={(e) => setFormData({...formData, prescription: e.target.value})}
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Notes</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          value={formData.notes}
          onChange={(e) => setFormData({...formData, notes: e.target.value})}
        />
      </Form.Group>

      <Button type="submit" variant="primary" disabled={loading}>
        {loading ? 'Adding...' : 'Add Health Record'}
      </Button>
    </Form>
  );
};

export default HealthRecordForm;