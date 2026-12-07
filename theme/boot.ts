/**
 * The look-and-feel boot script. Runs in <head> before the first paint and before
 * Vue boots, and puts the stored palette (`data-theme`) and design (`data-design`)
 * on <html>, plus the palette's colour on `<meta name="theme-color">` (created here,
 * so no server-rendered tag can disagree with it). A daylight user never sees a
 * nocturne flash, a workspace user never sees the terminal shell flash — the gated
 * apps show their `spa-loading-template` splash while the auth middleware runs, and
 * that splash must already be right. An unknown id is ignored and the default
 * applies. Kept dependency-free and tiny — it is inlined into every page.
 */
import { DEFAULT_DESIGN, DESIGNS, DESIGN_STORAGE_KEY } from './designs';
import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY } from './registry';

const themeColors = Object.fromEntries(THEMES.map((theme) => [theme.id, theme.themeColor]));
const designIds = Object.fromEntries(DESIGNS.map((design) => [design.id, 1]));

export const BOOT_SCRIPT = `(function(){try{var h=document.documentElement;function r(k){var m=document.cookie.match(new RegExp('(?:^|; )'+k+'=([^;]*)')),v=m?decodeURIComponent(m[1]):null;if(!v)try{v=localStorage.getItem(k)}catch(e){}return v}var c=${JSON.stringify(
  themeColors,
)},t=r(${JSON.stringify(THEME_STORAGE_KEY)});if(t&&c.hasOwnProperty(t))h.setAttribute('data-theme',t);else t=${JSON.stringify(
  DEFAULT_THEME,
)};var e=document.querySelector('meta[name="theme-color"]');if(!e){e=document.createElement('meta');e.name='theme-color';document.head.appendChild(e)}e.content=c[t];var g=${JSON.stringify(
  designIds,
)},d=r(${JSON.stringify(DESIGN_STORAGE_KEY)});h.setAttribute('data-design',d&&g.hasOwnProperty(d)?d:${JSON.stringify(
  DEFAULT_DESIGN,
)})}catch(e){}})();`;
