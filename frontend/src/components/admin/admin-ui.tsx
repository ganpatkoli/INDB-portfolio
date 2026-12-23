import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";
import { AdminIcon } from "./admin-icons";

export function AdminBrand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="admin-brand">
      {!compact && (
        <img src="/images/logo-footer.png" alt={siteConfig.name} />
      )}
      <span className="admin-brand-pill">{compact ? "CMS" : "ADMIN"}</span>
    </div>
  );
}

export function AdminPageHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="admin-heading">
      <div>
        <small>{eyebrow}</small>
        <h1>{title}</h1>
        {subtitle && <p className="admin-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="admin-heading-action">{action}</div>}
    </div>
  );
}

export function ExportButton({ count, onClick }: { count: number; onClick: () => void }) {
  return (
    <button type="button" className="admin-primary" disabled={!count} onClick={onClick}>
      Export CSV ({count})
    </button>
  );
}

export function AlertBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div className="admin-alert" role="alert">
      {message}
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return <div className="admin-empty">{message}</div>;
}

export function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "new" ||
    status === "confirmed" ||
    status === "published" ||
    status === "active"
      ? "mint"
      : status === "read" || status === "completed"
        ? "gold"
        : "muted";
  return <span className={`admin-badge admin-badge--${tone}`}>{status}</span>;
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  tone = "mint",
  onClick,
}: {
  label: string;
  value: number;
  hint?: string;
  icon: "enquiries" | "requirements" | "applications" | "bookings" | "subscribers" | "media" | "content";
  tone?: "mint" | "gold";
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className={`admin-stat-card admin-stat-card--${tone} ${onClick ? "clickable" : ""}`}
      onClick={onClick}
    >
      <div className="admin-stat-top">
        <span className="admin-stat-icon">
          <AdminIcon id={icon} />
        </span>
        {onClick && <span className="admin-stat-arrow">↗</span>}
      </div>
      <strong>{value}</strong>
      <div className="admin-stat-meta">
        <span>{label}</span>
        {hint && <small>{hint}</small>}
      </div>
    </button>
  );
}

export function SearchToolbar({
  search,
  onSearchChange,
  placeholder,
  filters,
  activeFilter,
  onFilterChange,
  counts,
}: {
  counts?: Record<string, number>;
  search: string;
  onSearchChange: (value: string) => void;
  placeholder: string;
  filters?: ReadonlyArray<string>;
  activeFilter?: string;
  onFilterChange?: (filter: string) => void;
}) {
  return (
    <div className="admin-toolbar">
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {filters && onFilterChange && (
        <div className="admin-tabs">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "active" : ""}
              onClick={() => onFilterChange(filter)}
            >
              {filter}
              {counts ? <b>{filter === "all" ? counts.all : (counts[filter] ?? 0)}</b> : null}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function StatusSelect({
  value,
  options,
  onChange,
}: {
  value: string;
  options: ReadonlyArray<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  return (
    <select
      className={`admin-status admin-status--${value}`}
      aria-label="Status"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
