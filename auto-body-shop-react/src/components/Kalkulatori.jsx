import React from "react";
import { Card, Row, Col, Form, Button, ListGroup, Alert } from "react-bootstrap";

function Kalkulatori({
  teZgjedhura,
  tipiVetures,
  setTipiVetures,
  llojiBojes,
  setLlojiBojes,
  onPastro
}) {
  const cmimiBaze = teZgjedhura.reduce((shuma, s) => shuma + s.cmimi, 0);
  const diteTotal = teZgjedhura.reduce((shuma, s) => shuma + s.dite, 0);
  const shtesa = teZgjedhura.length > 0 ? Math.round(cmimiBaze * (tipiVetures - 1) + llojiBojes) : 0;
  const nentotali = cmimiBaze + shtesa;
  const zbritja = teZgjedhura.length >= 3 ? Math.round(nentotali * 0.1) : 0;
  const totali = nentotali - zbritja;

  return (
    <section id="kalkulatori" className="my-5">
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h2 className="h4 fw-bold mb-2">Kalkulatori i Kostos së Riparimit</h2>
          <p className="text-muted mb-4">
            Zgjidhni shërbimet nga kartat më lart. Për 3 ose më shumë shërbime aplikohet automatikisht 10% zbritje.
          </p>

          <Row className="g-4">
            <Col md={7}>
              <h3 className="h6 fw-bold mb-2">Shërbimet e zgjedhura ({teZgjedhura.length})</h3>
              {teZgjedhura.length === 0 ? (
                <Alert variant="secondary">
                  Nuk keni zgjedhur ende asnjë shërbim. Klikoni "+ Shto në Kalkulator" te kartat më lart.
                </Alert>
              ) : (
                <ListGroup className="mb-3">
                  {teZgjedhura.map((s) => (
                    <ListGroup.Item key={s.kodi} className="d-flex justify-content-between">
                      <span>{s.emri}</span>
                      <strong>{s.cmimi} &euro;</strong>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}

              <Row className="g-3">
                <Col sm={6}>
                  <Form.Group controlId="tipiVeturesReact">
                    <Form.Label className="fw-bold small">Tipi i Veturës</Form.Label>
                    <Form.Select
                      value={tipiVetures}
                      onChange={(e) => setTipiVetures(Number(e.target.value))}
                    >
                      <option value={1}>Sedan / Hatchback (Standard)</option>
                      <option value={1.15}>SUV / Xhip (+15%)</option>
                      <option value={1.25}>Furgon / Veturë e madhe (+25%)</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col sm={6}>
                  <Form.Group controlId="llojiBojesReact">
                    <Form.Label className="fw-bold small">Lloji i Bojës</Form.Label>
                    <Form.Select
                      value={llojiBojes}
                      onChange={(e) => setLlojiBojes(Number(e.target.value))}
                    >
                      <option value={0}>Standarde / Pa lyerje (+0 €)</option>
                      <option value={35}>Metalike (+35 €)</option>
                      <option value={70}>Perla / Speciale (+70 €)</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
            </Col>

            <Col md={5}>
              <Card bg="light" className="h-100">
                <Card.Body>
                  <h3 className="h5 fw-bold mb-3">Përmbledhja</h3>
                  <div className="d-flex justify-content-between py-2 border-bottom">
                    <span>Çmimi bazë:</span>
                    <strong>{cmimiBaze} &euro;</strong>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-bottom">
                    <span>Shtesa (veturë &amp; bojë):</span>
                    <strong>+{shtesa} &euro;</strong>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-bottom">
                    <span>Zbritja (3+ shërbime -10%):</span>
                    <strong className="text-success">{zbritja > 0 ? `-${zbritja} €` : "0 €"}</strong>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-bottom">
                    <span>Kohëzgjatja e përafërt:</span>
                    <strong>{diteTotal} ditë</strong>
                  </div>
                  <div className="d-flex justify-content-between pt-3 fs-4 fw-bold text-danger">
                    <span>Totali:</span>
                    <span>{totali} &euro;</span>
                  </div>

                  <Button variant="outline-secondary" className="w-100 mt-3" onClick={onPastro}>
                    Pastro Zgjedhjet
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Card.Body>
      </Card>
    </section>
  );
}

export default Kalkulatori;
