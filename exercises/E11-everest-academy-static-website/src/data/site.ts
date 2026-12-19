/* ==========================================================================
   Everest Academy — Site configuration
   Centralised metadata and integration settings.
   ========================================================================== */

export interface SiteConfig {
  name: string;
  shortName: string;
  description: string;
  /** Public URL of the live site. Set only when the actual public URL is confirmed. */
  url: string | undefined;
  language: string;
  /** Admissions form URL. Configured via PUBLIC_ADMISSIONS_FORM_URL env var. */
  admissionsFormUrl: string | undefined;
}

export const site: SiteConfig = {
  name: "Everest Academy",
  shortName: "Everest Academy",
  description:
    "Independent school offering a continuous educational pathway from Early Years through Cambridge Primary, IGCSE and A-Level.",
  language: "en-GB",
  // Resolve the public site URL from environment. Leave undefined unless the
  // actual live URL is confirmed — do not invent a canonical URL.
  url: import.meta.env.PUBLIC_SITE_URL,
  // Admissions form integration. Validate: HTTPS or explicitly approved HTTP only.
  admissionsFormUrl: import.meta.env.PUBLIC_ADMISSIONS_FORM_URL,
};

export const isExternalUrlAllowed = (url: string | undefined): boolean => {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};
