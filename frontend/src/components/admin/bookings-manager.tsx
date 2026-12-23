import { useState } from "react";
import { adminApi, type Booking } from "@/lib/admin-api";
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

const BOOKING_STATUSES = [
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
] as const;

export function BookingsManager() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const {
    data: items,
    error,
    reload,
  } = useAsyncResource(() => adminApi<Booking[]>("/api/admin/bookings"), [], "bookings");

  async function updateStatus(id: string, value: string) {
    await adminApi(`/api/admin/bookings/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status: value }),
    });
    reload();
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this booking?")) return;
    await adminApi(`/api/admin/bookings/${id}`, { method: "DELETE" });
    reload();
  }

  const query = search.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    const matchesQuery =
      !query ||
      `${item.name} ${item.email} ${item.call_type} ${item.booking_date} ${item.notes}`
        .toLowerCase()
        .includes(query);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="admin-page">
      <AdminPageHeader eyebrow="Schedule" title="Call bookings"
        action={
          <ExportButton
            count={filtered.length}
            onClick={() =>
              exportCsv("call-bookings", [
                ["Name", (r) => r.name],
                ["Email", (r) => r.email],
                ["Call type", (r) => r.call_type],
                ["Date", (r) => r.booking_date],
                ["Time", (r) => r.booking_time],
                ["Time zone", (r) => r.timezone],
                ["Notes", (r) => r.notes],
                ["Status", (r) => r.status],
                ["Booked on", (r) => csvDate(r.created_at)],
              ], filtered)
            }
          />
        }
      />
      <AlertBanner message={error} />
      <SearchToolbar
        search={search}
        onSearchChange={setSearch}
        placeholder="Search bookings..."
        filters={["all", "confirmed", "completed", "cancelled"]}
        counts={countByStatus(items)}
        activeFilter={statusFilter}
        onFilterChange={setStatusFilter}
      />
      {filtered.length ? (
        <InboxTable
          rows={filtered}
          onDelete={(id) => void remove(id)}
          columns={[
            { label: "Name", cell: (item) => <Stack main={item.name} /> },
            { label: "Contact", cell: (item) => <ContactCell email={item.email} /> },
            { label: "Call type", cell: (item) => item.call_type },
            { label: "Slot", cell: (item) => <Stack main={item.booking_date} sub={`${item.booking_time} (${item.timezone})`} /> },
            { label: "Booked on", cell: (item) => <DateCell value={item.created_at} /> },
            {
              label: "Status",
              cell: (item) => (
                <StatusSelect value={String(item.status)} options={BOOKING_STATUSES} onChange={(value) => void updateStatus(item.id, value)} />
              ),
            },
          ]}
          details={(item) => [["Notes", item.notes]]}
        />
      ) : (
        <EmptyState message="No call bookings match your filter." />
      )}
    </div>
  );
}
