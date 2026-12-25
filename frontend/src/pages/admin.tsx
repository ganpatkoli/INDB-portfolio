import { apiFetch } from "@/lib/api";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminShell } from "@/components/admin/admin-shell";
import { BookingsManager } from "@/components/admin/bookings-manager";
import { ContentManager } from "@/components/admin/content-manager";
import { EnquiriesManager } from "@/components/admin/enquiries-manager";
import { MediaManager } from "@/components/admin/media-manager";
import { PagesManager } from "@/components/admin/pages-manager";
import { OverviewPanel } from "@/components/admin/overview-panel";
import { SettingsManager } from "@/components/admin/settings-manager";
import { StaffingManager } from "@/components/admin/staffing-manager";
import { SubscribersManager } from "@/components/admin/subscribers-manager";
import {
  ADMIN_NAV,
  adminApi,
  type AdminTabId,
  type AdminUser,
  type OverviewStats,
} from "@/lib/admin-api";
import "@/styles/admin.scss";

function tabFromPath(pathname: string): AdminTabId {
  const segment = pathname.replace(/^\/admin\/?/, "").split("/")[0] || "dashboard";
  return ADMIN_NAV.some((item) => item.id === segment)
    ? (segment as AdminTabId)
    : "dashboard";
}

export function Component() {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [counts, setCounts] = useState<OverviewStats | undefined>(undefined);
  const location = useLocation();
  const navigate = useNavigate();

  const tab = tabFromPath(location.pathname);

  function selectTab(next: AdminTabId, query = "") {
    navigate(next === "dashboard" ? "/admin" : `/admin/${next}${query}`);
  }

  useEffect(() => {
    apiFetch("/api/admin/me")
      .then((response) => (response.ok ? (response.json() as Promise<AdminUser>) : null))
      .then(setAdmin)
      .catch(() => setAdmin(null))
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    if (!admin) return;
    let active = true;
    adminApi<OverviewStats>("/api/admin/overview")
      .then((stats) => {
        if (active) setCounts(stats);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [admin, tab]);

  if (checking) return <div className="admin-loading">Loading admin workspace...</div>;
  if (!admin) return <AdminLogin onLogin={setAdmin} />;

  return (
    <AdminShell
      activeTab={tab}
      counts={counts}
      onSelectTab={selectTab}
      onLogout={() => {
        setAdmin(null);
        setCounts(undefined);
      }}
    >
      {tab === "dashboard" && <OverviewPanel onNavigate={selectTab} />}
      {tab === "pages" && <PagesManager />}
      {tab === "content" && <ContentManager />}
      {tab === "settings" && <SettingsManager />}
      {tab === "media" && <MediaManager />}
      {tab === "enquiries" && <EnquiriesManager />}
      {tab === "requirements" && <StaffingManager key="requirements" kind="requirements" />}
      {tab === "applications" && <StaffingManager key="applications" kind="applications" />}
      {tab === "bookings" && <BookingsManager />}
      {tab === "subscribers" && <SubscribersManager />}
    </AdminShell>
  );
}
