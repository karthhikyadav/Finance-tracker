import { useMemo, useState } from "react";
import { useFinance } from "../hooks/useFinance";
import { deleteTransaction as deleteTransactionApi } from "../../services/api/transactionsApi";
import { CATEGORIES } from "../constants/categories";
import TransactionItem from "./TransactionItem";
import EditTransactionModal from "./EditTransactionModal";

function exportTransactionsCsv(transactions) {
  const headers = ["ID", "Title", "Amount", "Type", "Category", "Date"];
  const rows = transactions.map((t) => [t._id || t.id, t.title, t.amount, t.type, t.category, t.date]);
  const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function TransactionsPage() {
  const { state, dispatch } = useFinance();
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCat, setFilterCat] = useState("all");
  const [filterDate, setFilterDate] = useState("");
  const [editTx, setEditTx] = useState(null);

  const filtered = useMemo(() => {
    return state.transactions.filter((tx) => {
      const matchSearch = !search || tx.title.toLowerCase().includes(search.toLowerCase());
      const matchType = filterType === "all" || tx.type === filterType;
      const matchCat = filterCat === "all" || tx.category === filterCat;
      const matchDate = !filterDate || tx.date.startsWith(filterDate);
      return matchSearch && matchType && matchCat && matchDate;
    });
  }, [state.transactions, search, filterType, filterCat, filterDate]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    try {
      await deleteTransactionApi(id);
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
    } catch {
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
    }
  };

  return (
    <div className="page-content">
      {editTx && <EditTransactionModal tx={editTx} onClose={() => setEditTx(null)} />}

      <div className="filters-bar">
        <div className="search-bar" style={{ minWidth: 200 }}>
          <span className="search-icon">🔍</span>
          <input placeholder="Search transactions..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <select className="filter-select" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select className="filter-select" value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input type="month" className="filter-select" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} />

        <button className="btn btn-ghost btn-sm" onClick={() => exportTransactionsCsv(filtered)}>
          📥 Export CSV
        </button>

        {(search || filterType !== "all" || filterCat !== "all" || filterDate) && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setSearch("");
              setFilterType("all");
              setFilterCat("all");
              setFilterDate("");
            }}
          >
            ✕ Clear
          </button>
        )}
      </div>

      <div className="card">
        <div className="section-title" style={{ marginBottom: 16 }}>
          All Transactions
          <span style={{ fontSize: 13, fontWeight: 400, color: "var(--text3)", marginLeft: 8 }}>
            ({filtered.length})
          </span>
        </div>

        {!filtered.length ? (
          <div className="empty-state">
            <div className="icon">🔎</div>
            <p>No transactions match your filters.</p>
          </div>
        ) : (
          <div className="tx-list">
            {filtered.map((tx) => (
              <TransactionItem
                key={tx._id || tx.id}
                tx={tx}
                showActions
                onDelete={handleDelete}
                onEdit={setEditTx}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
