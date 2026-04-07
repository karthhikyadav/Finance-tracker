export default function Toggle({ on, onToggle, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {label && <span style={{ fontSize: 13, color: "var(--text2)" }}>{label}</span>}
      <button className={`toggle-btn ${on ? "on" : ""}`} onClick={onToggle} aria-label="toggle">
        <div className="toggle-knob" />
      </button>
    </div>
  );
}
