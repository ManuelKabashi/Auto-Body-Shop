import React from "react";
import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <Container className="text-center">
        <p className="mb-1">
          &copy; {new Date().getFullYear()} Auto-Body Shop &mdash; Projekti në React + React-Bootstrap (Grupi 46, FIEK)
        </p>
        <small className="text-secondary">
          Manuel Kabashi, Andit Avdijaj, Enis Muslija &amp; Usame Biljibani
        </small>
      </Container>
    </footer>
  );
}

export default Footer;
