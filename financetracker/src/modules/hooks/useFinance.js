import { useContext } from "react";
import { FinanceContext } from "../../providers/FinanceContext";

export const useFinance = () => useContext(FinanceContext);
