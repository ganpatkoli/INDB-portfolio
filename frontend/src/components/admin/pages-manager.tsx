import { useState } from "react";
import { useSearchParams } from "react-router";
import { adminApi } from "@/lib/admin-api";
import { ADMIN_PAGES } from "@/lib/admin-tree";
import { AdminIcon } from "./admin-icons";
import { AdminPageHeader, AlertBanner } from "./admin-ui";
import { ContentManager } from "./content-manager";
import { AutoFields } from "./dynamic-fields";
import { withSettingDefaults } from "./setting-defaults";
import { useAsyncResource } from "./use-async-resource";

type Json = Record<string, unknown>;

/** Edits one section of one page: only the fields that belong to that section are shown. */
export function PagesManager() {
  const [params] = useSearchParams();
  const page = ADMIN_PAGES.find((p) => p.id === params.get("page")) ?? ADMIN_PAGES[0]!;
  const section = page.sections.find((s) => s.id === params.get("section")) ?? page.sections[0]!;

  const [drafts, setDrafts] = useState<Record<string, Json>>({});
  const [saved, setSaved] = useState(false);
  const { data: settings, setData: setSettings, error, setError } = useAsyncResource(
    () => adminApi<Record<string, Json>>("/api/admin/settings"),
    {},
    "settings",
  );

  const current = (key: string): Json => drafts[key] ?? withSettingDefaults(key, settings[key] ?? {});
  const dirty = Object.keys(drafts).length > 0;

  function change(key: string, fields: string[], slice: Json) {
    const base = current(key);
    const next = { ...base };
    fields.forEach((f) => {
      if (f in slice) next[f] = slice[f];
    });
    setDrafts((prev) => ({ ...prev, [key]: next }));
  }

  async function save() {
    try {
      for (const [key, value] of Object.entries(drafts)) {
        await adminApi(`/api/admin/settings/${key}`, { method: "PUT", body: JSON.stringify(value) });
        setSettings((prev) => ({ ...prev, [key]: value }));
      }
      setDrafts({});
      setError("");
      setSaved(true);
      setTimeout(() => setSaved(false), 1800);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save");
    }
  }

  // Sections that are lists (services, projects, ...) show their list editor right here.
  if (section.list && !section.blocks) return <ContentManager key={section.list} fixed={section.list} />;

  const preview = `${page.path}`;
  return (
    <div className="admin-page">
      <AdminPageHeader eyebrow={`${page.label} page`} title={section.label} subtitle={section.hint} />
      <AlertBanner message={error} />
      <section className="admin-context-banner">
        <p>Change the fields below and press Save. The website updates right away. Tip: put *stars* around a word in a heading to colour it.</p>
        <a className="admin-ghost-link" href={preview} target="_blank" rel="noreferrer">
          <AdminIcon id="external" />
          View {page.label} page
        </a>
      </section>
      <div className="pm-blocks">
        {(section.blocks ?? []).map((block, i) => {
          const all = current(block.key);
          const slice: Json = {};
          block.fields.forEach((f) => {
            if (f in all) slice[f] = all[f];
          });
          return (
            <div className="admin-editor" key={`${block.key}-${i}`}>
              {block.title ? (
                <div className="admin-panel-head">
                  <div>
                    <small className="admin-panel-eyebrow">{block.title}</small>
                  </div>
                </div>
              ) : null}
              <AutoFields value={slice} onChange={(next) => change(block.key, block.fields, next)} />
            </div>
          );
        })}
      </div>
      {section.list && <ContentManager key={section.list} fixed={section.list} />}
      <div className="admin-editor-actions pm-actions">
        {dirty && (
          <button type="button" className="admin-secondary" onClick={() => setDrafts({})}>
            Reset changes
          </button>
        )}
        <button type="button" className="admin-primary" disabled={!dirty && !saved} onClick={() => void save()}>
          {saved ? "Saved!" : "Save changes"}
        </button>
      </div>
    </div>
  );
}
