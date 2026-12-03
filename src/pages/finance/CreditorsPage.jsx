import PageHeader from "../../components/PageHeader.jsx";
import EmptyState from "../../components/EmptyState.jsx";

export default function CreditorsPage() {
  return (
    <>
      <PageHeader eyebrow="FINANZAS" title="Acreedores" description="Controla pagos pendientes a proveedores y otros servicios." />
      <section className="creditor-summary">
        <article className="creditor-card"><div><span className="mini-stat-icon red-bg">$</span><div><small>Deuda total</small><strong>$ 0,00</strong></div></div><span className="creditor-accent" /></article>
        <article className="creditor-card"><div><span className="mini-stat-icon blue-bg">▣</span><div><small>Pagos pendientes</small><strong>0</strong></div></div><span className="creditor-accent blue-accent" /></article>
      </section>
      <section className="panel table-panel">
        <div className="table-toolbar"><div><h2>Cuentas por pagar</h2><p>Obligaciones pendientes del consultorio</p></div><button className="button button-primary" type="button">＋ Registrar deuda</button></div>
        <label className="search-field full-search"><span aria-hidden="true">⌕</span><input aria-label="Buscar proveedor" placeholder="Buscar proveedor o concepto" /></label>
        <EmptyState icon="✓" title="Sin cuentas por pagar" description="Cuando registres una deuda, podrás hacer el seguimiento desde aquí." />
      </section>
    </>
  );
}
