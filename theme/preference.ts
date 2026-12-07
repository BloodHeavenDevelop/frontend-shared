/**
 * Per-browser look-and-feel preferences (the palette `bh-theme`, the design
 * `bh-design`) share one storage scheme: a cookie on the platform's parent domain
 * (`*.bh.localhost`, `*.bloodheaven.nexus`) so one pick follows the user across every
 * app, plus `localStorage` as the fallback for hosts that cannot share a cookie (a
 * bare `localhost`, an IP, a public suffix the browser refuses).
 *
 * Plain TypeScript with no Nuxt dependency — the boot script in `theme/boot.ts` is
 * built from the same constants at config time.
 */

/** One year — a preference, not a session. */
export const PREFERENCE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/**
 * The cookie domain for a hostname: its last two labels, so `auth.bh.localhost`
 * and `tasks.bh.localhost` share `bh.localhost`. `undefined` for a single-label
 * host or an IP address, where a host-only cookie is all a browser allows.
 */
export const preferenceCookieDomain = (hostname: string): string | undefined => {
  if (/^[\d.]+$/.test(hostname) || hostname.includes(':')) return undefined;
  const labels = hostname.split('.');
  return labels.length >= 2 ? labels.slice(-2).join('.') : undefined;
};

/** Writes the cookie and the `localStorage` copy. Client only. */
export const persistPreference = (key: string, value: string): void => {
  const domain = preferenceCookieDomain(window.location.hostname);
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie =
    `${key}=${encodeURIComponent(value)}; Path=/; Max-Age=${PREFERENCE_COOKIE_MAX_AGE}` +
    `; SameSite=Lax${domain ? `; Domain=${domain}` : ''}${secure}`;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage blocked (private window, site data off) — the cookie still holds it.
  }
};
