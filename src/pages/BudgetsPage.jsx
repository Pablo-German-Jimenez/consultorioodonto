import PageHeader from "../components/PageHeader.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function BudgetsPage() {
  return (
    <>
      <PageHeader eyebrow="PLANES DE TRATAMIENTO" title="Presupuestos" description="Prepara propuestas de tratamiento y lleva el seguimiento de su estado." action={<button className="button button-primary" type="button">＋ Nuevo presupuesto</button>} />
      <section className="stats-grid compact-stats">
        <article className="mini-stat"><span className="mini-stat-icon teal-bg">▧</span><div><small>Presupuestos emitidos</small><strong>12</strong></div></article>
        <article className="mini-stat"><span className="mini-stat-icon green-bg">✓</span><div><small>Aceptados</small><strong>8</strong></div></article>
        <article className="mini-stat"><span className="mini-stat-icon orange-bg">◷</span><div><small>Pendientes</small><strong>4</strong></div></article>
      </section>
      <section className="panel table-panel">
        <div className="table-toolbar"><div><h2>Presupuestos recientes</h2><p>Seguimiento de planes de tratamiento</p></div><label className="search-field"><span aria-hidden="true">⌕</span><input aria-label="Buscar presupuesto" placeholder="Buscar por paciente" /></label></div>
        <EmptyState icon="▧" title="Sin presupuestos para mostrar" description="Los presupuestos que crees aparecerán en este listado." />
      </section>
    </>
  );
}
