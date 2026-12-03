import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="panel not-found">
      <span className="empty-icon">⌕</span>
      <h1>Página no encontrada</h1>
      <p>La sección que buscas no existe.</p>
      <Link className="button button-primary" to="/">Volver al inicio</Link>
    </section>
  );
}
