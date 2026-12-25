import { apiUrl } from "@/lib/api";
import { useState } from "react";
import { adminApi } from "@/lib/admin-api";
import { CvPreview, type Applicant } from "./cv-preview";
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

type Row = Record<string, string | number> & { id: string; name: string; status: string; created_at: string };

/** Inbox for the IT Staffing page: company requirements, or developer applications with CVs. */
export function StaffingManager({ kind }: { kind: "requirements" | "applications" }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const cvs = kind === "applications";
  const [preview, setPreview] = useState<Applicant | null>(null);
  const title = cvs ? "Job applications" : "Staffing requirements";
  const { data: items, error, reload } = useAsyncResource(() => adminApi<Row[]>(`/api/admin/${kind}`), [], kind);

  async function updateStatus(id: string, value: string) {
    await adminApi(`/api/admin/${kind}/${id}/status`, { method: "PUT", body: JSON.stringify({ status: value }) });
    reload();
  }

  async function remove(id: string) {
    if (!window.confirm(cvs ? "Delete this application and its CV?" : "Delete this requirement?")) return;
    await adminApi(`/api/admin/${kind}/${id}`, { method: "DELETE" });
    reload();
  }

  const query = search.trim().toLowerCase();
  const filtered = items.filter(
    (item) =>
      (statusFilter === "all" || item.status === statusFilter) &&
      (!query || Object.values(item).join(" ").toLowerCase().includes(query)),
  );

  return (
    <div className="admin-page">
      <AdminPageHeader eyebrow="Inbox" title={title}
        action={
          <ExportButton
            count={filtered.length}
            onClick={() =>
              exportCsv(cvs ? "job-applications" : "staffing-requirements", cvs
                ? [
                    ["Name", (r) => r.name],
                    ["Email", (r) => r.email],
                    ["Phone", (r) => r.phone],
                    ["City", (r) => r.location],
                    ["Role", (r) => r.role],
                    ["Experience", (r) => r.experience],
                    ["Skills", (r) => r.skills],
                    ["Portfolio", (r) => r.portfolio],
                    ["Message", (r) => r.message],
                    ["CV file", (r) => r.cv_name],
                    ["CV link (admin login needed)", (r) => new URL(apiUrl(`/api/admin/applications/${r.id}/cv`), window.location.origin).href],
                    ["Status", (r) => r.status],
                    ["Received", (r) => csvDate(r.created_at)],
                  ]
                : [
                    ["Company", (r) => r.company],
                    ["Contact person", (r) => r.name],
                    ["Email", (r) => r.email],
                    ["Phone", (r) => r.phone],
                    ["Hiring model", (r) => r.model],
                    ["Developers", (r) => r.headcount],
                    ["Skills needed", (r) => r.roles],
                    ["Duration", (r) => r.duration],
                    ["Details", (r) => r.message],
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
        placeholder={`Search ${title.toLowerCase()}...`}
        filters={["all", "new", "read", "closed"]}
        counts={countByStatus(items)}
        activeFilter={statusFilter}
        onFilterChange={setStatusFilter}
      />
      {filtered.length ? (
        <InboxTable
          key={kind}
          rows={filtered}
          onDelete={(id) => void remove(id)}
          columns={
            cvs
              ? [
                  { label: "Candidate", cell: (item) => <Stack main={item.name} sub={item.location} /> },
                  { label: "Contact", cell: (item) => <ContactCell email={String(item.email)} phone={String(item.phone)} /> },
                  { label: "Role", cell: (item) => <Stack main={item.role} sub={item.experience} /> },
                  { label: "Skills", className: "is-long", cell: (item) => <p>{item.skills}</p> },
                  {
                    label: "CV",
                    cell: (item) => (
                      <div className="admin-table-actions">
                        <button type="button" className="admin-mini-btn" onClick={() => setPreview(item as unknown as Applicant)}>
                          Preview
                        </button>
                        {item.cv_name ? (
                          <a className="admin-mini-btn" href={apiUrl(`/api/admin/applications/${item.id}/cv`)} title={String(item.cv_name)}>
                            Download
                          </a>
                        ) : null}
                      </div>
                    ),
                  },
                  { label: "Received", cell: (item) => <DateCell value={item.created_at} /> },
                  {
              label: "Status",
              cell: (item) => (
                <StatusSelect value={String(item.status)} options={STATUS_OPTIONS} onChange={(value) => void updateStatus(item.id, value)} />
              ),
            },
                ]
              : [
                  { label: "Company", cell: (item) => <Stack main={item.company} sub={item.name} /> },
                  { label: "Contact", cell: (item) => <ContactCell email={String(item.email)} phone={String(item.phone)} /> },
                  { label: "Model", cell: (item) => <Stack main={item.model} sub={item.duration} /> },
                  { label: "Devs", cell: (item) => item.headcount },
                  { label: "Skills needed", className: "is-long", cell: (item) => <p>{item.roles}</p> },
                  { label: "Received", cell: (item) => <DateCell value={item.created_at} /> },
                  {
              label: "Status",
              cell: (item) => (
                <StatusSelect value={String(item.status)} options={STATUS_OPTIONS} onChange={(value) => void updateStatus(item.id, value)} />
              ),
            },
                ]
          }
          details={(item) =>
            cvs
              ? [
                  ["Skills", item.skills],
                  ["CV file", item.cv_name],
                  [
                    "Portfolio",
                    /^https?:\/\//.test(String(item.portfolio)) ? (
                      <a href={String(item.portfolio)} target="_blank" rel="noopener noreferrer">
                        {item.portfolio}
                      </a>
                    ) : null,
                  ],
                  ["Message", item.message],
                ]
              : [
                  ["Skills needed", item.roles],
                  ["Requirement details", item.message],
                ]
          }
        />
      ) : (
        <EmptyState message={`No ${title.toLowerCase()} yet.`} />
      )}
      {preview ? <CvPreview applicant={preview} onClose={() => setPreview(null)} /> : null}
    </div>
  );
}
