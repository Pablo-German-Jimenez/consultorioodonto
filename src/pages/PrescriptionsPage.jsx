import PageHeader from "../components/PageHeader.jsx";
import EmptyState from "../components/EmptyState.jsx";

export default function PrescriptionsPage() {
  return (
    <>
      <PageHeader eyebrow="TRATAMIENTOS" title="Recetas" description="Consulta y prepara indicaciones para tus pacientes." action={<button className="button button-primary" type="button">＋ Nueva receta</button>} />
      <section className="panel table-panel">
        <div className="table-toolbar"><div><h2>Recetas recientes</h2><p>Las recetas emitidas aparecerán aquí.</p></div></div>
        <EmptyState icon="▤" title="Todavía no hay recetas" description="Cuando registres una receta, podrás consultarla desde esta sección." />
      </section>
    </>
  );
}
