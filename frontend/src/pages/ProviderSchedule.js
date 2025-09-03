import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal, Table } from 'react-bootstrap';
import { availabilityAPI } from '../services/api';
import { getUser } from '../utils/auth';
import AvailabilityForm from '../components/AvailabilityForm';

const ProviderSchedule = () => {
  const user = getUser();
  const [availability, setAvailability] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchAvailability();
  }, []);

  const fetchAvailability = async () => {
    try {
      const response = await availabilityAPI.getProviderAvailability(user.id);
      setAvailability(response.data);
    } catch (error) {
      console.error('Error fetching availability:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAvailabilityAdded = () => {
    setShowModal(false);
    fetchAvailability();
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
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1>My Schedule</h1>
              <p className="text-muted">Manage your availability</p>
            </div>
            <Button variant="primary" onClick={() => setShowModal(true)}>
              Add Availability
            </Button>
          </div>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Available Time Slots</h5>
            </Card.Header>
            <Card.Body>
              {availability.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted">No availability set. Add your available time slots.</p>
                </div>
              ) : (
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Start Time</th>
                      <th>End Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {availability.map(slot => (
                      <tr key={slot.id}>
                        <td>{new Date(slot.availableDate).toLocaleDateString()}</td>
                        <td>{slot.startTime}</td>
                        <td>{slot.endTime}</td>
                        <td>
                          <span className={`badge ${slot.isAvailable ? 'bg-success' : 'bg-secondary'}`}>
                            {slot.isAvailable ? 'Available' : 'Booked'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Add Availability Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Availability</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <AvailabilityForm onSuccess={handleAvailabilityAdded} />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default ProviderSchedule;