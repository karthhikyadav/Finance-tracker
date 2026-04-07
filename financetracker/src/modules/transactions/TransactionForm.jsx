import { useState } from "react";
import { CATEGORIES } from "../constants/categories";
import { CATEGORY_ICONS } from "../constants/categoryIcons";


export default function TransactionForm({ initial, onSubmit, onCancel }) {
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState(
    initial || {
      title: "",
      amount: "",
      type: "expense",
      category: "Food",
      date: today,
    }
  );

  const [errors, setErrors] = useState({});

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.amount || Number.isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      errs.amount = "Enter a valid amount > 0";
    }
    if (!form.date) errs.date = "Date is required";
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    onSubmit({ ...form, amount: Number(form.amount) });
  };

  return (
    <div>
      <div className="form-group">
        <label className="form-label">Transaction Type</label>
        <div className="type-toggle">
          <button
            className={`type-btn ${form.type === "income" ? "active-income" : ""}`}
            onClick={() => set("type", "income")}
          >
            💰 Income
          </button>
          <button
            className={`type-btn ${form.type === "expense" ? "active-expense" : ""}`}
            onClick={() => set("type", "expense")}
          >
            💸 Expense
          </button>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          className={`form-input ${errors.title ? "error" : ""}`}
          placeholder="e.g. Monthly Salary"
          value={form.title}
          onChange={(e) => set("title", e.target.value)}
        />
        {errors.title && <div className="form-error">{errors.title}</div>}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="form-group">
          <label className="form-label">Amount ($)</label>
          <input
            className={`form-input ${errors.amount ? "error" : ""}`}
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
          />
          {errors.amount && <div className="form-error">{errors.amount}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Date</label>
          <input
            className={`form-input ${errors.date ? "error" : ""}`}
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
          />
          {errors.date && <div className="form-error">{errors.date}</div>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Category</label>
        <select className="form-select" value={form.category} onChange={(e) => set("category", e.target.value)}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_ICONS[c]} {c}
            </option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        {onCancel && (
          <button className="btn btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button className="btn btn-primary" onClick={handleSubmit}>
          {initial ? "Save Changes" : "Add Transaction"}
        </button>
      </div>
    </div>
  );
}
