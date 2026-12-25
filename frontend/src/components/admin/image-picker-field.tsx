import { assetUrl } from "@/lib/api";
import { useState } from "react";
import { adminApi, adminUpload, type MediaRow } from "@/lib/admin-api";
import { AdminIcon } from "./admin-icons";

export function ImagePickerField({
  label,
  value,
  placeholder = "/images/... or upload an image",
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (nextUrl: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [loadingLibrary, setLoadingLibrary] = useState(false);
  const [media, setMedia] = useState<MediaRow[]>([]);

  async function handleFile(file?: File) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const created = await adminUpload(file);
      onChange(created.url);
      setMedia((prev) => [created, ...prev]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Image upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function openLibrary() {
    setLibraryOpen(true);
    setLoadingLibrary(true);
    setError("");
    try {
      const rows = await adminApi<MediaRow[]>("/api/admin/media");
      setMedia(rows);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not load media library");
    } finally {
      setLoadingLibrary(false);
    }
  }

  const showPreview =
    value.startsWith("/") || value.startsWith("http://") || value.startsWith("https://");

  return (
    <div className="admin-field-block">
      <span className="admin-field-label">{label}</span>
      <div className="admin-image-picker">
        {showPreview ? (
          <img className="admin-image-preview" src={assetUrl(value)} alt="" />
        ) : (
          <div className="admin-image-placeholder" aria-hidden="true">
            <AdminIcon id="media" />
          </div>
        )}
        <div className="admin-image-controls">
          <input
            type="text"
            value={value}
            placeholder={placeholder}
            aria-label={label}
            onChange={(event) => onChange(event.target.value)}
          />
          <div className="admin-image-buttons">
            <label className="admin-mini-upload">
              <AdminIcon id="upload" />
              {uploading ? "Uploading..." : "Upload image"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                disabled={uploading}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  void handleFile(file);
                }}
              />
            </label>
            <button
              type="button"
              className="admin-mini-btn"
              onClick={() => void openLibrary()}
            >
              Choose from library
            </button>
            {value && (
              <button
                type="button"
                className="admin-icon-remove"
                onClick={() => onChange("")}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
      {error && <small className="admin-field-error">{error}</small>}

      {libraryOpen && (
        <div className="admin-library-popover" role="dialog" aria-label="Choose image">
          <div className="admin-fieldset-head">
            <span>Uploaded Media Library</span>
            <button
              type="button"
              className="admin-icon-remove"
              onClick={() => setLibraryOpen(false)}
            >
              Close
            </button>
          </div>
          {loadingLibrary ? (
            <p className="admin-field-empty">Loading uploaded images...</p>
          ) : media.length ? (
            <div className="admin-library-grid">
              {media.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`admin-library-item ${value === item.url ? "active" : ""}`}
                  onClick={() => {
                    onChange(item.url);
                    setLibraryOpen(false);
                  }}
                >
                  <img src={assetUrl(item.url)} alt="" />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <p className="admin-field-empty">
              No uploaded images yet. Click “Upload image” above to add one.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
