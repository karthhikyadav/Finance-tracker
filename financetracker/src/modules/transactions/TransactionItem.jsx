import { CATEGORY_COLORS } from "../constants/categoryColors";
import { CATEGORY_ICONS } from "../constants/categoryIcons";


import { formatCurrency } from "../../shared/utils/formatCurrency";

export default function TransactionItem({ tx, showActions, onDelete, onEdit }) {
  const color = CATEGORY_COLORS[tx.category] || "#6b7280";

  return (
    <div className="tx-item">
      <div className="tx-icon" style={{ background: `${color}22`, color }}>
        {CATEGORY_ICONS[tx.category] || "📦"}
      </div>

      <div className="tx-info">
        <div className="tx-title">{tx.title}</div>
        <div className="tx-meta">
          <span className="badge" style={{ background: `${color}22`, color, marginRight: 6 }}>
            {tx.category}
          </span>
          {tx.date}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div className={`tx-amount ${tx.type}`}>
          {tx.type === "income" ? "+" : "−"}
          {formatCurrency(tx.amount)}
        </div>

        {showActions && (
          <div style={{ display: "flex", gap: 4 }}>
            <button className="btn btn-ghost btn-sm btn-icon" onClick={() => onEdit(tx)} title="Edit">
              ✏️
            </button>
            <button className="btn btn-danger btn-sm btn-icon" onClick={() => onDelete(tx.id)} title="Delete">
              🗑️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
