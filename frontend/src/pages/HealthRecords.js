import React, { useState, useEffect } from 'react';
import { Table, Alert, Card } from 'react-bootstrap';
import { healthRecordAPI } from '../services/api';
import { getUser } from '../utils/auth';

const HealthRecords = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHealthRecords();
  }, []);

  const fetchHealthRecords = async () => {
    try {
      const user = getUser();
      const response = await healthRecordAPI.getPatientHealthRecords(user.id);
      setRecords(response.data);
    } catch (err) {
      setError('Failed to load health records.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading health records...</div>;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <div>
      <h2>My Health Records</h2>
      
      {records.length === 0 ? (
        <Alert variant="info">No health records found.</Alert>
      ) : (
        <div>
          {records.map(record => (
            <Card key={record.id} className="mb-3">
              <Card.Header>
                <strong>Visit Date:</strong> {new Date(record.visitDate).toLocaleDateString()}
              </Card.Header>
              <Card.Body>
                <div className="row">
                  <div className="col-md-6">
                    <strong>Diagnosis:</strong>
                    <p>{record.diagnosis}</p>
                  </div>
                  <div className="col-md-6">
                    <strong>Treatment:</strong>
                    <p>{record.treatment}</p>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <strong>Prescription:</strong>
                    <p>{record.prescription}</p>
                  </div>
                  <div className="col-md-6">
                    <strong>Notes:</strong>
                    <p>{record.notes}</p>
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default HealthRecords;