<script setup lang="ts">
import { computed } from 'vue';

import { useDesign } from '../../../composables/use-design';

/**
 * Pill that switches the design (`useDesign`) — the page's shell, geometry and
 * component implementations; the palette is `<UiThemeSwitcher>`'s. One click moves
 * to the next design of the registry, and the pill reads `design: <name>` like its
 * `theme:` neighbour. Renders nothing while the registry holds a single design.
 */
withDefaults(
  defineProps<{
    /** Word in front of the design name; pass the app's translation. */
    label?: string;
  }>(),
  { label: 'design' },
);

const { current, designs, setDesign } = useDesign();

const next = computed(() => {
  const index = designs.findIndex((item) => item.id === current.value.id);
  return designs[(index + 1) % designs.length]!;
});

const switchDesign = () => setDesign(next.value.id);
</script>

<template>
  <button
    v-if="designs.length > 1"
    type="button"
    class="hm-pill hm-theme-switch"
    :title="`${label}: ${next.label}`"
    :aria-label="`${label}: ${current.label} → ${next.label}`"
    @click="switchDesign"
  >
    <!-- A layout glyph: a frame with a side column. -->
    <svg
      class="hm-theme-switch__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
      />
      <path d="M9 4v16" />
    </svg>
    {{ label }}: {{ current.label }}
  </button>
</template>
