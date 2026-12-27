import React from "react";
import { Card, Badge, Button } from "react-bootstrap";

function SherbimiCard({ sherbimi, eshteZgjedhur, onNdryshoZgjedhjen }) {
  return (
    <Card className={`h-100 shadow-sm ${eshteZgjedhur ? "border-danger border-2" : ""}`}>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <Badge bg="secondary">{sherbimi.kategoriaTekst}</Badge>
          <span className="fw-bold text-danger fs-5">{sherbimi.cmimi} &euro;</span>
        </div>

        <Card.Title className="fs-6 fw-bold">{sherbimi.emri}</Card.Title>
        <Card.Text className="text-muted small flex-grow-1">
          {sherbimi.pershkrimi}
        </Card.Text>

        <div className="small text-secondary mb-3">
          Afati: {sherbimi.dite} ditë &bull; Garancia: {sherbimi.garancia}
        </div>

        <Button
          variant={eshteZgjedhur ? "success" : "outline-danger"}
          size="sm"
          onClick={() => onNdryshoZgjedhjen(sherbimi.kodi)}
        >
          {eshteZgjedhur ? "Zgjedhur (Hiqe)" : "+ Shto në Kalkulator"}
        </Button>
      </Card.Body>
    </Card>
  );
}

export default SherbimiCard;
