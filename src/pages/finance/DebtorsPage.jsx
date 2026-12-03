import PageHeader from "../../components/PageHeader.jsx";
import EmptyState from "../../components/EmptyState.jsx";

export default function DebtorsPage() {
  return (
    <>
      <PageHeader eyebrow="FINANZAS" title="Deudores" description="Seguimiento de saldos pendientes de cobro de pacientes." />
      <section className="stats-grid compact-stats">
        <article className="mini-stat"><span className="mini-stat-icon orange-bg">$</span><div><small>Saldo pendiente</small><strong>$ 38.500</strong></div></article>
        <article className="mini-stat"><span className="mini-stat-icon teal-bg">♙</span><div><small>Pacientes con saldo</small><strong>4</strong></div></article>
      </section>
      <section className="panel table-panel">
        <div className="table-toolbar"><div><h2>Cuentas por cobrar</h2><p>Saldos pendientes asociados a pacientes</p></div><label className="search-field"><span aria-hidden="true">⌕</span><input aria-label="Buscar deudor" placeholder="Buscar paciente" /></label></div>
        <EmptyState icon="✓" title="No hay cuentas vencidas" description="Los saldos pendientes de tus pacientes aparecerán aquí." />
      </section>
    </>
  );
}
