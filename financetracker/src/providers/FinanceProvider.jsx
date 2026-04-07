import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { FinanceContext } from "./FinanceContext";

import { financeReducer } from "../modules/state/financeReducer";
import { selectTotals } from "../modules/selectors/selectTotals";
import { selectBudgetAlerts } from "../modules/selectors/selectBudgetAlerts";
import { SAMPLE_TRANSACTIONS, CATEGORY_BUDGETS_DEFAULT } from "../modules/constants/defaults";
import { fetchTransactions } from "../services/api/transactionsApi";

const STORAGE_KEYS = {
  state: "financeTrackerState",
  dark: "financeTrackerDark",
  user: "financeTrackerUser",
};

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function getInitialFinanceState() {
  const saved = safeParse(localStorage.getItem(STORAGE_KEYS.state), null);
  return (
    saved ?? {
      transactions: SAMPLE_TRANSACTIONS,
      budgets: CATEGORY_BUDGETS_DEFAULT,
    }
  );
}

export default function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, undefined, getInitialFinanceState);
  const [darkMode, setDarkMode] = useState(() => safeParse(localStorage.getItem(STORAGE_KEYS.dark), false));
  const [authUser, setAuthUser] = useState(() => safeParse(localStorage.getItem(STORAGE_KEYS.user), null));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.state, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.dark, JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const loadTransactions = async () => {
      try {
        const data = await fetchTransactions();
        if (Array.isArray(data)) {
          dispatch({ type: "LOAD_STATE", payload: { transactions: data } });
        }
      } catch {
        // keep local/sample data if backend is unavailable
      }
    };

    loadTransactions();
  }, []);

  const totals = useMemo(() => selectTotals(state.transactions), [state.transactions]);
  const budgetAlerts = useMemo(
    () => selectBudgetAlerts(state.transactions, state.budgets),
    [state.transactions, state.budgets]
  );

  const login = useCallback((user) => {
    setAuthUser(user);
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }, []);

  const logout = useCallback(() => {
    setAuthUser(null);
    localStorage.removeItem(STORAGE_KEYS.user);
  }, []);

  return (
    <FinanceContext.Provider
      value={{
        state,
        dispatch,
        totals,
        budgetAlerts,
        darkMode,
        setDarkMode,
        authUser,
        login,
        logout,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}
