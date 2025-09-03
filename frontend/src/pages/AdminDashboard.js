import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import AdminReports from '../components/AdminReports';

const AdminDashboard = () => {
  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1>Admin Dashboard</h1>
          <p className="text-muted">System overview and management</p>
        </Col>
      </Row>
      
      <AdminReports />
    </Container>
  );
};

export default AdminDashboard;