/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  /** Where the forms are sent: "/api/forms" (serverless function) or a form service URL. */
  readonly VITE_FORM_ENDPOINT?: string;
  /** API address. Unset: the dev proxy in development, the live API in a production build. */
  readonly VITE_API_URL?: string;
  /** Public access key for services that need one (for example Web3Forms). */
  readonly VITE_FORM_ACCESS_KEY?: string;
  /** Dev-only quick-login credentials (set in .env.local, ignored in production builds). */
  readonly VITE_DEV_ADMIN_EMAIL?: string;
  readonly VITE_DEV_ADMIN_PASSWORD?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** List of lighter image copies, made by vite-plugins/optimize-images.ts during a build. */
declare module "virtual:image-variants" {
  import type { ImageVariantMap } from "@/lib/image-variants";
  const variants: ImageVariantMap;
  export default variants;
}
