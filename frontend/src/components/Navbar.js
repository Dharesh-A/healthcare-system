import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, getUser, removeToken, isPatient, isProvider, isAdmin } from '../utils/auth';

const NavigationBar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    removeToken();
    navigate('/login');
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <i className="fas fa-heartbeat me-2"></i>
          Healthcare System
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {isAuthenticated() && (
              <>
                <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
                {isPatient() && (
                  <>
                    <Nav.Link as={Link} to="/appointments">My Appointments</Nav.Link>
                    <Nav.Link as={Link} to="/services">Wellness Services</Nav.Link>
                    <Nav.Link as={Link} to="/providers">Find Providers</Nav.Link>
                    <Nav.Link as={Link} to="/health-records">Health Records</Nav.Link>
                    <Nav.Link as={Link} to="/payments">Payment History</Nav.Link>
                  </>
                )}
                {isProvider() && (
                  <>
                    <Nav.Link as={Link} to="/my-appointments">My Appointments</Nav.Link>
                    <Nav.Link as={Link} to="/schedule">Availability</Nav.Link>
                    <Nav.Link as={Link} to="/patients">My Patients</Nav.Link>
                  </>
                )}
                {isAdmin() && (
                  <>
                    <Nav.Link as={Link} to="/admin/dashboard">Admin Dashboard</Nav.Link>
                    <Nav.Link as={Link} to="/admin/users">Manage Users</Nav.Link>
                    <Nav.Link as={Link} to="/admin/reports">System Reports</Nav.Link>
                    <Nav.Link as={Link} to="/appointments">All Appointments</Nav.Link>
                  </>
                )}
              </>
            )}
          </Nav>
          
          <Nav>
            {isAuthenticated() ? (
              <>
                <Navbar.Text className="me-3">
                  Welcome, {user?.name}
                </Navbar.Text>
                <Button variant="outline-primary" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;