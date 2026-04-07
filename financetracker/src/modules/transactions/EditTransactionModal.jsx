import TransactionForm from "./TransactionForm";
import { useFinance } from "../hooks/useFinance";
import { updateTransaction } from "../../services/api/transactionsApi";

export default function EditTransactionModal({ tx, onClose }) {
  const { dispatch } = useFinance();

  const handleSave = async (updated) => {
    const id = tx._id || tx.id;
    try {
      const saved = await updateTransaction(id, { ...updated, id });
      dispatch({ type: "EDIT_TRANSACTION", payload: saved });
    } catch {
      dispatch({ type: "EDIT_TRANSACTION", payload: { ...updated, id } });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700 }}>
            Edit Transaction
          </span>
          <button className="btn btn-ghost btn-sm btn-icon" onClick={onClose}>
            ✕
          </button>
        </div>
        <TransactionForm initial={tx} onSubmit={handleSave} onCancel={onClose} />
      </div>
    </div>
  );
}
