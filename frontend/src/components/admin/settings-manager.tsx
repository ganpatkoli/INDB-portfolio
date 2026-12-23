import { useState } from "react";
import { useSearchParams } from "react-router";
import { ADMIN_SETTING_KEYS, adminApi } from "@/lib/admin-api";
import { SETTING_META } from "@/lib/content-schemas";
import { withSettingDefaults } from "./setting-defaults";
import { AdminIcon } from "./admin-icons";
import { AdminPageHeader, AlertBanner } from "./admin-ui";
import { AutoFields } from "./dynamic-fields";
import { useAsyncResource } from "./use-async-resource";

export function SettingsManager() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedKey = searchParams.get("key");
  const tab =
    requestedKey && (ADMIN_SETTING_KEYS as readonly string[]).includes(requestedKey)
      ? requestedKey
      : ADMIN_SETTING_KEYS[0];
  const [draft, setDraft] = useState<Record<string, unknown> | null>(null);
  const [saved, setSaved] = useState(false);

  const {
    data: settings,
    setData: setSettings,
    error,
    setError,
  } = useAsyncResource(
    () => adminApi<Record<string, Record<string, unknown>>>("/api/admin/settings"),
    {},
    "settings",
  );

  const currentData = draft ?? withSettingDefaults(tab, settings[tab] ?? {});
  const meta = SETTING_META[tab] ?? {
    label: tab.replace(/_/g, " "),
    description: "Configuration fields for this website area.",
    previewPath: "/",
  };

  function changeTab(key: string) {
    setSearchParams({ key }, { replace: true });
    setDraft(null);
    setError("");
  }

  async function save() {
    try {
      await adminApi(`/api/admin/settings/${tab}`, {
        method: "PUT",
        body: JSON.stringify(currentData),
      });
      setSettings((prev) => ({ ...prev, [tab]: currentData }));
      setDraft(null);
      setError("");
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save settings");
    }
  }

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="Configuration"
        title="SEO & settings"
        subtitle="Update global brand details, homepage headlines, pricing plans, and booking hours."
      />
      <AlertBanner message={error} />

      <section className="admin-context-banner">
        <div>
          <div className="admin-context-title">
            <h2>{meta.label}</h2>
          </div>
          <p>{meta.description}</p>
        </div>
        <a
          className="admin-ghost-link"
          href={meta.previewPath}
          target="_blank"
          rel="noreferrer"
        >
          <AdminIcon id="external" />
          Preview page ({meta.previewPath})
        </a>
      </section>

      <div className="settings-grid">
        <div className="settings-tabs">
          {ADMIN_SETTING_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={tab === key ? "active" : ""}
              onClick={() => changeTab(key)}
            >
              {SETTING_META[key]?.label ?? key.replace(/_/g, " ")}
            </button>
          ))}
        </div>
        <div className="admin-editor">
          <div className="admin-panel-head">
            <div>
              <small className="admin-panel-eyebrow">Settings</small>
              <h2>{meta.label}</h2>
            </div>
          </div>
          <AutoFields value={currentData} onChange={setDraft} />
          <div className="admin-editor-actions">
            {draft && (
              <button
                type="button"
                className="admin-secondary"
                onClick={() => setDraft(null)}
              >
                Reset changes
              </button>
            )}
            <button type="button" className="admin-primary" onClick={() => void save()}>
              {saved ? "Saved!" : "Save settings"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
