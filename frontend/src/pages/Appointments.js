import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form } from 'react-bootstrap';
import { appointmentAPI } from '../services/api';
import { getUser, isPatient, isProvider, isAdmin } from '../utils/auth';
import HealthRecordForm from '../components/HealthRecordForm';

const Appointments = () => {
  const user = getUser();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showHealthRecordModal, setShowHealthRecordModal] = useState(false);

  useEffect(() => {
    fetchAppointments();
  }, [user?.id]);

  const fetchAppointments = async () => {
    try {
      let response;
      if (isPatient()) {
        response = await appointmentAPI.getPatientAppointments(user.id);
      } else if (isProvider()) {
        response = await appointmentAPI.getProviderAppointments(user.id);
      } else if (isAdmin()) {
        response = await appointmentAPI.getAllAppointments();
      }
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appointmentId, status) => {
    try {
      await appointmentAPI.updateAppointmentStatus(appointmentId, status);
      fetchAppointments();
      setShowModal(false);
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  const getStatusBadge = (status) => {
    const variants = {
      PENDING: 'warning',
      CONFIRMED: 'info',
      COMPLETED: 'success',
      CANCELLED: 'danger'
    };
    return <Badge bg={variants[status]}>{status}</Badge>;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="loading-spinner">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h1>
            {isPatient() ? 'My Appointments' : isProvider() ? 'My Schedule' : 'All Appointments'}
          </h1>
          <p className="text-muted">
            {isPatient() ? 'View and manage your appointments' : 
             isProvider() ? 'Manage your patient appointments' :
             'Monitor all system appointments'}
          </p>
        </Col>
      </Row>

      <Row>
        {appointments.length === 0 ? (
          <Col>
            <Card className="text-center py-5">
              <Card.Body>
                <h5>No appointments found</h5>
                <p className="text-muted">
                  {isPatient() ? 'Book your first appointment to get started' : 'No appointments scheduled'}
                </p>
              </Card.Body>
            </Card>
          </Col>
        ) : (
          appointments.map((appointment) => (
            <Col md={6} lg={4} key={appointment.id} className="mb-4">
              <Card className="appointment-card h-100">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <h6 className="mb-0">
                      {isPatient() ? appointment.provider?.name : appointment.patient?.name}
                    </h6>
                    {getStatusBadge(appointment.status)}
                  </div>
                  
                  <p className="text-muted mb-2">
                    <i className="fas fa-calendar me-2"></i>
                    {formatDate(appointment.appointmentDate)}
                  </p>
                  
                  {appointment.notes && (
                    <p className="small text-muted mb-3">
                      <strong>Notes:</strong> {appointment.notes}
                    </p>
                  )}
                  
                  {isProvider() && appointment.status === 'PENDING' && (
                    <div className="d-grid gap-2">
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleStatusUpdate(appointment.id, 'CONFIRMED')}
                      >
                        Confirm
                      </Button>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleStatusUpdate(appointment.id, 'CANCELLED')}
                      >
                        Cancel
                      </Button>
                    </div>
                  )}
                  
                  {isProvider() && appointment.status === 'CONFIRMED' && (
                    <div className="d-grid gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          setSelectedAppointment(appointment);
                          setShowModal(true);
                        }}
                      >
                        Mark Complete
                      </Button>
                      <Button
                        variant="outline-info"
                        size="sm"
                        onClick={() => {
                          setSelectedAppointment(appointment);
                          setShowHealthRecordModal(true);
                        }}
                      >
                        Add Health Record
                      </Button>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>

      {/* Complete Appointment Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Complete Appointment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Treatment Notes</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Enter treatment notes..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button
            variant="success"
            onClick={() => handleStatusUpdate(selectedAppointment?.id, 'COMPLETED')}
          >
            Mark Complete
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Health Record Modal */}
      <Modal show={showHealthRecordModal} onHide={() => setShowHealthRecordModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add Health Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <HealthRecordForm
            patientId={selectedAppointment?.patientId}
            onSuccess={() => {
              setShowHealthRecordModal(false);
              // Optionally show success message
            }}
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Appointments;