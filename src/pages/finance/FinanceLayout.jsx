import { NavLink, Outlet } from "react-router-dom";

const financeTabs = [
  { label: "Transacciones", path: "/finanzas/transacciones" },
  { label: "Deudores", path: "/finanzas/deudores" },
  { label: "Acreedores", path: "/finanzas/acreedores" },
];

export default function FinanceLayout() {
  return (
    <section className="finance-section">
      <nav className="finance-tabs" aria-label="Secciones de finanzas">
        {financeTabs.map((tab) => (
          <NavLink key={tab.path} to={tab.path} className={({ isActive }) => `finance-tab${isActive ? " active" : ""}`}>
            {tab.label}
          </NavLink>
        ))}
      </nav>
      <Outlet />
    </section>
  );
}
