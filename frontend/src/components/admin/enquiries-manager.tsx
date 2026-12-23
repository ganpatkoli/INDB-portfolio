import { useState } from "react";
import { adminApi, type Enquiry } from "@/lib/admin-api";
import {
  AdminPageHeader,
  AlertBanner,
  EmptyState,
  ExportButton,
  SearchToolbar,
  StatusSelect,
} from "./admin-ui";
import { csvDate, exportCsv } from "./export-csv";
import { ContactCell, DateCell, InboxTable, Stack } from "./inbox-table";
import { countByStatus } from "./count-by-status";
import { useAsyncResource } from "./use-async-resource";

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "closed", label: "Closed" },
] as const;

export function EnquiriesManager() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const {
    data: items,
    error,
    reload,
  } = useAsyncResource(
    () => adminApi<Enquiry[]>("/api/admin/enquiries"),
    [],
    "enquiries",
  );

  async function updateStatus(id: string, value: string) {
    await adminApi(`/api/admin/enquiries/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status: value }),
    });
    reload();
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this enquiry?")) return;
    await adminApi(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    reload();
  }

  const query = search.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesQuery =
      !query ||
      `${item.name} ${item.email} ${item.service ?? ""} ${item.company ?? ""} ${item.message}`
        .toLowerCase()
        .includes(query);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="admin-page">
      <AdminPageHeader eyebrow="Inbox" title="Enquiries"
        action={
          <ExportButton
            count={filtered.length}
            onClick={() =>
              exportCsv("enquiries", [
                ["Name", (r) => r.name],
                ["Email", (r) => r.email],
                ["Phone", (r) => r.phone],
                ["Company", (r) => r.company],
                ["Service", (r) => r.service || r.subject],
                ["Message", (r) => r.message],
                ["Status", (r) => r.status],
                ["Received", (r) => csvDate(r.created_at)],
              ], filtered)
            }
          />
        }
      />
      <AlertBanner message={error} />
      <SearchToolbar
        search={search}
        onSearchChange={setSearch}
        placeholder="Search enquiries..."
        filters={["all", "new", "read", "closed"]}
        counts={countByStatus(items)}
        activeFilter={statusFilter}
        onFilterChange={setStatusFilter}
      />
      {filtered.length ? (
        <InboxTable
          rows={filtered}
          onDelete={(id) => void remove(id)}
          columns={[
            { label: "Name", cell: (item) => <Stack main={item.name} sub={item.company} /> },
            { label: "Contact", cell: (item) => <ContactCell email={item.email} phone={item.phone} /> },
            { label: "Service", cell: (item) => item.service || item.subject || "General" },
            { label: "Message", className: "is-long", cell: (item) => <p>{item.message}</p> },
            { label: "Received", cell: (item) => <DateCell value={item.created_at} /> },
            {
              label: "Status",
              cell: (item) => (
                <StatusSelect value={String(item.status)} options={STATUS_OPTIONS} onChange={(value) => void updateStatus(item.id, value)} />
              ),
            },
          ]}
          details={(item) => [
            ["Message", item.message],
            ["Budget", item.budget],
          ]}
        />
      ) : (
        <EmptyState message="No enquiries match your filter." />
      )}
    </div>
  );
}
