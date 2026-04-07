export function selectBudgetAlerts(transactions, budgets) {
  const alerts = [];
  const expenseByCategory = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + t.amount;
    });

  Object.entries(budgets).forEach(([category, budget]) => {
    const spent = expenseByCategory[category] || 0;
    if (spent >= budget * 0.8) {
      alerts.push({
        category,
        spent,
        budget,
        pct: Math.round((spent / budget) * 100),
      });
    }
  });

  return alerts;
}
