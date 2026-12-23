export type CsvColumn<Row> = readonly [header: string, value: (row: Row) => unknown];

/** Quotes one cell. A leading tab keeps spreadsheets from reading it as a formula or a rounded number. */
function cell(value: unknown): string {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@]/.test(text) || /^\d{11,}$/.test(text)) text = `\t${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export const csvDate = (value: string) => new Date(value).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

/** Saves the rows as `<name>-<date>.csv`, readable by Excel and Google Sheets. */
export function exportCsv<Row>(name: string, columns: ReadonlyArray<CsvColumn<Row>>, rows: ReadonlyArray<Row>) {
  const lines = [columns.map(([header]) => cell(header)), ...rows.map((row) => columns.map(([, value]) => cell(value(row))))];
  // The byte order mark makes Excel read the file as UTF-8.
  const blob = new Blob(["\uFEFF" + lines.map((line) => line.join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${name}-${new Date().toLocaleDateString("en-CA")}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}
