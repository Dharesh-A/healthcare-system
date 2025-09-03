import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <h1 className="display-4 fw-bold mb-4">
                Your Health, Our Priority
              </h1>
              <p className="lead mb-4">
                Comprehensive healthcare and wellness management system designed to 
                connect patients with healthcare providers and wellness services.
              </p>
              <div className="d-flex gap-3">
                {!isAuthenticated() ? (
                  <>
                    <Button as={Link} to="/register" variant="light" size="lg">
                      Get Started
                    </Button>
                    <Button as={Link} to="/login" variant="outline-light" size="lg">
                      Sign In
                    </Button>
                  </>
                ) : (
                  <Button as={Link} to="/dashboard" variant="light" size="lg">
                    Go to Dashboard
                  </Button>
                )}
              </div>
            </Col>
            <Col lg={6} className="text-center">
              <div className="bg-white bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center" 
                   style={{ width: '300px', height: '300px' }}>
                <i className="fas fa-heartbeat" style={{ fontSize: '8rem' }}></i>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h2 className="display-5 fw-bold mb-3">Our Services</h2>
              <p className="lead text-muted">
                Comprehensive healthcare solutions for patients and providers
              </p>
            </Col>
          </Row>

          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-calendar-check fa-2x"></i>
                  </div>
                  <h4>Appointment Booking</h4>
                  <p className="text-muted">
                    Easy online appointment scheduling with healthcare providers. 
                    Book, reschedule, or cancel appointments with just a few clicks.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-leaf fa-2x"></i>
                  </div>
                  <h4>Wellness Programs</h4>
                  <p className="text-muted">
                    Comprehensive wellness services including fitness programs, 
                    therapy sessions, and health tracking to improve your well-being.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card className="h-100 text-center border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                       style={{ width: '80px', height: '80px' }}>
                    <i className="fas fa-user-md fa-2x"></i>
                  </div>
                  <h4>Expert Providers</h4>
                  <p className="text-muted">
                    Connect with qualified doctors and wellness providers. 
                    Access their profiles, specializations, and availability.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Statistics Section */}
      <section className="bg-light py-5">
        <Container>
          <Row className="text-center">
            <Col md={3} className="mb-4">
              <div className="display-4 fw-bold text-primary">500+</div>
              <p className="text-muted">Happy Patients</p>
            </Col>
            <Col md={3} className="mb-4">
              <div className="display-4 fw-bold text-success">50+</div>
              <p className="text-muted">Healthcare Providers</p>
            </Col>
            <Col md={3} className="mb-4">
              <div className="display-4 fw-bold text-info">20+</div>
              <p className="text-muted">Wellness Programs</p>
            </Col>
            <Col md={3} className="mb-4">
              <div className="display-4 fw-bold text-warning">24/7</div>
              <p className="text-muted">Support Available</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center">
            <Col>
              <h2 className="display-5 fw-bold mb-3">Ready to Get Started?</h2>
              <p className="lead text-muted mb-4">
                Join thousands of patients who trust us with their healthcare journey
              </p>
              {!isAuthenticated() && (
                <Button as={Link} to="/register" variant="primary" size="lg">
                  Create Your Account
                </Button>
              )}
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default Home;