import { useEffect, useState } from "react";
import Sidebar from "./shared/layout/Sidebar";
import Topbar from "./shared/layout/Topbar";
import DashboardPage from "./modules/dashboard/DashboardPage";
import AddTransactionPage from "./modules/transactions/AddTransactionPage";
import TransactionsPage from "./modules/transactions/TransactionsPage";
import BudgetsPage from "./modules/budgets/BudgetsPage";
import AuthPage from "./modules/auth/AuthPage";
import { useFinance } from "./modules/hooks/useFinance";



const PAGE_TITLES = {
  dashboard: "Dashboard",
  add: "Add Transaction",
  transactions: "Transactions",
  budgets: "Budgets",
  auth: "Account",
};

export default function AppShell() {
  const { darkMode } = useFinance();
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.className = darkMode ? "dark" : "";
  }, [darkMode]);

  if (page === "auth") {
    return (
      <div className={darkMode ? "dark" : ""}>
        <AuthPage setPage={setPage} />
      </div>
    );
  }

  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <DashboardPage setPage={setPage} />;
      case "add":
        return <AddTransactionPage setPage={setPage} />;
      case "transactions":
        return <TransactionsPage />;
      case "budgets":
        return <BudgetsPage />;
      default:
        return <DashboardPage setPage={setPage} />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={page}
        setPage={setPage}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="main-content">
        <Topbar
          title={PAGE_TITLES[page]}
          setPage={setPage}
          onMenuClick={() => setSidebarOpen(true)}
        />
        {renderPage()}
      </div>
    </div>
  );
}
