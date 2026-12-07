import { defineComponent, h, ref } from 'vue';
import type { Component } from 'vue';

import { useDesign } from '../composables/use-design';
import { DEFAULT_DESIGN } from './designs';
import type { DesignId } from './designs';

type Implementations<T extends Component> = { [DEFAULT_DESIGN]: T } & Partial<
  Record<Exclude<DesignId, typeof DEFAULT_DESIGN>, Component>
>;

/**
 * A component with one implementation per design and one public API.
 *
 * `components/ui/<Name>/<Name>.vue` of a dispatched component is only this:
 *
 *   <script lang="ts">
 *   import Terminal from '../../../designs/terminal/Button.vue';
 *   import Workspace from '../../../designs/workspace/Button.vue';
 *   import { defineDesignComponent } from '../../../theme/design-component';
 *
 *   export default defineDesignComponent('UiButton', { terminal: Terminal, workspace: Workspace });
 *   </script>
 *
 * so `<UiButton>` and `#shared-ui/Button/Button.vue` keep their names and paths. The
 * dispatcher declares no props of its own: props, `v-model`, listeners, `class` and
 * `style` reach the implementation through `attrs`, slots are handed over as they are,
 * and whatever the implementation `defineExpose`s is readable through a template ref
 * on the dispatcher. A design without an implementation renders the default one.
 *
 * The return type is the default implementation's, so the props of `<UiButton>` stay
 * typed for vue-tsc — every implementation must accept exactly that API.
 */
export function defineDesignComponent<T extends Component>(
  name: string,
  implementations: Implementations<T>,
): T {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs, slots, expose }) {
      const { design } = useDesign();
      const inner = ref<Record<string, unknown> | null>(null);

      // Forward the implementation's exposed API (e.g. `<UiForm>`'s `validate`).
      expose(
        new Proxy(
          {},
          {
            get: (_target, key) => (inner.value ? Reflect.get(inner.value, key) : undefined),
            has: (_target, key) => !!inner.value && key in inner.value,
          },
        ),
      );

      return () => {
        const byDesign = implementations as Partial<Record<DesignId, Component>>;
        const impl = (byDesign[design.value] ?? byDesign[DEFAULT_DESIGN]) as Component;
        // Keyed by design so a switch re-mounts instead of patching one
        // implementation's DOM with another's vnodes.
        return h(impl, { ...attrs, ref: inner, key: design.value }, slots);
      };
    },
  }) as unknown as T;
}
