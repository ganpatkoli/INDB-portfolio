import { useState } from "react";
import { useSearchParams } from "react-router";
import { ADMIN_COLLECTIONS, adminApi, type ContentRow } from "@/lib/admin-api";
import {
  COLLECTION_META,
  COLLECTION_SCHEMAS,
  defaultForCollection,
  toSlug,
} from "@/lib/content-schemas";
import { AdminIcon } from "./admin-icons";
import { AdminModal } from "./admin-modal";
import { AdminPageHeader, AlertBanner, EmptyState, StatusBadge } from "./admin-ui";
import { AutoFields, SchemaFields } from "./dynamic-fields";
import { useAsyncResource } from "./use-async-resource";

const PRIMARY_SECTIONS = [
  { id: "services", label: "Services", singular: "Service" },
  { id: "projects", label: "Portfolio", singular: "Project" },
  { id: "team", label: "Team", singular: "Member" },
  { id: "posts", label: "Blog", singular: "Article" },
  { id: "testimonials", label: "Testimonials", singular: "Testimonial" },
  { id: "faqs", label: "FAQs", singular: "FAQ" },
] as const;

const MORE_SECTIONS = [
  { id: "faq_groups", label: "FAQ Page Categories", singular: "FAQ Category" },
  { id: "awards", label: "Awards & Recognition", singular: "Award" },
  { id: "fun_facts", label: "Stats & Counters", singular: "Stat" },
  { id: "process_steps", label: "Work Process Steps", singular: "Step" },
  { id: "clients", label: "About Page Client Logos", singular: "Client" },
  { id: "digital_clients", label: "Home Client Logos", singular: "Client" },
  { id: "digital_services", label: "Digital Home Highlights", singular: "Highlight" },
  { id: "about_skills", label: "About Capabilities", singular: "Capability" },
  { id: "about_values", label: "Company Values", singular: "Value" },
] as const;

const DETAIL_COLLECTION_MAP: Record<string, { collection: string; tabLabel: string }> = {
  services: { collection: "service_details", tabLabel: "Detail Page" },
  projects: { collection: "project_details", tabLabel: "Case Study Page" },
  team: { collection: "team_profiles", tabLabel: "Profile & Contact" },
  posts: { collection: "article_details", tabLabel: "Full Article" },
};

function labelForRow(row: ContentRow): string {
  const d = row.data;
  const candidate = d.title ?? d.name ?? d.question ?? row.slug;
  return typeof candidate === "string" && candidate.trim() ? candidate : "Untitled";
}

function subtitleForRow(row: ContentRow): string {
  const d = row.data;
  const candidate =
    d.category ?? d.role ?? d.tag ?? d.date ?? d.text ?? d.excerpt ?? d.bio;
  if (typeof candidate === "string" && candidate.trim()) {
    return candidate.length > 75 ? `${candidate.slice(0, 72)}...` : candidate;
  }
  return "";
}

function thumbnailForRow(row: ContentRow): string | null {
  const d = row.data;
  const raw = d.image ?? d.avatar ?? d.icon ?? d.detailImage;
  if (typeof raw === "string" && (raw.startsWith("/") || raw.startsWith("http"))) {
    return raw;
  }
  return null;
}

function titleCandidate(data: Record<string, unknown>): string {
  const raw = data.title ?? data.name ?? data.question ?? "";
  return typeof raw === "string" ? raw : "";
}

function singularFor(collection: string): string {
  return (
    PRIMARY_SECTIONS.find((s) => s.id === collection)?.singular ??
    MORE_SECTIONS.find((s) => s.id === collection)?.singular ??
    "Item"
  );
}

