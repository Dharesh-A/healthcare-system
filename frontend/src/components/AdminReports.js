import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Alert } from 'react-bootstrap';
import { adminAPI } from '../services/api';

const AdminReports = () => {
  const [reports, setReports] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await adminAPI.getReports();
      setReports(response.data);
    } catch (err) {
      setError('Failed to load reports.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading reports...</div>;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <div>
      <h2>System Reports</h2>
      
      <Row className="mb-4">
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Patients</Card.Title>
              <h3 className="text-primary">{reports?.totalPatients || 0}</h3>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Providers</Card.Title>
              <h3 className="text-success">{reports?.totalProviders || 0}</h3>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Appointments</Card.Title>
              <h3 className="text-info">{reports?.totalAppointments || 0}</h3>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={3}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>Total Enrollments</Card.Title>
              <h3 className="text-warning">{reports?.totalEnrollments || 0}</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {reports?.usersByRole && (
        <Card className="mb-4">
          <Card.Header>Users by Role</Card.Header>
          <Card.Body>
            {Object.entries(reports.usersByRole).map(([role, count]) => (
              <div key={role} className="d-flex justify-content-between">
                <span>{role}:</span>
                <strong>{count}</strong>
              </div>
            ))}
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default AdminReports;