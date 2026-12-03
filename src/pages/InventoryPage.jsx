import PageHeader from "../components/PageHeader.jsx";

const inventory = [
  { name: "Guantes de nitrilo", category: "Bioseguridad", quantity: 18, unit: "cajas", state: "En stock" },
  { name: "Mascarillas descartables", category: "Bioseguridad", quantity: 4, unit: "cajas", state: "Stock bajo" },
  { name: "Resina compuesta", category: "Operatoria", quantity: 12, unit: "unidades", state: "En stock" },
];

export default function InventoryPage() {
  return (
    <>
      <PageHeader eyebrow="INSUMOS DEL CONSULTORIO" title="Inventario" description="Controla los materiales y recibe avisos de stock bajo." action={<button className="button button-primary" type="button">＋ Agregar insumo</button>} />
      <section className="stats-grid compact-stats">
        <article className="mini-stat"><span className="mini-stat-icon teal-bg">▦</span><div><small>Insumos registrados</small><strong>34</strong></div></article>
        <article className="mini-stat"><span className="mini-stat-icon orange-bg">!</span><div><small>Necesitan reposición</small><strong>3</strong></div></article>
        <article className="mini-stat"><span className="mini-stat-icon blue-bg">$</span><div><small>Valor estimado</small><strong>$ 182.400</strong></div></article>
      </section>
      <section className="panel table-panel">
        <div className="table-toolbar"><div><h2>Insumos</h2><p>Estado actual del inventario de ejemplo</p></div><label className="search-field"><span aria-hidden="true">⌕</span><input aria-label="Buscar insumo" placeholder="Buscar insumo" /></label></div>
        <div className="table-scroll">
          <table><thead><tr><th>Insumo</th><th>Categoría</th><th>Existencia</th><th>Estado</th><th /></tr></thead>
            <tbody>{inventory.map((item) => <tr key={item.name}><td><strong>{item.name}</strong></td><td>{item.category}</td><td>{item.quantity} {item.unit}</td><td><span className={`status-pill ${item.state === "Stock bajo" ? "status-pending" : ""}`}>{item.state}</span></td><td><button className="row-action" type="button">Editar</button></td></tr>)}</tbody>
          </table>
        </div>
      </section>
    </>
  );
}
