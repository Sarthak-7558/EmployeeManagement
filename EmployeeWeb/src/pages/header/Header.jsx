import React from "react";
import { Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <>
      <Navbar bg="primary" variant="dark" expand="lg" className="fixed-top">
        <div className="container-fluid">
          <Navbar.Brand as={Link} to="/">
            <strong>Employee Management System</strong>
          </Navbar.Brand>

          <Nav className="ml-auto">
            <Nav.Link as={Link} to="/" className="nav-link">
              Employees
            </Nav.Link>
            <Nav.Link as={Link} to="/employee" className="nav-link">
              Post Employee
            </Nav.Link>
          </Nav>
        </div>
      </Navbar>
    </>
  );
};

export default Header;



