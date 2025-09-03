import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Modal } from 'react-bootstrap';
import { appointmentAPI, healthRecordAPI } from '../services/api';
import { getUser } from '../utils/auth';
import HealthRecordForm from '../components/HealthRecordForm';

const PatientManagement = () => {
  const user = getUser();
  const [appointments, setAppointments] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showHealthRecordModal, setShowHealthRecordModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProviderAppointments();
  }, []);

  const fetchProviderAppointments = async () => {
    try {
      const response = await appointmentAPI.getProviderAppointments(user.id);
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const uniquePatients = appointments.reduce((acc, appointment) => {
    if (!acc.find(p => p.patientId === appointment.patientId)) {
      acc.push({
        patientId: appointment.patientId,
        patientName: appointment.patient?.name || `Patient ${appointment.patientId}`,
        lastVisit: appointment.appointmentDate,
        status: appointment.status
      });
    }
    return acc;
  }, []);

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
          <h1>My Patients</h1>
          <p className="text-muted">Manage your patient records</p>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">Patient List</h5>
            </Card.Header>
            <Card.Body>
              {uniquePatients.length === 0 ? (
                <div className="text-center py-4">
                  <p className="text-muted">No patients found.</p>
                </div>
              ) : (
                <Table striped bordered hover>
                  <thead>
                    <tr>
                      <th>Patient Name</th>
                      <th>Last Visit</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {uniquePatients.map(patient => (
                      <tr key={patient.patientId}>
                        <td>{patient.patientName}</td>
                        <td>{new Date(patient.lastVisit).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge ${patient.status === 'COMPLETED' ? 'bg-success' : 'bg-warning'}`}>
                            {patient.status}
                          </span>
                        </td>
                        <td>
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => {
                              setSelectedPatient(patient);
                              setShowHealthRecordModal(true);
                            }}
                          >
                            Add Health Record
                          </Button>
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

      {/* Health Record Modal */}
      <Modal show={showHealthRecordModal} onHide={() => setShowHealthRecordModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add Health Record - {selectedPatient?.patientName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <HealthRecordForm
            patientId={selectedPatient?.patientId}
            onSuccess={() => {
              setShowHealthRecordModal(false);
            }}
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default PatientManagement;