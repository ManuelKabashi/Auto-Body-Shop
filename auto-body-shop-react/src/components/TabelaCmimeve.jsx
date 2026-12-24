import React from "react";
import { Table } from "react-bootstrap";

function TabelaCmimeve({ sherbimet }) {
  const shuma = sherbimet.reduce((acc, s) => acc + s.cmimi, 0);
  const mesatarja = Math.round(shuma / sherbimet.length);

  return (
    <section id="cmimorja" className="my-5">
      <h2 className="h4 fw-bold mb-3">Tabela e Çmimeve Referuese</h2>
      <Table striped bordered hover responsive className="bg-white shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Kodi</th>
            <th>Shërbimi</th>
            <th>Kategoria</th>
            <th>Afati</th>
            <th>Garancia</th>
            <th>Çmimi</th>
          </tr>
        </thead>
        <tbody>
          {sherbimet.map((s) => (
            <tr key={s.kodi}>
              <td><strong>{s.kodi}</strong></td>
              <td>{s.emri}</td>
              <td>{s.kategoriaTekst}</td>
              <td>{s.dite} ditë</td>
              <td>{s.garancia}</td>
              <td><strong>{s.cmimi} &euro;</strong></td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="table-secondary fw-bold">
            <td colSpan={5}>Mesatarja e çmimeve të shërbimeve</td>
            <td>{mesatarja} &euro;</td>
          </tr>
        </tfoot>
      </Table>
    </section>
  );
}

export default TabelaCmimeve;
