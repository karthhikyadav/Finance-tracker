import { useMemo } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
} from "recharts";
import { useFinance } from "../hooks/useFinance";

import { CATEGORY_COLORS } from "../constants/categoryColors";
import { formatCurrency } from "../../shared/utils/formatCurrency";
import TransactionItem from "../transactions/TransactionItem";
import BudgetAlerts from "../budgets/BudgetAlert";
import StatCard from "./statCard";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", fontSize: 13 }}>
      <div style={{ fontWeight: 600, marginBottom: 4, color: "var(--text)" }}>{label || payload[0]?.name}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.color }}>{p.name}: {formatCurrency(p.value)}</div>
      ))}
    </div>
  );
}

export default function DashboardPage({ setPage }) {
  const { state, totals } = useFinance();
  const recent = state.transactions.slice(0, 5);

  const expenseByCategory = useMemo(() => {
    const map = {};
    state.transactions.filter((t) => t.type === "expense").forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [state.transactions]);

  const barData = useMemo(() => {
    const months = {};
    state.transactions.forEach((t) => {
      const m = t.date.substring(0, 7);
      if (!months[m]) months[m] = { month: m, income: 0, expenses: 0 };
      if (t.type === "income") months[m].income += t.amount;
      else months[m].expenses += t.amount;
    });

    return Object.values(months)
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-6)
      .map((m) => ({
        ...m,
        month: new Date(`${m.month}-01`).toLocaleString("default", { month: "short" }),
      }));
  }, [state.transactions]);

  return (
    <div className="page-content">
      <BudgetAlerts />

      <div className="grid-4 mb-6">
        <StatCard label="Total Balance" value={formatCurrency(totals.balance)} icon="💰" bg="rgba(196,163,90,0.12)" color="var(--accent)" sub="Net worth" />
        <StatCard label="Total Income" value={formatCurrency(totals.income)} icon="📈" bg="var(--green-bg)" color="var(--green)" sub={`${state.transactions.filter((t) => t.type === "income").length} transactions`} />
        <StatCard label="Total Expenses" value={formatCurrency(totals.expenses)} icon="📉" bg="var(--red-bg)" color="var(--red)" sub={`${state.transactions.filter((t) => t.type === "expense").length} transactions`} />
        <StatCard label="Savings Rate" value={totals.income > 0 ? `${Math.round(((totals.income - totals.expenses) / totals.income) * 100)}%` : "0%"} icon="🎯" bg="var(--blue-bg)" color="var(--blue)" sub="of income saved" />
      </div>

      <div className="grid-2 mb-6">
        <div className="card">
          <div className="section-title" style={{ marginBottom: 16 }}>Expenses by Category</div>
          {!expenseByCategory.length ? (
            <div className="empty-state"><div className="icon">📊</div><p>No expense data yet</p></div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={expenseByCategory} cx="50%" cy="50%" innerRadius={60} outerRadius={95} paddingAngle={3} dataKey="value">
                  {expenseByCategory.map((entry) => (
                    <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || "#6b7280"} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 12, color: "var(--text2)" }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card">
          <div className="section-title" style={{ marginBottom: 16 }}>Monthly Overview</div>
          {!barData.length ? (
            <div className="empty-state"><div className="icon">📈</div><p>No data yet</p></div>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData} barSize={14} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "var(--text2)" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--text3)" }} tickFormatter={(v) => "$" + (v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v)} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--bg3)" }} />
                <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 12, color: "var(--text2)" }}>{v}</span>} />
                <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" name="Expenses" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="section-title" style={{ marginBottom: 0 }}>Recent Transactions</div>
          <button className="btn btn-ghost btn-sm" onClick={() => setPage("transactions")}>View all →</button>
        </div>
        {!recent.length ? (
          <div className="empty-state"><div className="icon">📋</div><p>No transactions yet</p></div>
        ) : (
          <div className="tx-list">
            {recent.map((tx) => <TransactionItem key={tx.id} tx={tx} showActions={false} />)}
          </div>
        )}
      </div>
    </div>
  );
}
