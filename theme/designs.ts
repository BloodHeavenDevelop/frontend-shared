/**
 * The design registry — plain TypeScript with no Nuxt dependency, read at run time
 * by `composables/use-design.ts` and at config time by `theme/boot.ts`.
 *
 * A design is the second look-and-feel axis next to the palette (`theme/registry.ts`):
 * the palette says which colours, the design says what the page is made of — shell
 * layout, geometry, density, and, where it needs to, its own markup of a component.
 * Any design works with any palette.
 *
 * A design is three things:
 *   - `assets/styles/designs/<id>.css` — `:root[data-design='<id>']` rules over the
 *     `.hm-*` primitives (applications use those classes directly);
 *   - `designs/<id>/<Name>.vue` — its own implementation of a `components/ui/<Name>`
 *     whose public component is a dispatcher (`theme/design-component.ts`); a design
 *     without an implementation of a component falls back to the default one;
 *   - an entry here.
 */

export type DesignId = 'terminal' | 'workspace';

export interface DesignDefinition {
  id: DesignId;
  /** Shown in the switcher. A proper name, so it is not translated. */
  label: string;
}

export const DESIGNS: readonly DesignDefinition[] = [
  { id: 'terminal', label: 'Terminal' },
  { id: 'workspace', label: 'Workspace' },
];

/** The design a page has before anyone picks one. Also the bare-`:root` design and
 *  the fallback implementation of every dispatched component. */
export const DEFAULT_DESIGN: DesignId = 'terminal';

/** Cookie + localStorage key, see `theme/preference.ts`. */
export const DESIGN_STORAGE_KEY = 'bh-design';

export const isDesignId = (value: unknown): value is DesignId =>
  typeof value === 'string' && DESIGNS.some((design) => design.id === value);
