import { useFinance } from "../hooks/useFinance";

import { formatCurrency } from "../../shared/utils/formatCurrency";

export default function BudgetAlerts() {
  const { budgetAlerts } = useFinance();

  if (!budgetAlerts.length) return null;

  return (
    <div className="alert-banner">
      <div className="alert-banner-icon">⚠️</div>
      <div className="alert-banner-content">
        <div className="alert-banner-title">Budget Alert!</div>
        <div className="alert-banner-text">
          {budgetAlerts.map((a) => (
            <div key={a.category}>
              {a.category}: {formatCurrency(a.spent)} spent of {formatCurrency(a.budget)} budget ({a.pct}%)
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
