export function exportTransactionsCsv(transactions) {
  const headers = ["ID", "Title", "Amount", "Type", "Category", "Date"];
  const rows = transactions.map((t) => [
    t.id,
    t.title,
    t.amount,
    t.type,
    t.category,
    t.date,
  ]);

  const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "transactions.csv";
  a.click();

  URL.revokeObjectURL(url);
}
