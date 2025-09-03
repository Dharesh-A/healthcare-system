import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getUser, isPatient, isProvider, isAdmin } from '../utils/auth';
import { appointmentAPI, wellnessAPI, adminAPI } from '../services/api';

const Dashboard = () => {
  const user = getUser();
  const [stats, setStats] = useState({
    appointments: 0,
    enrollments: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (isPatient()) {
          const appointmentsRes = await appointmentAPI.getPatientAppointments(user.id);
          const enrollmentsRes = await wellnessAPI.getPatientEnrollments(user.id);
          setStats({
            appointments: appointmentsRes.data.length,
            enrollments: enrollmentsRes.data.length
          });
        } else if (isProvider()) {
          const appointmentsRes = await appointmentAPI.getProviderAppointments(user.id);
          setStats({
            appointments: appointmentsRes.data.length,
            enrollments: 0
          });
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    if (user?.id) {
      fetchStats();
    }
  }, [user?.id]);

  const PatientDashboard = () => (
    <Row>
      <Col md={4} className="mb-4">
        <Card className="dashboard-card h-100">
          <Card.Body className="text-center">
            <h3>{stats.appointments}</h3>
            <p>My Appointments</p>
            <Button as={Link} to="/appointments" variant="light" size="sm">
              View All
            </Button>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4} className="mb-4">
        <Card className="dashboard-card h-100">
          <Card.Body className="text-center">
            <h3>{stats.enrollments}</h3>
            <p>Wellness Programs</p>
            <Button as={Link} to="/services" variant="light" size="sm">
              Browse Services
            </Button>
          </Card.Body>
        </Card>
      </Col>
      <Col md={4} className="mb-4">
        <Card className="dashboard-card h-100">
          <Card.Body className="text-center">
            <h3>Book</h3>
            <p>New Appointment</p>
            <Button as={Link} to="/providers" variant="light" size="sm">
              Find Provider
            </Button>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );

  const ProviderDashboard = () => (
    <Row>
      <Col md={6} className="mb-4">
        <Card className="dashboard-card h-100">
          <Card.Body className="text-center">
            <h3>{stats.appointments}</h3>
            <p>My Appointments</p>
            <Button as={Link} to="/my-appointments" variant="light" size="sm">
              View Schedule
            </Button>
          </Card.Body>
        </Card>
      </Col>
      <Col md={6} className="mb-4">
        <Card className="dashboard-card h-100">
          <Card.Body className="text-center">
            <h3>Manage</h3>
            <p>Patient Records</p>
            <Button as={Link} to="/patients" variant="light" size="sm">
              View Patients
            </Button>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1>Welcome back, {user?.name}!</h1>
          <p className="text-muted">
            {isPatient() && 'Manage your health and wellness journey'}
            {isProvider() && 'Manage your appointments and patients'}
            {isAdmin() && 'Monitor and manage the healthcare system'}
          </p>
        </Col>
      </Row>

      {isPatient() && <PatientDashboard />}
      {isProvider() && <ProviderDashboard />}

      <Row className="mt-5">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Quick Actions</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                {isPatient() && (
                  <>
                    <Col md={3} className="mb-2">
                      <Button as={Link} to="/appointments" variant="outline-primary" className="w-100">
                        My Appointments
                      </Button>
                    </Col>
                    <Col md={3} className="mb-2">
                      <Button as={Link} to="/services" variant="outline-success" className="w-100">
                        Wellness Services
                      </Button>
                    </Col>
                    <Col md={3} className="mb-2">
                      <Button as={Link} to="/providers" variant="outline-info" className="w-100">
                        Find Providers
                      </Button>
                    </Col>
                    <Col md={3} className="mb-2">
                      <Button as={Link} to="/health-records" variant="outline-warning" className="w-100">
                        Health Records
                      </Button>
                    </Col>
                  </>
                )}
                {isAdmin() && (
                  <>
                    <Col md={3} className="mb-2">
                      <Button as={Link} to="/admin/dashboard" variant="outline-danger" className="w-100">
                        Admin Dashboard
                      </Button>
                    </Col>
                    <Col md={3} className="mb-2">
                      <Button as={Link} to="/admin/reports" variant="outline-warning" className="w-100">
                        System Reports
                      </Button>
                    </Col>
                    <Col md={3} className="mb-2">
                      <Button as={Link} to="/appointments" variant="outline-primary" className="w-100">
                        All Appointments
                      </Button>
                    </Col>
                    <Col md={3} className="mb-2">
                      <Button as={Link} to="/providers" variant="outline-info" className="w-100">
                        Manage Providers
                      </Button>
                    </Col>
                  </>
                )}
                {isProvider() && (
                  <>
                    <Col md={4} className="mb-2">
                      <Button as={Link} to="/my-appointments" variant="outline-primary" className="w-100">
                        My Appointments
                      </Button>
                    </Col>
                    <Col md={4} className="mb-2">
                      <Button as={Link} to="/schedule" variant="outline-success" className="w-100">
                        Manage Schedule
                      </Button>
                    </Col>
                    <Col md={4} className="mb-2">
                      <Button as={Link} to="/patients" variant="outline-info" className="w-100">
                        My Patients
                      </Button>
                    </Col>
                  </>
                )}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;