import React from "react";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";

function NavbarMenu({ numriZgjedhur }) {
  return (
    <Navbar bg="dark" variant="dark" expand="md" sticky="top" className="border-bottom border-danger border-3">
      <Container>
        <Navbar.Brand href="#katalogu" className="fw-bold">
          AUTO-BODY <span className="text-danger">SHOP</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto align-items-md-center">
            <Nav.Link href="#katalogu">Shërbimet</Nav.Link>
            <Nav.Link href="#kalkulatori">
              Kalkulatori{" "}
              <Badge bg="danger" pill>
                {numriZgjedhur}
              </Badge>
            </Nav.Link>
            <Nav.Link href="#cmimorja">Çmimorja</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarMenu;
