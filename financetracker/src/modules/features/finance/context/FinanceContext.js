import { createContext, useCallback, useEffect, useMemo, useReducer, useState } from "react";
import { financeReducer } from "../state/financeReducer";
import { SAMPLE_TRANSACTIONS, CATEGORY_BUDGETS_DEFAULT } from "../constants/defaults";
import { selectTotals } from "../selectors/selectTotals";
import { selectBudgetAlerts } from "../selectors/selectBudgetAlerts";

export const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, {
    transactions: SAMPLE_TRANSACTIONS,
    budgets: CATEGORY_BUDGETS_DEFAULT,
  });

  const [darkMode, setDarkMode] = useState(false);
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("financeTrackerState");
      if (saved) {
        dispatch({ type: "LOAD_STATE", payload: JSON.parse(saved) });
      }

      const savedDark = localStorage.getItem("financeTrackerDark");
      if (savedDark) setDarkMode(JSON.parse(savedDark));

      const savedUser = localStorage.getItem("financeTrackerUser");
      if (savedUser) setAuthUser(JSON.parse(savedUser));
    } catch (_) {}
  }, []);

  useEffect(() => {
    localStorage.setItem("financeTrackerState", JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    localStorage.setItem("financeTrackerDark", JSON.stringify(darkMode));
  }, [darkMode]);

  const totals = useMemo(() => selectTotals(state.transactions), [state.transactions]);

  const budgetAlerts = useMemo(
    () => selectBudgetAlerts(state.transactions, state.budgets),
    [state.transactions, state.budgets]
  );

  const login = useCallback((user) => {
    setAuthUser(user);
    localStorage.setItem("financeTrackerUser", JSON.stringify(user));
  }, []);

  const logout = useCallback(() => {
    setAuthUser(null);
    localStorage.removeItem("financeTrackerUser");
  }, []);

  const value = {
    state,
    dispatch,
    totals,
    darkMode,
    setDarkMode,
    authUser,
    login,
    logout,
    budgetAlerts,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}
