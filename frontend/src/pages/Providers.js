import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Form, Alert } from 'react-bootstrap';
import { providerAPI, appointmentAPI } from '../services/api';
import { getUser } from '../utils/auth';

const Providers = () => {
  const user = getUser();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [appointmentData, setAppointmentData] = useState({
    appointmentDate: '',
    notes: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    try {
      const response = await providerAPI.getAllProviders();
      setProviders(response.data);
    } catch (error) {
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async () => {
    try {
      const bookingData = {
        patientId: user.id,
        providerId: selectedProvider.id,
        appointmentDate: appointmentData.appointmentDate,
        notes: appointmentData.notes
      };

      await appointmentAPI.bookAppointment(bookingData);
      setMessage('Appointment booked successfully!');
      setShowModal(false);
      setAppointmentData({ appointmentDate: '', notes: '' });
    } catch (error) {
      setMessage('Error booking appointment. Please try again.');
    }
  };

  const handleInputChange = (e) => {
    setAppointmentData({
      ...appointmentData,
      [e.target.name]: e.target.value
    });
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
          <h1>Healthcare Providers</h1>
          <p className="text-muted">Find and book appointments with our healthcare professionals</p>
        </Col>
      </Row>

      {message && (
        <Row className="mb-4">
          <Col>
            <Alert variant={message.includes('Error') ? 'danger' : 'success'}>
              {message}
            </Alert>
          </Col>
        </Row>
      )}

      <Row>
        {providers.map((provider) => (
          <Col md={6} lg={4} key={provider.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <div className="text-center mb-3">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" 
                       style={{ width: '60px', height: '60px' }}>
                    <i className="fas fa-user-md fa-2x"></i>
                  </div>
                </div>
                
                <h5 className="text-center mb-2">{provider.name}</h5>
                
                <div className="text-center mb-3">
                  <span className={`badge ${provider.role === 'DOCTOR' ? 'bg-primary' : 'bg-success'}`}>
                    {provider.role === 'DOCTOR' ? 'Doctor' : 'Wellness Provider'}
                  </span>
                </div>

                {provider.specialization && (
                  <p className="text-muted text-center mb-3">
                    <strong>Specialization:</strong> {provider.specialization}
                  </p>
                )}

                {provider.phone && (
                  <p className="text-muted text-center mb-3">
                    <i className="fas fa-phone me-2"></i>
                    {provider.phone}
                  </p>
                )}

                <div className="d-grid">
                  <Button
                    variant="primary"
                    onClick={() => {
                      setSelectedProvider(provider);
                      setShowModal(true);
                    }}
                  >
                    Book Appointment
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Book Appointment Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Book Appointment with {selectedProvider?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Appointment Date & Time</Form.Label>
                  <Form.Control
                    type="datetime-local"
                    name="appointmentDate"
                    value={appointmentData.appointmentDate}
                    onChange={handleInputChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Provider</Form.Label>
                  <Form.Control
                    type="text"
                    value={selectedProvider?.name || ''}
                    disabled
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Notes (Optional)</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="notes"
                value={appointmentData.notes}
                onChange={handleInputChange}
                placeholder="Any specific concerns or notes for the provider..."
              />
            </Form.Group>

            <div className="bg-light p-3 rounded">
              <h6>Appointment Details:</h6>
              <p className="mb-1"><strong>Provider:</strong> {selectedProvider?.name}</p>
              <p className="mb-1"><strong>Type:</strong> {selectedProvider?.role === 'DOCTOR' ? 'Medical Consultation' : 'Wellness Session'}</p>
              {selectedProvider?.specialization && (
                <p className="mb-0"><strong>Specialization:</strong> {selectedProvider.specialization}</p>
              )}
            </div>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleBookAppointment}
            disabled={!appointmentData.appointmentDate}
          >
            Book Appointment
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Providers;