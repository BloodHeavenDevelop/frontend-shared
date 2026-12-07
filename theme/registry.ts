/**
 * The theme (palette) registry — plain TypeScript with no Nuxt dependency, because
 * two very different places read it: `composables/use-theme.ts` at run time, and
 * `theme/boot.ts`, whose script the layer's `nuxt.config.ts` inlines into every
 * page's <head>.
 *
 * A theme is a `:root[data-theme='<id>']` block in `assets/styles/themes/<id>.css`.
 * Adding one is: write that file, import it in `hm-base.css`, list it here.
 * The other look-and-feel axis — the design — lives in `theme/designs.ts`.
 */

import { PREFERENCE_COOKIE_MAX_AGE, preferenceCookieDomain } from './preference';

export type ThemeId = 'nocturne' | 'daylight';

export interface ThemeDefinition {
  id: ThemeId;
  /** Shown in the switcher. A proper name, so it is not translated. */
  label: string;
  /** Which way the palette leans — drives `color-scheme` and the switcher icon. */
  scheme: 'dark' | 'light';
  /**
   * The browser chrome colour (`<meta name="theme-color">`: the phone's address bar
   * and status bar). It must equal the theme's `--hm-bg` in `themes/<id>.css` — it
   * is repeated here because the boot script sets it before any stylesheet exists,
   * the same reason `spa-loading-template.html` carries its own colours.
   */
  themeColor: string;
}

export const THEMES: readonly ThemeDefinition[] = [
  { id: 'nocturne', label: 'Nocturne', scheme: 'dark', themeColor: '#080c10' },
  { id: 'daylight', label: 'Daylight', scheme: 'light', themeColor: '#f5f7fb' },
];

/** The palette a page has before anyone picks one. Also the bare-`:root` theme. */
export const DEFAULT_THEME: ThemeId = 'nocturne';

/** Where the choice is kept — cookie + localStorage, see `theme/preference.ts`. */
export const THEME_STORAGE_KEY = 'bh-theme';

/** @deprecated use `PREFERENCE_COOKIE_MAX_AGE` from `theme/preference.ts`. */
export const THEME_COOKIE_MAX_AGE = PREFERENCE_COOKIE_MAX_AGE;

/** The `<meta name="theme-color">` element, created on first use. Client only. */
export const applyThemeColor = (id: ThemeId): void => {
  const color = THEMES.find((theme) => theme.id === id)?.themeColor;
  if (!color) return;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.content = color;
};

export const isThemeId = (value: unknown): value is ThemeId =>
  typeof value === 'string' && THEMES.some((theme) => theme.id === value);

/** @deprecated use `preferenceCookieDomain` from `theme/preference.ts`. */
export const themeCookieDomain = preferenceCookieDomain;
