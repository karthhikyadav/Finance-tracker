import Toggle from "../ui/Toggle";
import { useFinance } from "../../modules/hooks/useFinance";


export default function Topbar({ title, setPage, onMenuClick }) {
  const { darkMode, setDarkMode } = useFinance();

  return (
    <header className="topbar">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button className="btn btn-ghost btn-icon" style={{ display: "none" }} onClick={onMenuClick}>
          ☰
        </button>
        <div className="topbar-title">{title}</div>
      </div>
      <div className="topbar-actions">
        <Toggle on={darkMode} onToggle={() => setDarkMode((d) => !d)} label={darkMode ? "🌙" : "☀️"} />
        <button className="btn btn-primary btn-sm" onClick={() => setPage("add")}>
          + Add
        </button>
      </div>
    </header>
  );
}
