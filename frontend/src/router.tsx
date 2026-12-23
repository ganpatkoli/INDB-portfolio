import { createBrowserRouter, redirect, type RouteObject } from "react-router";
import { RootLayout } from "@/components/layout/root-layout";
import { NotFoundPage } from "@/pages/not-found";
import { RouteError } from "@/pages/route-error";
import { loadSiteContent } from "@/lib/site-content";

const routes: RouteObject[] = [
  { path: "/admin", lazy: () => import("@/pages/admin"), errorElement: <RouteError /> },
  { path: "/admin/*", lazy: () => import("@/pages/admin"), errorElement: <RouteError /> },
  {
    id: "root",
    loader: loadSiteContent,
    element: <RootLayout />,
    // Shown for the instant the first page's code and data load. Silences the router's warning.
    HydrateFallback: () => null,
    errorElement: <RouteError />,
    children: [
      // Each page is its own chunk, loaded when the visitor first opens it.
      { index: true, lazy: () => import("@/pages/home") },
      { path: "/about", lazy: () => import("@/pages/about") },
      { path: "/services", lazy: () => import("@/pages/services") },
      { path: "/services/:slug", lazy: () => import("@/pages/service-detail") },
      { path: "/portfolio", lazy: () => import("@/pages/portfolio") },
      { path: "/portfolio/:slug", lazy: () => import("@/pages/portfolio-detail") },
      { path: "/team", lazy: () => import("@/pages/team") },
      { path: "/team/:slug", lazy: () => import("@/pages/team-detail") },
      { path: "/blog", lazy: () => import("@/pages/blog") },
      { path: "/blog/:slug", lazy: () => import("@/pages/blog-detail") },
      { path: "/faq", lazy: () => import("@/pages/faq") },
      { path: "/outsource-development-india", lazy: () => import("@/pages/outsource-development") },
      { path: "/it-staffing", lazy: () => import("@/pages/it-staffing") },
      { path: "/contact-us", lazy: () => import("@/pages/contact-us") },
      { path: "/coming-soon", lazy: () => import("@/pages/coming-soon") },
      // Alternative addresses. Add the same rules at your host (public/_redirects,
      // vercel.json, public/.htaccess) so search engines see a real 301.
      { path: "/digital-agency", loader: () => redirect("/") },
      { path: "/contact", loader: () => redirect("/contact-us") },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
