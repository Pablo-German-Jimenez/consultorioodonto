import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";

const times = [
  { time: "09:00", patient: "Lucía Méndez", reason: "Control general", status: "Confirmada" },
  { time: "10:30", patient: "Carlos Ríos", reason: "Limpieza dental", status: "En sala de espera" },
  { time: "12:00", patient: "Ana Fernández", reason: "Seguimiento", status: "Confirmada" },
  { time: "15:30", patient: "Marcos Díaz", reason: "Primera consulta", status: "Pendiente" },
];

export default function ConsultationsPage() {
  const [selectedDate, setSelectedDate] = useState("2026-06-12");
  return (
    <>
      <PageHeader eyebrow="AGENDA" title="Consultas" description="Organiza las citas y registra la atención de cada paciente." action={<button className="button button-primary" type="button">＋ Nueva consulta</button>} />
      <section className="panel table-panel">
        <div className="table-toolbar">
          <div><h2>Agenda de consultas</h2><p>4 citas programadas</p></div>
          <label className="date-field">Fecha <input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} /></label>
        </div>
        <div className="consultation-list">
          {times.map((item) => (
            <article className="consultation-row" key={item.time}>
              <time className="consultation-time">{item.time}</time><span className="timeline-dot" />
              <div className="consultation-detail"><strong>{item.patient}</strong><span>{item.reason}</span></div>
              <span className={`status-pill ${item.status === "En sala de espera" ? "status-waiting" : item.status === "Pendiente" ? "status-pending" : ""}`}>{item.status}</span>
              <button className="row-action" type="button">Abrir ficha →</button>
            </article>
          ))}
        </div>
        <p className="prototype-note">La agenda muestra información de ejemplo; todavía no está conectada a una base de datos.</p>
      </section>
      <section className="panel note-panel">
        <div className="note-symbol">✎</div>
        <div><h2>Historia clínica</h2><p>Al abrir una consulta podrás registrar motivo, antecedentes, diagnóstico y tratamiento indicado.</p></div>
        <span className="coming-soon">Próximamente</span>
      </section>
    </>
  );
}
