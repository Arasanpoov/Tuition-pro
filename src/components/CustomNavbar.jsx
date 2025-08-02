import React, { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";

function CustomNavbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          <img
            src="/images/loimg.png"
            alt="Logo"
            height="60"
            className="d-inline-block align-top rounded-circle"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" className="p-3">Home</Nav.Link>

            <div
              className="nav-item dropdown p-2"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
              style={{ position: "relative" }}
            >
              <span className="nav-link text-white dropdown-toggle">About</span>
              {showDropdown && (
                <div className="dropdown-menu show" style={{ backgroundColor: "#343a40" }}>
                  <NavLink className="dropdown-item text-white" to="/about-us">About Us</NavLink>
                  <NavLink className="dropdown-item text-white" to="/faq">FAQ's</NavLink>
                </div>
              )}
            </div>

            <Nav.Link as={NavLink} to="/subjects" className="p-3">Subjects</Nav.Link>
            <Nav.Link as={NavLink} to="/courses" className="p-3">Courses</Nav.Link>
            <Nav.Link as={NavLink} to="/become-teacher" className="p-3">Become a Teacher</Nav.Link>
            <Nav.Link as={NavLink} to="/contact" className="p-3">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;
