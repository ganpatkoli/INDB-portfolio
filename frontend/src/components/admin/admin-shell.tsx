import { apiFetch } from "@/lib/api";
import { useState, type ReactNode } from "react";
import { useLocation } from "react-router";
import { ADMIN_PAGES } from "@/lib/admin-tree";
import {
  ADMIN_NAV,
  type AdminTabId,
  type OverviewStats,
} from "@/lib/admin-api";
import { AdminIcon } from "./admin-icons";
import { AdminBrand } from "./admin-ui";

const NAV_GROUPS: ReadonlyArray<{ title: string; ids: AdminTabId[] }> = [
  { title: "Workspace", ids: ["dashboard"] },
  { title: "Assets", ids: ["media"] },
  { title: "Client Inbox", ids: ["enquiries", "requirements", "applications", "bookings", "subscribers"] },
];

export function AdminShell({
  activeTab,
  counts,
  onSelectTab,
  onLogout,
  children,
}: {
  activeTab: AdminTabId;
  counts?: OverviewStats;
  onSelectTab: (tab: AdminTabId, query?: string) => void;
  onLogout: () => void;
  children: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const activePage = activeTab === "pages" ? (query.get("page") ?? ADMIN_PAGES[0]!.id) : null;
  const activeSection = query.get("section");
  const [openPage, setOpenPage] = useState<string | null>(null);
  const expanded = openPage ?? activePage;
  const [advanced, setAdvanced] = useState(false);
  /** The sidebar is a slide-in drawer on phones and tablets. */
  const [menuOpen, setMenuOpen] = useState(false);

  /** Opens a screen and puts the drawer away. */
  function select(tab: AdminTabId, query?: string) {
    setMenuOpen(false);
    onSelectTab(tab, query);
  }

  async function logout() {
    await apiFetch("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    onLogout();
  }

  function badgeFor(id: AdminTabId): number | undefined {
    if (!counts) return undefined;
    if (id === "enquiries") return counts.enquiries;
    if (id === "requirements") return counts.requirements;
    if (id === "applications") return counts.applications;
    if (id === "bookings") return counts.bookings;
    if (id === "subscribers") return counts.subscribers;
    if (id === "media") return counts.media;
    return undefined;
  }

  const renderGroup = (group: (typeof NAV_GROUPS)[number]) => (

            <div className="admin-nav-group" key={group.title}>
              {!collapsed && <p className="admin-nav-heading">{group.title}</p>}
              {group.ids.map((id) => {
                const item = ADMIN_NAV.find((nav) => nav.id === id);
                if (!item) return null;
                const count = badgeFor(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={activeTab === item.id ? "active" : ""}
                    onClick={() => select(item.id)}
                    title={item.label}
                  >
                    <span className="admin-nav-icon">
                      <AdminIcon id={item.id} />
                    </span>
                    {!collapsed && <span className="admin-nav-label">{item.label}</span>}
                    {!collapsed && typeof count === "number" && count > 0 && (
                      <span className="admin-nav-count">{count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          
  );

  const activeLabel =
    activeTab === "pages"
      ? (ADMIN_PAGES.find((p) => p.id === activePage)?.label ?? "Pages") + " page"
      : (ADMIN_NAV.find((item) => item.id === activeTab)?.label ?? "Dashboard");

  return (
    <div
      className={`admin-shell ${collapsed ? "collapsed" : ""}${menuOpen ? " menu-open" : ""}`}
      onKeyDown={(event) => event.key === "Escape" && setMenuOpen(false)}
    >
      {menuOpen ? <button type="button" className="admin-scrim" aria-label="Close menu" onClick={() => setMenuOpen(false)} /> : null}
      <aside className="admin-sidebar" id="admin-menu">
        <AdminBrand compact={collapsed} />
        <nav aria-label="Admin sections">
          {NAV_GROUPS.slice(0, 1).map(renderGroup)}
          {!collapsed && (
            <div className="admin-nav-group">
              <p className="admin-nav-heading">Website pages</p>
              {ADMIN_PAGES.map((page) => {
                const open = expanded === page.id;
                return (
                  <div key={page.id} className="admin-nav-page">
                    <button
                      type="button"
                      className={activePage === page.id ? "active" : ""}
                      aria-expanded={open}
                      onClick={() => {
                        setOpenPage(open ? "" : page.id);
                        if (!open) onSelectTab("pages", `?page=${page.id}&section=${page.sections[0]!.id}`);
                      }}
                    >
                      <span className="admin-nav-label">{page.label}</span>
                      <span className={open ? "admin-nav-caret is-open" : "admin-nav-caret"} aria-hidden="true">›</span>
                    </button>
                    {open && (
                      <div className="admin-nav-sub">
                        {page.sections.map((section) => {
                          const on =
                            activePage === page.id &&
                            (activeSection ?? page.sections[0]!.id) === section.id;
                          return (
                            <button
                              key={section.id}
                              type="button"
                              className={on ? "active" : ""}
                              onClick={() => select("pages", `?page=${page.id}&section=${section.id}`)}
                            >
                              {section.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {NAV_GROUPS.slice(1).map(renderGroup)}
          {!collapsed && (
            <div className="admin-nav-group">
              <button type="button" className="admin-nav-adv" onClick={() => setAdvanced((v) => !v)}>
                <span className="admin-nav-label">Advanced (all data)</span>
                <span className={advanced ? "admin-nav-caret is-open" : "admin-nav-caret"} aria-hidden="true">›</span>
              </button>
              {advanced && (
                <div className="admin-nav-sub">
                  {(["content", "settings"] as AdminTabId[]).map((id) => (
                    <button key={id} type="button" className={activeTab === id ? "active" : ""} onClick={() => select(id)}>
                      {ADMIN_NAV.find((n) => n.id === id)?.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </nav>
        <button
          type="button"
          className="admin-collapse"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? "»" : "« Collapse menu"}
        </button>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-burger"
              aria-label="Menu"
              aria-controls="admin-menu"
              aria-expanded={menuOpen}
              onClick={() => {
                setCollapsed(false);
                setMenuOpen((value) => !value);
              }}
            >
              ☰
            </button>
            <div className="admin-breadcrumb">
              <span>INDB Studio</span>
              <span>/</span>
              <strong>{activeLabel}</strong>
            </div>
          </div>
          <div className="admin-topbar-actions">
            <a className="admin-ghost-link" href="/" target="_blank" rel="noreferrer">
              <AdminIcon id="external" />
              <span>View site</span>
            </a>
            <button type="button" className="admin-secondary" onClick={logout}>
              Logout
            </button>
          </div>
        </header>
        {children}
      </section>
    </div>
  );
}
