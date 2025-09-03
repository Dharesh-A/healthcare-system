import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Alert, Badge } from 'react-bootstrap';
import { wellnessAPI } from '../services/api';
import { getUser } from '../utils/auth';
import PaymentForm from '../components/PaymentForm';

const WellnessServices = () => {
  const user = getUser();
  const [services, setServices] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [message, setMessage] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [servicesRes, enrollmentsRes] = await Promise.all([
        wellnessAPI.getAllServices(),
        wellnessAPI.getPatientEnrollments(user.id)
      ]);
      setServices(servicesRes.data);
      setEnrollments(enrollmentsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    setShowModal(false);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = async () => {
    try {
      await wellnessAPI.enrollInService({
        patientId: user.id,
        serviceId: selectedService.id
      });
      setMessage('Successfully enrolled in the wellness service!');
      setShowPaymentModal(false);
      fetchData(); // Refresh data
    } catch (error) {
      setMessage('Error enrolling in service. Please try again.');
    }
  };

  const isEnrolled = (serviceId) => {
    return enrollments.some(enrollment => enrollment.service?.id === serviceId);
  };

  const getEnrollmentProgress = (serviceId) => {
    const enrollment = enrollments.find(e => e.service?.id === serviceId);
    return enrollment ? enrollment.progress : 0;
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
          <h1>Wellness Services</h1>
          <p className="text-muted">Explore our wellness programs and track your progress</p>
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

      {/* My Enrollments */}
      {enrollments.length > 0 && (
        <>
          <Row className="mb-4">
            <Col>
              <h3>My Wellness Programs</h3>
            </Col>
          </Row>
          <Row className="mb-5">
            {enrollments.map((enrollment) => (
              <Col md={6} lg={4} key={enrollment.id} className="mb-4">
                <Card className="service-card h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h5>{enrollment.service?.name}</h5>
                      <Badge bg="success">Enrolled</Badge>
                    </div>
                    
                    <p className="text-muted mb-3">{enrollment.service?.description}</p>
                    
                    <div className="mb-3">
                      <div className="d-flex justify-content-between mb-1">
                        <small>Progress</small>
                        <small>{enrollment.progress}%</small>
                      </div>
                      <div className="progress">
                        <div
                          className="progress-bar bg-success"
                          role="progressbar"
                          style={{ width: `${enrollment.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="row text-center">
                      <div className="col-6">
                        <small className="text-muted">Start Date</small>
                        <div>{new Date(enrollment.startDate).toLocaleDateString()}</div>
                      </div>
                      <div className="col-6">
                        <small className="text-muted">End Date</small>
                        <div>{new Date(enrollment.endDate).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}

      {/* Available Services */}
      <Row className="mb-4">
        <Col>
          <h3>Available Services</h3>
        </Col>
      </Row>

      <Row>
        {services.map((service) => (
          <Col md={6} lg={4} key={service.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <div className="text-center mb-3">
                  <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center" 
                       style={{ width: '60px', height: '60px' }}>
                    <i className="fas fa-leaf fa-2x"></i>
                  </div>
                </div>
                
                <h5 className="text-center mb-3">{service.name}</h5>
                
                <p className="text-muted mb-3">{service.description}</p>
                
                <div className="row text-center mb-3">
                  <div className="col-6">
                    <small className="text-muted">Duration</small>
                    <div><strong>{service.duration} days</strong></div>
                  </div>
                  <div className="col-6">
                    <small className="text-muted">Fee (INR Rupees)</small>
                    <div><strong>₹{service.fee}</strong></div>
                  </div>
                </div>

                <div className="d-grid">
                  {isEnrolled(service.id) ? (
                    <Button variant="outline-success" disabled>
                      <i className="fas fa-check me-2"></i>
                      Enrolled
                    </Button>
                  ) : (
                    <Button
                      variant="success"
                      onClick={() => {
                        setSelectedService(service);
                        setShowModal(true);
                      }}
                    >
                      Enroll Now
                    </Button>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Enrollment Confirmation Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Enroll in {selectedService?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="text-center mb-4">
            <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center" 
                 style={{ width: '80px', height: '80px' }}>
              <i className="fas fa-leaf fa-3x"></i>
            </div>
          </div>
          
          <h5 className="text-center mb-3">{selectedService?.name}</h5>
          <p className="text-muted mb-4">{selectedService?.description}</p>
          
          <div className="bg-light p-3 rounded">
            <div className="row">
              <div className="col-6">
                <strong>Duration:</strong> {selectedService?.duration} days
              </div>
              <div className="col-6">
                <strong>Fee (INR Rupees):</strong> ₹{selectedService?.fee}
              </div>
            </div>
          </div>
          
          <div className="mt-3">
            <p className="small text-muted">
              By enrolling, you agree to participate in this wellness program for the specified duration.
              You can track your progress in the "My Wellness Programs" section.
            </p>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleEnroll}>
            Confirm Enrollment
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Payment Modal */}
      <Modal show={showPaymentModal} onHide={() => setShowPaymentModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Payment for {selectedService?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <PaymentForm
            serviceId={selectedService?.id}
            amount={selectedService?.fee}
            onSuccess={handlePaymentSuccess}
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default WellnessServices;