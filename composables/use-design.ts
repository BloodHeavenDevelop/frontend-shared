import { computed, getCurrentInstance, onMounted } from 'vue';

import { DEFAULT_DESIGN, DESIGNS, DESIGN_STORAGE_KEY, isDesignId } from '../theme/designs';
import type { DesignDefinition, DesignId } from '../theme/designs';
import { persistPreference } from '../theme/preference';

export { DEFAULT_DESIGN, DESIGNS };
export type { DesignDefinition, DesignId };

const DESIGN_STATE_KEY = 'shared-design';

/**
 * The first value of the state. Unlike the palette (pure CSS), a design changes the
 * markup of dispatched components, so the state must be right before the first
 * render: on the server it comes from the request's `bh-design` cookie (an SSR page
 * then hydrates without a mismatch), on a client-rendered page from the `data-design`
 * the boot script already put on <html>.
 */
const initialDesign = (): DesignId => {
  if (import.meta.server) {
    const cookie = useCookie<string | null>(DESIGN_STORAGE_KEY, { readonly: true }).value;
    return isDesignId(cookie) ? cookie : DEFAULT_DESIGN;
  }
  const current = document.documentElement.getAttribute('data-design');
  return isDesignId(current) ? current : DEFAULT_DESIGN;
};

/**
 * The active design: which shell, geometry and component implementations the page
 * renders (`theme/designs.ts`). Independent of the palette (`useTheme()`).
 *
 * The design is a `data-design` attribute on <html> — the `.hm-*` rules of
 * `assets/styles/designs/<id>.css` switch with it — and the state the dispatched
 * components (`theme/design-component.ts`) render from. Switching re-mounts those
 * components in the new design. The choice is a per-browser preference
 * (cookie on the platform's parent domain + localStorage), like the palette.
 */
export function useDesign() {
  const design = useState<DesignId>(DESIGN_STATE_KEY, initialDesign);

  // A client-only page whose state was created before the boot script ran (never
  // in practice) or a stale SSR payload: re-read <html> once mounted.
  if (import.meta.client && getCurrentInstance()) {
    onMounted(() => {
      const current = document.documentElement.getAttribute('data-design');
      if (isDesignId(current) && current !== design.value) design.value = current;
    });
  }

  const setDesign = (id: DesignId) => {
    if (!isDesignId(id)) return;
    design.value = id;
    if (!import.meta.client) return;
    document.documentElement.setAttribute('data-design', id);
    persistPreference(DESIGN_STORAGE_KEY, id);
  };

  const current = computed<DesignDefinition>(
    () => DESIGNS.find((item) => item.id === design.value) ?? DESIGNS[0]!,
  );

  return { design, current, designs: DESIGNS, setDesign };
}
