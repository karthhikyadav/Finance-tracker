import FinanceProvider from "./providers/FinanceProvider";
import AppShell from "./AppShell";

export default function App() {
  return (
    <FinanceProvider>
      <AppShell />
    </FinanceProvider>
  );
}
