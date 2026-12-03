import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import PatientsPage from "./pages/PatientsPage.jsx";
import ConsultationsPage from "./pages/ConsultationsPage.jsx";
import PrescriptionsPage from "./pages/PrescriptionsPage.jsx";
import FinanceLayout from "./pages/finance/FinanceLayout.jsx";
import TransactionsPage from "./pages/finance/TransactionsPage.jsx";
import DebtorsPage from "./pages/finance/DebtorsPage.jsx";
import CreditorsPage from "./pages/finance/CreditorsPage.jsx";
import BudgetsPage from "./pages/BudgetsPage.jsx";
import InventoryPage from "./pages/InventoryPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="pacientes" element={<PatientsPage />} />
        <Route path="consultas" element={<ConsultationsPage />} />
        <Route path="recetas" element={<PrescriptionsPage />} />
        <Route path="finanzas" element={<FinanceLayout />}>
          <Route index element={<Navigate to="transacciones" replace />} />
          <Route path="transacciones" element={<TransactionsPage />} />
          <Route path="deudores" element={<DebtorsPage />} />
          <Route path="acreedores" element={<CreditorsPage />} />
        </Route>
        <Route path="presupuestos" element={<BudgetsPage />} />
        <Route path="inventario" element={<InventoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
