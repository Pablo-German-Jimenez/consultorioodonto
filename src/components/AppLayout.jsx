import { NavLink, Outlet } from "react-router-dom";

const navigation = [
  { label: "Inicio", path: "/", icon: "⌂", end: true },
  { label: "Pacientes", path: "/pacientes", icon: "♙" },
  { label: "Consultas", path: "/consultas", icon: "▣" },
  { label: "Recetas", path: "/recetas", icon: "▤" },
  { label: "Finanzas", path: "/finanzas", icon: "◉" },
  { label: "Presupuestos", path: "/presupuestos", icon: "▧" },
  { label: "Inventario", path: "/inventario", icon: "▦" },
];

export default function AppLayout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="Sonrisa, ir al inicio">
          <span className="brand-mark" aria-hidden="true">S</span>
          <span className="brand-copy">
            <strong>sonrisa</strong>
            <small>GESTIÓN ODONTOLÓGICA</small>
          </span>
        </NavLink>
        <nav className="primary-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="topbar-actions">
          <span className="demo-badge"><span className="status-dot" />Modo demostración</span>
          <button className="profile-button" type="button" aria-label="Perfil de la doctora">
            <span className="avatar">DR</span>
            <span className="profile-copy"><strong>Dra. Pereyra Florencia</strong><small>Consultorio</small></span>
            <span className="chevron" aria-hidden="true">⌄</span>
          </button>
        </div>
      </header>
      <main className="page-container">
        <Outlet />
        <footer className="app-footer">
          <span>Sonrisa · Gestión del consultorio</span>
          <span>Prototipo MVP · Los datos de ejemplo no se guardan</span>
        </footer>
      </main>
    </div>
  );
}
