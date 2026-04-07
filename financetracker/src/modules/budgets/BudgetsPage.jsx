import { useFinance } from "../hooks/useFinance";

import { CATEGORIES } from "../constants/categories";
import { CATEGORY_ICONS } from "../constants/categoryIcons";
import { formatCurrency } from "../../shared/utils/formatCurrency";


export default function BudgetsPage() {
  const { state, dispatch } = useFinance();
  const [editing, setEditing] = useState(false);
  const [draftBudgets, setDraftBudgets] = useState({ ...state.budgets });

  const expenseByCategory = useMemo(() => {
    const map = {};
    state.transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return map;
  }, [state.transactions]);

  const saveBudgets = () => {
    dispatch({ type: "SET_BUDGETS", payload: draftBudgets });
    setEditing(false);
  };

  const expenseCategories = CATEGORIES.filter((c) => c !== "Salary");

  return (
    <div className="page-content">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em" }}>
            Category Budgets
          </h1>
          <p style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>
            Set monthly spending limits per category
          </p>
        </div>

        {editing ? (
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-ghost" onClick={() => setEditing(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={saveBudgets}>Save Budgets</button>
          </div>
        ) : (
          <button className="btn btn-ghost" onClick={() => setEditing(true)}>✏️ Edit Budgets</button>
        )}
      </div>

      <div className="grid-3">
        {expenseCategories.map((cat) => {
          const spent = expenseByCategory[cat] || 0;
          const budget = state.budgets[cat] || 0;
          const pct = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
          const over = spent > budget && budget > 0;
          const warn = pct >= 80;
          const barColor = over ? "var(--red)" : warn ? "#f59e0b" : "var(--green)";

          return (
            <div key={cat} className="card">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ fontSize: 22 }}>{CATEGORY_ICONS[cat]}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text)" }}>{cat}</div>
                    <div style={{ fontSize: 12, color: "var(--text3)" }}>{formatCurrency(spent)} spent</div>
                  </div>
                </div>
                {over && <span style={{ fontSize: 16 }}>🚨</span>}
                {warn && !over && <span style={{ fontSize: 16 }}>⚠️</span>}
              </div>

              {editing ? (
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 13, color: "var(--text2)" }}>$</span>
                  <input
                    type="number"
                    className="form-input"
                    style={{ height: 36, padding: "6px 10px" }}
                    value={draftBudgets[cat] || ""}
                    onChange={(e) => setDraftBudgets((d) => ({ ...d, [cat]: Number(e.target.value) }))}
                  />
                </div>
              ) : (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--text2)", marginBottom: 4 }}>
                    <span>{Math.round(pct)}% used</span>
                    <span>of {formatCurrency(budget)}</span>
                  </div>
                  <div className="budget-bar-bg">
                    <div className="budget-bar-fill" style={{ width: `${pct}%`, background: barColor }} />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
