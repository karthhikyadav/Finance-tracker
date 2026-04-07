import { useFinance } from "../hooks/useFinance";
import TransactionForm from "./TransactionForm";
import { createTransaction } from "../../services/api/transactionsApi";
import { generateId } from "../../shared/utils/generateId";

export default function AddTransactionPage({ setPage }) {
  const { dispatch } = useFinance();

  const handleAdd = async (form) => {
    try {
      const saved = await createTransaction(form);
      dispatch({ type: "ADD_TRANSACTION", payload: saved });
      setPage("transactions");
    } catch {
      // fallback so UI still works if backend fails
      dispatch({ type: "ADD_TRANSACTION", payload: { ...form, id: generateId() } });
      setPage("transactions");
    }
  };

  return (
    <div className="page-content">
      <div style={{ maxWidth: 540, margin: "0 auto" }}>
        <div className="card">
          <div className="section-title">New Transaction</div>
          <p style={{ fontSize: 13, color: "var(--text2)", marginBottom: 24 }}>
            Track your income and expenses to stay on top of your finances.
          </p>
          <TransactionForm onSubmit={handleAdd} />
        </div>
      </div>
    </div>
  );
}
