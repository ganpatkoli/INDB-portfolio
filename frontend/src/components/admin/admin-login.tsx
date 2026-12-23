import { useState, type FormEvent } from "react";
import { adminApi, type AdminUser } from "@/lib/admin-api";
import { AdminBrand, AlertBanner } from "./admin-ui";

export function AdminLogin({ onLogin }: { onLogin: (admin: AdminUser) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Dev-only shortcut: credentials come from .env.local, never from source,
  // and the whole branch is stripped from production builds.
  const devEmail = import.meta.env.DEV ? import.meta.env.VITE_DEV_ADMIN_EMAIL : undefined;
  const devPassword = import.meta.env.DEV ? import.meta.env.VITE_DEV_ADMIN_PASSWORD : undefined;

  async function login(creds: { email: string; password: string }) {
    setBusy(true);
    setError("");
    try {
      const admin = await adminApi<AdminUser>("/api/admin/login", {
        method: "POST",
        body: JSON.stringify(creds),
      });
      onLogin(admin);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void login({ email, password });
  }

  return (
    <main className="admin-login">
      <form className="admin-login-card" onSubmit={submit}>
        <AdminBrand />
        <div className="admin-login-copy">
          <small>Studio Workspace</small>
          <h1>Admin Sign In</h1>
          <p>Manage website pages, media assets, enquiries, and call bookings.</p>
        </div>
        <AlertBanner message={error} />
        <label>
          Email address
          <input
            type="email"
            placeholder="admin@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <button className="admin-primary" disabled={busy}>
          {busy ? "Signing in..." : "Sign in to dashboard"}
        </button>
        {devEmail && devPassword ? (
          <button
            type="button"
            className="admin-primary"
            disabled={busy}
            onClick={() => void login({ email: devEmail, password: devPassword })}
          >
            ⚡ Quick login (dev only)
          </button>
        ) : null}
        <a className="admin-back-link" href="/">
          ← Back to website
        </a>
      </form>
    </main>
  );
}