/** `fixed` opens one list inside a page section, without the section pills. */
export function ContentManager({ fixed }: { fixed?: string } = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedSection = searchParams.get("section");
  const collection =
    fixed ??
    (requestedSection &&
    (ADMIN_COLLECTIONS as readonly string[]).includes(requestedSection)
      ? requestedSection
      : "services");
  const [itemFilter, setItemFilter] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<"main" | "detail">("main");
  const [selected, setSelected] = useState<ContentRow | null>(null);
  const [formData, setFormData] = useState<Record<string, unknown>>(() =>
    defaultForCollection("services"),
  );
  const [slug, setSlug] = useState("");
  const [published, setPublished] = useState(true);
  const [sortOrder, setSortOrder] = useState(0);

  const [detailRowId, setDetailRowId] = useState<string | null>(null);
  const [detailData, setDetailData] = useState<Record<string, unknown> | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState("");

  const {
    data: rows,
    error,
    reload,
  } = useAsyncResource(
    () => adminApi<ContentRow[]>(`/api/admin/content/${collection}`),
    [],
    collection,
  );

  const meta = COLLECTION_META[collection] ?? {
    id: collection,
    group: "core" as const,
    label: collection.replace(/_/g, " "),
    whereUsed: "Website collection",
    previewPath: "/",
    slugHint: "Optional unique identifier.",
  };
  const detailSpec = DETAIL_COLLECTION_MAP[collection];
  const singular = singularFor(collection);

  function closeModal() {
    setModalOpen(false);
    setModalTab("main");
    setSelected(null);
    setDetailRowId(null);
    setDetailData(null);
    setModalError("");
  }

  async function loadDetailForSlug(targetSlug: string) {
    if (!detailSpec) return;
    setDetailLoading(true);
    try {
      const detailRows = await adminApi<ContentRow[]>(
        `/api/admin/content/${detailSpec.collection}`,
      );
      const exact = detailRows.find((r) => r.slug === targetSlug);
      const fallback = detailRows.find((r) => r.slug === "default");
      setDetailRowId(exact?.id ?? null);
      setDetailData(
        exact?.data ?? fallback?.data ?? defaultForCollection(detailSpec.collection),
      );
    } catch {
      setDetailRowId(null);
      setDetailData(defaultForCollection(detailSpec.collection));
    } finally {
      setDetailLoading(false);
    }
  }

  function openCreate() {
    setSelected(null);
    setModalTab("main");
    setSlug("");
    setFormData(defaultForCollection(collection));
    setPublished(true);
    setSortOrder(rows.length);
    setDetailRowId(null);
    setDetailData(detailSpec ? defaultForCollection(detailSpec.collection) : null);
    setModalError("");
    setModalOpen(true);
  }

  function openEdit(row: ContentRow) {
    setSelected(row);
    setModalTab("main");
    setSlug(row.slug || "");
    setPublished(row.published);
    setSortOrder(row.sort_order ?? 0);
    setFormData(row.data ?? defaultForCollection(collection));
    setDetailRowId(null);
    setDetailData(null);
    setModalError("");
    setModalOpen(true);
    if (detailSpec && row.slug) {
      void loadDetailForSlug(row.slug);
    }
  }

  function changeCollection(next: string) {
    setSearchParams({ section: next }, { replace: true });
    setItemFilter("");
    closeModal();
  }

  function generateSlug() {
    const next = toSlug(titleCandidate(formData));
    if (next) setSlug(next);
  }

  async function save() {
    setSaving(true);
    setModalError("");
    const cleanSlug = slug.trim() || null;

    try {
      await adminApi(
        selected
          ? `/api/admin/content/${collection}/${selected.id}`
          : `/api/admin/content/${collection}`,
        {
          method: selected ? "PUT" : "POST",
          body: JSON.stringify({
            slug: cleanSlug,
            data: formData,
            published,
            sort_order: sortOrder,
          }),
        },
      );

      if (detailSpec && detailData && cleanSlug) {
        await adminApi(
          detailRowId
            ? `/api/admin/content/${detailSpec.collection}/${detailRowId}`
            : `/api/admin/content/${detailSpec.collection}`,
          {
            method: detailRowId ? "PUT" : "POST",
            body: JSON.stringify({
              slug: cleanSlug,
              data: detailData,
              published,
              sort_order: sortOrder,
            }),
          },
        );
      }

      reload();
      closeModal();
    } catch (caught) {
      setModalError(caught instanceof Error ? caught.message : "Could not save item");
    } finally {
      setSaving(false);
    }
  }

  async function remove(row: ContentRow) {
    if (!window.confirm(`Delete "${labelForRow(row)}"?`)) return;
    await adminApi(`/api/admin/content/${collection}/${row.id}`, { method: "DELETE" });
    if (selected?.id === row.id) closeModal();
    reload();
  }

  const isMoreSection = MORE_SECTIONS.some((s) => s.id === collection);
  const itemQuery = itemFilter.trim().toLowerCase();
  const visibleRows = rows.filter(
    (row) =>
      !itemQuery ||
      labelForRow(row).toLowerCase().includes(itemQuery) ||
      (row.slug ?? "").toLowerCase().includes(itemQuery),
  );
  const schema = COLLECTION_SCHEMAS[collection];
  const detailSchema = detailSpec ? COLLECTION_SCHEMAS[detailSpec.collection] : undefined;

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Website CMS"
        title={meta.label}
        subtitle={meta.whereUsed}
        action={
          <div className="admin-header-buttons">
            <a
              className="admin-ghost-link"
              href={meta.previewPath}
              target="_blank"
              rel="noreferrer"
            >
              <AdminIcon id="external" />
              View page
            </a>
            <button type="button" className="admin-primary" onClick={openCreate}>
              + Add {singular}
            </button>
          </div>
        }
      />
      <AlertBanner message={error} />

      <div className="admin-content-bar">
        <div className="admin-section-pills" hidden={Boolean(fixed)}>
          {PRIMARY_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              className={collection === sec.id ? "active" : ""}
              onClick={() => changeCollection(sec.id)}
            >
              {sec.label}
            </button>
          ))}
          <select
            className={`admin-more-select ${isMoreSection ? "active" : ""}`}
            aria-label="More website sections"
            value={isMoreSection ? collection : ""}
            onChange={(event) => {
              if (event.target.value) changeCollection(event.target.value);
            }}
          >
            <option value="">More sections...</option>
            {MORE_SECTIONS.map((sec) => (
              <option key={sec.id} value={sec.id}>
                {sec.label}
              </option>
            ))}
          </select>
        </div>

        <input
          type="search"
          value={itemFilter}
          onChange={(event) => setItemFilter(event.target.value)}
          placeholder={`Search ${meta.label.toLowerCase()}...`}
          aria-label="Search items"
        />
      </div>

      {visibleRows.length ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Summary</th>
                <th>Order</th>
                <th>Status</th>
                <th className="align-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const thumb = thumbnailForRow(row);
                const summary = subtitleForRow(row);
                return (
                  <tr key={row.id}>
                    <td>
                      <div className="admin-table-item">
                        {thumb && (
                          <img className="admin-table-thumb" src={thumb} alt="" />
                        )}
                        <div>
                          <button
                            type="button"
                            className="admin-table-title-btn"
                            onClick={() => openEdit(row)}
                          >
                            {labelForRow(row)}
                          </button>
                          {row.slug && (
                            <span className="admin-slug-tag">/{row.slug}</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="admin-table-summary" data-label="Summary">{summary || "—"}</td>
                    <td className="admin-table-order" data-label="Order">#{row.sort_order ?? 0}</td>
                    <td data-label="Status">
                      <StatusBadge status={row.published ? "published" : "draft"} />
                    </td>
                    <td className="align-right">
                      <div className="admin-table-actions">
                        <button
                          type="button"
                          className="admin-secondary"
                          onClick={() => openEdit(row)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="admin-danger-btn"
                          onClick={() => void remove(row)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          message={`No ${meta.label.toLowerCase()} found. Click "+ Add ${singular}" to create one.`}
        />
      )}

      <AdminModal
        open={modalOpen}
        eyebrow={meta.label}
        title={selected ? `Edit ${labelForRow(selected)}` : `New ${singular}`}
        badge={
          selected ? (
            <StatusBadge status={published ? "published" : "draft"} />
          ) : undefined
        }
        onClose={closeModal}
        footer={
          <>
            <button type="button" className="admin-secondary" onClick={closeModal}>
              Cancel
            </button>
            <button
              type="button"
              className="admin-primary"
              disabled={saving}
              onClick={() => void save()}
            >
              {saving ? "Saving..." : selected ? "Save changes" : `Create ${singular}`}
            </button>
          </>
        }
      >
        <AlertBanner message={modalError} />

        {detailSpec && (
          <div className="admin-modal-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={modalTab === "main"}
              className={modalTab === "main" ? "active" : ""}
              onClick={() => setModalTab("main")}
            >
              Card &amp; Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modalTab === "detail"}
              className={modalTab === "detail" ? "active" : ""}
              onClick={() => {
                setModalTab("detail");
                if (!detailData && !detailLoading) {
                  void loadDetailForSlug(slug.trim());
                }
              }}
            >
              {detailSpec.tabLabel}
            </button>
          </div>
        )}

        {modalTab === "main" ? (
          <>
            {schema ? (
              <SchemaFields fields={schema} value={formData} onChange={setFormData} />
            ) : (
              <AutoFields value={formData} onChange={setFormData} />
            )}

            <div className="admin-fieldset">
              <div className="admin-fieldset-head">
                <span>Publishing &amp; URL Settings</span>
              </div>
              <div className="admin-editor-row">
                <div className="admin-field-block">
                  <label>
                    URL Slug {meta.slugRequired ? "(Required)" : "(Optional)"}
                    <div className="admin-inline-row">
                      <input
                        value={slug}
                        onChange={(event) => setSlug(event.target.value)}
                        placeholder="e.g. ux-design"
                      />
                      {titleCandidate(formData) && (
                        <button
                          type="button"
                          className="admin-mini-btn"
                          onClick={generateSlug}
                        >
                          Auto-fill
                        </button>
                      )}
                    </div>
                  </label>
                  <small className="admin-field-hint">{meta.slugHint}</small>
                </div>
                <div className="admin-field-block">
                  <label>
                    Display Order
                    <input
                      type="number"
                      value={sortOrder}
                      onChange={(event) => setSortOrder(Number(event.target.value || 0))}
                    />
                  </label>
                  <small className="admin-field-hint">Lower numbers appear first.</small>
                </div>
              </div>

              <label className="admin-check">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(event) => setPublished(event.target.checked)}
                />
                Visible on live website
              </label>
            </div>
          </>
        ) : detailLoading ? (
          <p className="admin-field-empty">Loading detail page fields...</p>
        ) : detailData && detailSchema ? (
          <SchemaFields
            fields={detailSchema}
            value={detailData}
            onChange={setDetailData}
          />
        ) : (
          <AutoFields value={detailData ?? {}} onChange={(next) => setDetailData(next)} />
        )}
      </AdminModal>
    </div>
  );
}
