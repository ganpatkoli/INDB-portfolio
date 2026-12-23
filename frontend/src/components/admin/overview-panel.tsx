import {
  adminApi,
  type AdminTabId,
  type Booking,
  type Enquiry,
  type OverviewStats,
} from "@/lib/admin-api";
import { AlertBanner, EmptyState, StatCard, StatusBadge } from "./admin-ui";
import { useAsyncResource } from "./use-async-resource";

interface OverviewData {
  stats: OverviewStats;
  enquiries: Enquiry[];
  bookings: Booking[];
}

const initialData: OverviewData = {
  stats: {
    enquiries: 0,
    requirements: 0,
    applications: 0,
    bookings: 0,
    subscribers: 0,
    media: 0,
    content: 0,
  },
  enquiries: [],
  bookings: [],
};

function initialsOf(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function formatShortDate(isoDate: string): { month: string; day: string } {
  const parts = isoDate.split("-");
  const date = new Date(
    Date.UTC(Number(parts[0] || 2026), Number(parts[1] || 1) - 1, Number(parts[2] || 1)),
  );
  return {
    month: new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(
      date,
    ),
    day: parts[2] || "01",
  };
}

function BreakdownRow({
  label,
  count,
  total,
  tone,
}: {
  label: string;
  count: number;
  total: number;
  tone: "mint" | "gold" | "muted";
}) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="admin-meter">
      <div className="admin-meter-head">
        <span>{label}</span>
        <strong>
          {count} <small>({pct}%)</small>
        </strong>
      </div>
      <div className="admin-meter-track">
        <span
          className={`admin-meter-fill admin-meter-fill--${tone}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function OverviewPanel({ onNavigate }: { onNavigate: (tab: AdminTabId) => void }) {
  const { data, error, reload } = useAsyncResource(
    async (): Promise<OverviewData> => {
      const [stats, enquiries, bookings] = await Promise.all([
        adminApi<OverviewStats>("/api/admin/overview"),
        adminApi<Enquiry[]>("/api/admin/enquiries"),
        adminApi<Booking[]>("/api/admin/bookings"),
      ]);
      return { stats, enquiries, bookings };
    },
    initialData,
    "overview",
  );

  const recentEnquiries = data.enquiries.slice(0, 4);
  const recentBookings = data.bookings.slice(0, 4);

  const enquiryNew = data.enquiries.filter((e) => e.status === "new").length;
  const enquiryRead = data.enquiries.filter((e) => e.status === "read").length;
  const enquiryClosed = data.enquiries.filter((e) => e.status === "closed").length;

  const bookingConfirmed = data.bookings.filter((b) => b.status === "confirmed").length;
  const bookingDone = data.bookings.filter((b) => b.status === "completed").length;

  return (
    <div className="admin-page">
      <section className="admin-hero-banner">
        <div className="admin-hero-copy">
          <div className="admin-status-chip">
            <span className="admin-user-dot" aria-hidden="true" />
            PostgreSQL CMS Live
          </div>
          <h1>Welcome to INDB Studio Control</h1>
          <p>
            Manage all website pages, services, portfolio case studies, client enquiries,
            and discovery call bookings from one unified workspace.
          </p>
        </div>
        <div className="admin-hero-actions">
          <button
            type="button"
            className="admin-primary"
            onClick={() => onNavigate("content")}
          >
            Manage content
          </button>
          <button
            type="button"
            className="admin-secondary"
            onClick={() => onNavigate("media")}
          >
            Upload media
          </button>
          <button type="button" className="admin-secondary" onClick={reload}>
            Refresh
          </button>
        </div>
      </section>

      <AlertBanner message={error} />

      <div className="admin-stats">
        <StatCard
          label="Enquiries"
          value={data.stats.enquiries}
          hint={`${enquiryNew} awaiting review`}
          icon="enquiries"
          tone="mint"
          onClick={() => onNavigate("enquiries")}
        />
        <StatCard
          label="Staffing requirements"
          value={data.stats.requirements}
          hint="Companies looking to hire"
          icon="requirements"
          tone="gold"
          onClick={() => onNavigate("requirements")}
        />
        <StatCard
          label="Job applications"
          value={data.stats.applications}
          hint="Developer profiles with CV"
          icon="applications"
          tone="mint"
          onClick={() => onNavigate("applications")}
        />
        <StatCard
          label="Call bookings"
          value={data.stats.bookings}
          hint={`${bookingConfirmed} confirmed`}
          icon="bookings"
          tone="gold"
          onClick={() => onNavigate("bookings")}
        />
        <StatCard
          label="Subscribers"
          value={data.stats.subscribers}
          hint="Launch list contacts"
          icon="subscribers"
          tone="mint"
          onClick={() => onNavigate("subscribers")}
        />
        <StatCard
          label="Media files"
          value={data.stats.media}
          hint="Uploaded library assets"
          icon="media"
          tone="gold"
          onClick={() => onNavigate("media")}
        />
        <StatCard
          label="Content records"
          value={data.stats.content}
          hint="Website content items"
          icon="content"
          tone="mint"
          onClick={() => onNavigate("content")}
        />
      </div>

      <div className="admin-dashboard-grid">
        <div className="admin-dashboard-col">
          <section className="admin-panel">
            <div className="admin-panel-head">
              <div>
                <small className="admin-panel-eyebrow">Client Inbox</small>
                <h2>Recent enquiries</h2>
              </div>
              <button
                type="button"
                className="admin-link-btn"
                onClick={() => onNavigate("enquiries")}
              >
                Open inbox →
              </button>
            </div>
            {recentEnquiries.length ? (
              <ul className="admin-feed">
                {recentEnquiries.map((item) => (
                  <li key={item.id} onClick={() => onNavigate("enquiries")}>
                    <div className="admin-feed-left">
                      <span className="admin-avatar">{initialsOf(item.name)}</span>
                      <div>
                        <strong>{item.name}</strong>
                        <small>{item.service || item.email}</small>
                      </div>
                    </div>
                    <StatusBadge status={item.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState message="No enquiries received yet." />
            )}
          </section>

          <section className="admin-panel">
            <div className="admin-panel-head">
              <div>
                <small className="admin-panel-eyebrow">Calendar</small>
                <h2>Upcoming call bookings</h2>
              </div>
              <button
                type="button"
                className="admin-link-btn"
                onClick={() => onNavigate("bookings")}
              >
                All bookings →
              </button>
            </div>
            {recentBookings.length ? (
              <ul className="admin-feed">
                {recentBookings.map((item) => {
                  const dateTile = formatShortDate(item.booking_date);
                  return (
                    <li key={item.id} onClick={() => onNavigate("bookings")}>
                      <div className="admin-feed-left">
                        <div className="admin-date-tile">
                          <span>{dateTile.month}</span>
                          <strong>{dateTile.day}</strong>
                        </div>
                        <div>
                          <strong>{item.name}</strong>
                          <small>
                            {item.booking_time} · {item.call_type}
                          </small>
                        </div>
                      </div>
                      <StatusBadge status={item.status} />
                    </li>
                  );
                })}
              </ul>
            ) : (
              <EmptyState message="No calls booked yet." />
            )}
          </section>
        </div>

        <div className="admin-dashboard-col">
          <section className="admin-panel">
            <div className="admin-panel-head">
              <div>
                <small className="admin-panel-eyebrow">Pipeline</small>
                <h2>Inbox &amp; Schedule health</h2>
              </div>
            </div>
            <div className="admin-meters">
              <BreakdownRow
                label="New enquiries"
                count={enquiryNew}
                total={data.enquiries.length}
                tone="mint"
              />
              <BreakdownRow
                label="In progress / read"
                count={enquiryRead}
                total={data.enquiries.length}
                tone="gold"
              />
              <BreakdownRow
                label="Closed enquiries"
                count={enquiryClosed}
                total={data.enquiries.length}
                tone="muted"
              />
              <BreakdownRow
                label="Confirmed calls"
                count={bookingConfirmed}
                total={data.bookings.length}
                tone="mint"
              />
              <BreakdownRow
                label="Completed calls"
                count={bookingDone}
                total={data.bookings.length}
                tone="gold"
              />
            </div>
          </section>

          <section className="admin-panel">
            <div className="admin-panel-head">
              <div>
                <small className="admin-panel-eyebrow">Shortcuts</small>
                <h2>Quick workspace actions</h2>
              </div>
            </div>
            <div className="admin-shortcuts">
              <button type="button" onClick={() => onNavigate("content")}>
                <strong>Edit services &amp; projects</strong>
                <span>Update portfolio cards and service pages</span>
              </button>
              <button type="button" onClick={() => onNavigate("settings")}>
                <strong>Configure SEO &amp; home hero</strong>
                <span>Change headlines, SEO and site details</span>
              </button>
              <button type="button" onClick={() => onNavigate("media")}>
                <strong>Manage media uploads</strong>
                <span>Upload images and copy asset URLs</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
