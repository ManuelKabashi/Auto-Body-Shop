import React, { useState } from "react";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import NavbarMenu from "./components/NavbarMenu";
import SherbimiCard from "./components/SherbimiCard";
import Kalkulatori from "./components/Kalkulatori";
import TabelaCmimeve from "./components/TabelaCmimeve";
import Footer from "./components/Footer";
import { KATEGORITE, SHERBIMET } from "./data/sherbimet";

function App() {
  const [kategoria, setKategoria] = useState("te-gjitha");
  const [kerkimi, setKerkimi] = useState("");
  const [kodeZgjedhura, setKodeZgjedhura] = useState(["SH-03"]);
  const [tipiVetures, setTipiVetures] = useState(1);
  const [llojiBojes, setLlojiBojes] = useState(0);

  const sherbimetFiltruara = SHERBIMET.filter((s) => {
    const perputhetKat = kategoria === "te-gjitha" || s.kategoria === kategoria;
    const teksti = kerkimi.trim().toLowerCase();
    const perputhetKerkimi =
      s.emri.toLowerCase().includes(teksti) ||
      s.pershkrimi.toLowerCase().includes(teksti);
    return perputhetKat && perputhetKerkimi;
  });

  const sherbimetZgjedhura = SHERBIMET.filter((s) => kodeZgjedhura.includes(s.kodi));

  function ndryshoZgjedhjen(kodi) {
    if (kodeZgjedhura.includes(kodi)) {
      setKodeZgjedhura(kodeZgjedhura.filter((item) => item !== kodi));
    } else {
      setKodeZgjedhura([...kodeZgjedhura, kodi]);
    }
  }

  function pastroKalkulatorin() {
    setKodeZgjedhura([]);
    setTipiVetures(1);
    setLlojiBojes(0);
  }

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <NavbarMenu numriZgjedhur={sherbimetZgjedhura.length} />

      <div className="bg-dark text-white py-4">
        <Container>
          <h1 className="h2 fw-bold">Shërbimet, Çmimorja &amp; Kalkulatori</h1>
          <p className="mb-0 text-light">
            Replikimi i faqes së Shërbimeve nga projekti kryesor Auto-Body Shop duke përdorur React dhe React-Bootstrap.
          </p>
        </Container>
      </div>

      <main className="flex-grow-1">
        <Container className="py-4" id="katalogu">
          {/* Filtrat dhe kerkimi */}
          <div className="bg-white p-3 rounded border mb-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div className="d-flex flex-wrap gap-2">
              {KATEGORITE.map((kat) => (
                <Button
                  key={kat.celesi}
                  size="sm"
                  variant={kategoria === kat.celesi ? "danger" : "outline-secondary"}
                  onClick={() => setKategoria(kat.celesi)}
                >
                  {kat.emri}
                </Button>
              ))}
            </div>

            <Form.Control
              type="text"
              size="sm"
              placeholder="Kërko shërbim..."
              style={{ maxWidth: "240px" }}
              value={kerkimi}
              onChange={(e) => setKerkimi(e.target.value)}
            />
          </div>

          <p className="text-muted small mb-3">
            Po shfaqen <strong>{sherbimetFiltruara.length}</strong> nga {SHERBIMET.length} shërbime.
          </p>

          {/* Kartat e sherbimeve */}
          <Row className="g-3">
            {sherbimetFiltruara.map((s) => (
              <Col key={s.kodi} xs={12} sm={6} lg={3}>
                <SherbimiCard
                  sherbimi={s}
                  eshteZgjedhur={kodeZgjedhura.includes(s.kodi)}
                  onNdryshoZgjedhjen={ndryshoZgjedhjen}
                />
              </Col>
            ))}
          </Row>

          {/* Kalkulatori */}
          <Kalkulatori
            teZgjedhura={sherbimetZgjedhura}
            tipiVetures={tipiVetures}
            setTipiVetures={setTipiVetures}
            llojiBojes={llojiBojes}
            setLlojiBojes={setLlojiBojes}
            onPastro={pastroKalkulatorin}
          />

          {/* Tabela e cmimeve */}
          <TabelaCmimeve sherbimet={SHERBIMET} />
        </Container>
      </main>

      <Footer />
    </div>
  );
}

export default App;
