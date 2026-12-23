import { useState } from "react";
import { adminApi, type Subscriber } from "@/lib/admin-api";
import {
  AdminPageHeader,
  AlertBanner,
  EmptyState,
  ExportButton,
  SearchToolbar,
  StatusBadge,
} from "./admin-ui";
import { csvDate, exportCsv } from "./export-csv";
import { ContactCell, DateCell, InboxTable } from "./inbox-table";
import { useAsyncResource } from "./use-async-resource";

export function SubscribersManager() {
  const [search, setSearch] = useState("");

  const {
    data: items,
    error,
    reload,
  } = useAsyncResource(
    () => adminApi<Subscriber[]>("/api/admin/subscribers"),
    [],
    "subscribers",
  );

  async function remove(id: string) {
    if (!window.confirm("Remove this subscriber?")) return;
    await adminApi(`/api/admin/subscribers/${id}`, { method: "DELETE" });
    reload();
  }

  const query = search.trim().toLowerCase();
  const filtered = items.filter((item) => item.email.toLowerCase().includes(query));

  return (
    <div className="admin-page">
      <AdminPageHeader eyebrow="Launch list" title="Subscribers"
        action={
          <ExportButton
            count={filtered.length}
            onClick={() =>
              exportCsv("subscribers", [
                ["Email", (r) => r.email],
                ["Status", (r) => r.status],
                ["Subscribed", (r) => csvDate(r.created_at)],
              ], filtered)
            }
          />
        }
      />
      <AlertBanner message={error} />
      <SearchToolbar
        search={search}
        onSearchChange={setSearch}
        placeholder="Search subscriber emails..."
      />
      {filtered.length ? (
        <InboxTable
          rows={filtered}
          onDelete={(id) => void remove(id)}
          deleteLabel="Remove"
          columns={[
            { label: "Email", cell: (item) => <ContactCell email={item.email} /> },
            { label: "Status", cell: (item) => <StatusBadge status={item.status} /> },
            { label: "Subscribed", cell: (item) => <DateCell value={item.created_at} /> },
          ]}
        />
      ) : (
        <EmptyState message="No subscribers found." />
      )}
    </div>
  );
}
