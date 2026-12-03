import { useMemo, useState } from "react";
import PageHeader from "../../components/PageHeader.jsx";
import EmptyState from "../../components/EmptyState.jsx";

const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [type, setType] = useState("Ingreso");
  const [amount, setAmount] = useState("");
  const [concept, setConcept] = useState("");
  const [patient, setPatient] = useState("");
  const [date, setDate] = useState(today);
  const total = useMemo(
    () => transactions.reduce((sum, item) => sum + (item.type === "Ingreso" ? item.amount : -item.amount), 0),
    [transactions],
  );

  function addTransaction(event) {
    event.preventDefault();
    setTransactions((current) => [
      { id: Date.now(), type, amount: Number(amount), concept, patient, date: new Date(`${date}T12:00:00`).toLocaleDateString("es-AR") },
      ...current,
    ]);
    setAmount("");
    setConcept("");
    setPatient("");
  }

  return (
    <>
      <PageHeader eyebrow="FINANZAS" title="Transacciones" description="Registra y consulta los ingresos y egresos del consultorio." />
      <form className="panel transaction-form" onSubmit={addTransaction}>
        <div className="form-heading">
          <div><span className="form-step">＋</span><div><h2>Nueva transacción</h2><p>Completa los datos para registrar un movimiento.</p></div></div>
          <span className="form-required">* Campos obligatorios</span>
        </div>
        <div className="form-grid">
          <label>Tipo de movimiento <span className="required">*</span><select value={type} onChange={(event) => setType(event.target.value)}><option>Ingreso</option><option>Egreso</option></select></label>
          <label>Fecha <span className="required">*</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></label>
          <label>Concepto <span className="required">*</span><input value={concept} onChange={(event) => setConcept(event.target.value)} placeholder="Ej. Consulta odontológica" required /></label>
          <label>Monto (ARS) <span className="required">*</span><input type="number" min="1" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0,00" required /></label>
          <label className="form-span-two">Paciente o proveedor <input value={patient} onChange={(event) => setPatient(event.target.value)} placeholder="Buscar o escribir un nombre" /></label>
          <label className="form-span-two">Notas <textarea rows="2" placeholder="Información adicional (opcional)" /></label>
        </div>
        <div className="form-actions"><button className="button button-primary" type="submit">Guardar transacción</button></div>
      </form>
      <section className="panel table-panel transactions-panel">
        <div className="table-toolbar">
          <div><h2>Ingresos y egresos</h2><p>Movimientos registrados en el consultorio</p></div>
          <label className="date-field">Fecha <input aria-label="Filtrar por fecha" type="date" defaultValue={today} /></label>
        </div>
        <div className="balance-card"><span className="balance-icon">$</span><div><small>Balance de esta sesión</small><strong>$ {total.toLocaleString("es-AR", { minimumFractionDigits: 2 })}</strong></div></div>
        {transactions.length ? (
          <div className="table-scroll">
            <table><thead><tr><th>Concepto</th><th>Tipo</th><th>Paciente / proveedor</th><th>Fecha</th><th className="align-right">Monto</th></tr></thead>
              <tbody>{transactions.map((item) => <tr key={item.id}><td><strong>{item.concept}</strong></td><td><span className={`status-pill ${item.type === "Egreso" ? "status-pending" : ""}`}>{item.type}</span></td><td>{item.patient || "—"}</td><td>{item.date}</td><td className={`align-right amount-${item.type.toLowerCase()}`}>{item.type === "Egreso" ? "−" : "+"} $ {item.amount.toLocaleString("es-AR", { minimumFractionDigits: 2 })}</td></tr>)}</tbody>
            </table>
          </div>
        ) : <EmptyState icon="$" title="No hay movimientos registrados" description="Cuando registres un ingreso o egreso, aparecerá en este listado." />}
      </section>
    </>
  );
}
