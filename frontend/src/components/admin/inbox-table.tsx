import { Fragment, useState, type ReactNode } from "react";

export interface Column<Row> {
  label: string;
  cell: (row: Row) => ReactNode;
  className?: string;
}

/** A wa.me link; a ten-digit number is taken to be Indian. */
function whatsAppHref(phone: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^0/, "");
  return `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`;
}

/** Two lines in one cell: the main value and a quieter one under it. */
export function Stack({ main, sub }: { main: ReactNode; sub?: ReactNode }) {
  return (
    <div className="admin-cell">
      <strong>{main}</strong>
      {sub ? <small>{sub}</small> : null}
    </div>
  );
}

export function ContactCell({ email, phone }: { email: string; phone?: string | null }) {
  return (
    <div className="admin-cell">
      <a href={`mailto:${email}`}>{email}</a>
      {phone ? (
        <span>
          <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>
          <a className="is-wa" href={whatsAppHref(phone)} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </span>
      ) : null}
    </div>
  );
}

export function DateCell({ value }: { value: string }) {
  const date = new Date(value);
  return (
    <Stack
      main={date.toLocaleDateString("en-IN", { dateStyle: "medium" })}
      sub={date.toLocaleTimeString("en-IN", { timeStyle: "short" })}
    />
  );
}

/** One inbox as a table. "View" opens a second row with the long text of that record. */
export function InboxTable<Row extends { id: string; status: string }>({
  columns,
  rows,
  details,
  onDelete,
  deleteLabel = "Delete",
}: {
  columns: ReadonlyArray<Column<Row>>;
  rows: ReadonlyArray<Row>;
  details?: (row: Row) => ReadonlyArray<readonly [label: string, value: ReactNode]>;
  onDelete: (id: string) => void;
  deleteLabel?: string;
}) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="admin-table-wrap">
      <table className="admin-table admin-inbox">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.label} className={column.className}>
                {column.label}
              </th>
            ))}
            <th className="align-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const more = details?.(row).filter(([, value]) => value !== null && value !== undefined && value !== "");
            const isOpen = open === row.id;
            return (
              <Fragment key={row.id}>
                <tr className={row.status === "new" ? "is-new" : undefined}>
                  {columns.map((column) => (
                    <td key={column.label} className={column.className} data-label={column.label}>
                      {column.cell(row)}
                    </td>
                  ))}
                  <td className="align-right">
                    <div className="admin-table-actions">
                      {more?.length ? (
                        <button type="button" className="admin-mini-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : row.id)}>
                          {isOpen ? "Hide" : "View"}
                        </button>
                      ) : null}
                      <button type="button" className="admin-danger-btn" onClick={() => onDelete(row.id)}>
                        {deleteLabel}
                      </button>
                    </div>
                  </td>
                </tr>
                {isOpen && more?.length ? (
                  <tr className="admin-inbox-more">
                    <td colSpan={columns.length + 1}>
                      <dl>
                        {more.map(([label, value]) => (
                          <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
                    </td>
                  </tr>
                ) : null}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
