import { assetUrl } from "@/lib/api";
import { useState } from "react";
import { adminApi, adminUpload, type MediaRow } from "@/lib/admin-api";
import { AdminPageHeader, AlertBanner, EmptyState, SearchToolbar } from "./admin-ui";
import { useAsyncResource } from "./use-async-resource";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${Math.round(bytes / 1024)} KB`;
}

export function MediaManager() {
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState("");

  const {
    data: media,
    error,
    setError,
    reload,
  } = useAsyncResource(() => adminApi<MediaRow[]>("/api/admin/media"), [], "media");

  async function upload(file?: File) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      await adminUpload(file);
      reload();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this media file?")) return;
    await adminApi(`/api/admin/media/${id}`, { method: "DELETE" });
    reload();
  }

  async function copyUrl(item: MediaRow) {
    await navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(""), 1500);
  }

  const filtered = media.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Assets"
        title="Media library"
        action={
          <label className="admin-upload">
            {busy ? "Uploading..." : "Upload image"}
            <input
              type="file"
              accept="image/*"
              onChange={(event) => void upload(event.target.files?.[0])}
            />
          </label>
        }
      />
      <AlertBanner message={error} />
      <SearchToolbar
        search={search}
        onSearchChange={setSearch}
        placeholder="Search uploaded images..."
      />
      <div className="media-grid">
        {filtered.map((item) => (
          <article key={item.id}>
            <img src={assetUrl(item.url)} alt="" />
            <div>
              <strong>{item.name}</strong>
              <small className="media-meta">{formatBytes(item.size_bytes)}</small>
              <div className="media-actions">
                <button
                  type="button"
                  className="admin-secondary"
                  onClick={() => void copyUrl(item)}
                >
                  {copiedId === item.id ? "Copied!" : "Copy URL"}
                </button>
                <button
                  type="button"
                  className="admin-danger-btn"
                  onClick={() => void remove(item.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!filtered.length && <EmptyState message="No media files found." />}
    </div>
  );
}
