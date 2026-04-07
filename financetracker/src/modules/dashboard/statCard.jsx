export default function StatCard({ label, value, icon, bg, color, sub }) {
  return (
    <div className="card stat-card" style={{ color }}>
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color: "var(--text)" }}>
        {value}
      </div>
      {sub && <div className="stat-sub">{sub}</div>}
      <div className="stat-icon" style={{ background: bg }}>
        <span>{icon}</span>
      </div>
    </div>
  );
}
