import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";

const appointments = [
  { time: "09:00", initials: "LM", name: "Lucía Méndez", reason: "Control general", color: "lavender" },
  { time: "10:30", initials: "CR", name: "Carlos Ríos", reason: "Limpieza dental", color: "peach" },
  { time: "12:00", initials: "AF", name: "Ana Fernández", reason: "Consulta de seguimiento", color: "mint" },
];
const today = new Intl.DateTimeFormat("es-AR", {
  weekday: "long",
  day: "numeric",
  month: "long",
}).format(new Date()).toUpperCase();

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow={today}
        title="Buen día, doctora"
        description="Este es el resumen de actividad de tu consultorio."
        action={<Link className="button button-primary" to="/pacientes">＋ Nuevo paciente</Link>}
      />
      <section className="stats-grid" aria-label="Resumen del consultorio">
        <StatCard label="Pacientes registrados" value="128" detail="En tu consultorio" icon="♙" />
        <StatCard label="Consultas de hoy" value="6" detail="3 próximas" icon="▣" tone="blue" />
        <StatCard label="Ingresos del mes" value="$ 245.000" detail="Ver transacciones" icon="$" tone="purple" />
        <StatCard label="Pendiente de cobro" value="$ 38.500" detail="4 cuentas por cobrar" icon="◷" tone="orange" />
      </section>
      <div className="dashboard-grid">
        <section className="panel appointments-panel">
          <div className="panel-heading">
            <div><h2>Agenda de hoy</h2><p>Próximas consultas del día</p></div>
            <Link className="text-link" to="/consultas">Ver agenda <span aria-hidden="true">→</span></Link>
          </div>
          <div className="appointment-list">
            {appointments.map((appointment) => (
              <article className="appointment-row" key={appointment.time}>
                <time>{appointment.time}</time>
                <span className={`patient-avatar ${appointment.color}`}>{appointment.initials}</span>
                <div className="appointment-person"><strong>{appointment.name}</strong><span>{appointment.reason}</span></div>
                <span className="appointment-status">Confirmada</span>
              </article>
            ))}
          </div>
        </section>
        <section className="panel quick-actions-panel">
          <div className="panel-heading"><div><h2>Accesos rápidos</h2><p>Lo que necesitas, a mano</p></div></div>
          <div className="quick-actions">
            <Link to="/pacientes" className="quick-action">
              <span className="quick-icon teal-bg">♙</span>
              <span><strong>Buscar paciente</strong><small>Ver fichas e historias clínicas</small></span>
              <span className="quick-arrow">→</span>
            </Link>
            <Link to="/finanzas/transacciones" className="quick-action">
              <span className="quick-icon blue-bg">$</span>
              <span><strong>Registrar transacción</strong><small>Cargar un ingreso o egreso</small></span>
              <span className="quick-arrow">→</span>
            </Link>
            <Link to="/presupuestos" className="quick-action">
              <span className="quick-icon purple-bg">▧</span>
              <span><strong>Crear presupuesto</strong><small>Preparar un plan de tratamiento</small></span>
              <span className="quick-arrow">→</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
