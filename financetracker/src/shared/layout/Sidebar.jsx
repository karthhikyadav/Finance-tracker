import { useFinance } from "../../modules/hooks/useFinance";


export default function Sidebar({ activePage, setPage, open, onClose }) {
  const { authUser, logout } = useFinance();

  const navItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "add", icon: "➕", label: "Add Transaction" },
    { id: "transactions", icon: "📋", label: "Transactions" },
    { id: "budgets", icon: "🎯", label: "Budgets" },
  ];

  return (
    <>
      {open && (
        <div
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 99 }}
          onClick={onClose}
        />
      )}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-logo">
          <div className="logo-mark">
            <div className="logo-icon">💎</div>
            <div className="logo-text">Finova</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Menu</div>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activePage === item.id ? "active" : ""}`}
              onClick={() => {
                setPage(item.id);
                onClose && onClose();
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}

          <div className="divider" />
          <div className="nav-section-label">Account</div>

          {!authUser ? (
            <button
              className="nav-item"
              onClick={() => {
                setPage("auth");
                onClose && onClose();
              }}
            >
              <span className="nav-icon">🔑</span> Login / Register
            </button>
          ) : (
            <button className="nav-item" onClick={logout}>
              <span className="nav-icon">🚪</span> Logout
            </button>
          )}
        </nav>

        {authUser && (
          <div className="sidebar-footer">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--accent), var(--accent2))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {authUser.name?.[0] || "U"}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{authUser.name}</div>
                <div style={{ fontSize: 11, color: "var(--text3)" }}>{authUser.email}</div>
              </div>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
