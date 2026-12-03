import { useMemo, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import EmptyState from "../components/EmptyState.jsx";

const starterPatients = [
  { id: 1, name: "Lucía Méndez", document: "DNI 32.456.789", phone: "+54 11 5555-0101", lastVisit: "10 jun 2026" },
  { id: 2, name: "Carlos Ríos", document: "DNI 28.913.420", phone: "+54 11 5555-0138", lastVisit: "08 jun 2026" },
  { id: 3, name: "Ana Fernández", document: "DNI 35.107.662", phone: "+54 11 5555-0172", lastVisit: "03 jun 2026" },
];

export default function PatientsPage() {
  const [patients, setPatients] = useState(starterPatients);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const filteredPatients = useMemo(
    () => patients.filter((patient) => `${patient.name} ${patient.document}`.toLowerCase().includes(query.toLowerCase())),
    [patients, query],
  );

  function addPatient(event) {
    event.preventDefault();
    setPatients((current) => [
      { id: Date.now(), name, document: "Documento pendiente", phone: phone || "Sin teléfono", lastVisit: "Sin consultas" },
      ...current,
    ]);
    setName("");
    setPhone("");
    setShowForm(false);
  }

  return (
    <>
      <PageHeader
        eyebrow="GESTIÓN DE PACIENTES"
        title="Pacientes"
        description="Consulta los datos y la historia clínica de tus pacientes."
        action={<button className="button button-primary" onClick={() => setShowForm((open) => !open)} type="button">＋ Nuevo paciente</button>}
      />
      {showForm && (
        <form className="panel inline-form" onSubmit={addPatient}>
          <div className="inline-form-title"><h2>Agregar paciente</h2><span>Datos de contacto básicos</span></div>
          <label>Nombre y apellido<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Ej. Martina López" /></label>
          <label>Teléfono<input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+54 11 ..." /></label>
          <button className="button button-primary" type="submit">Guardar paciente</button>
        </form>
      )}
      <section className="panel table-panel">
        <div className="table-toolbar">
          <div><h2>Directorio</h2><p>{patients.length} pacientes registrados</p></div>
          <label className="search-field"><span aria-hidden="true">⌕</span><input aria-label="Buscar paciente" placeholder="Buscar por nombre o documento" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        </div>
        {filteredPatients.length > 0 ? (
          <div className="table-scroll">
            <table>
              <thead><tr><th>Paciente</th><th>Documento</th><th>Teléfono</th><th>Última visita</th><th /></tr></thead>
              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient.id}>
                    <td><span className="table-person"><span className="patient-avatar mint">{patient.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span><strong>{patient.name}</strong></span></td>
                    <td>{patient.document}</td><td>{patient.phone}</td><td>{patient.lastVisit}</td>
                    <td><button className="row-action" type="button" aria-label={`Ver historia clínica de ${patient.name}`}>Ver ficha →</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <EmptyState title="No encontramos pacientes" description="Prueba con otro nombre o documento." />}
      </section>
    </>
  );
}
