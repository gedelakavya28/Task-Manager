import React from 'react';
import { Container, Navbar, Button, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './Navigation.css';

const Navigation = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout?.();
    navigate('/login');
  };

  return (
    <Navbar bg="light" sticky="top" className="navbar-custom">
      <Container>
        <Navbar.Brand href="/tasks" className="fw-bold">
          📋 Task Manager
        </Navbar.Brand>
        <Nav className="ms-auto d-flex align-items-center gap-3">
          {user && (
            <>
              <span className="user-name">{user.name}</span>
              <Button variant="outline-danger" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Navigation;
