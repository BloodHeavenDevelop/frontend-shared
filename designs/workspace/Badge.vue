<script setup lang="ts">
import type { BadgeVariant } from '../../components/ui/Badge/types';

/** Workspace badge — a rounded pill with a status dot, sentence case. Same API as
 *  the terminal `<UiBadge>`. */
interface Props {
  variant?: BadgeVariant;
}

withDefaults(defineProps<Props>(), {
  variant: 'custom',
});
</script>

<template>
  <span
    class="hm-ws-badge"
    :class="[`hm-ws-badge--${variant}`]"
  >
    <span
      v-if="variant !== 'custom'"
      class="hm-ws-badge__dot"
      aria-hidden="true"
    />
    <slot />
  </span>
</template>

<style scoped>
.hm-ws-badge {
  --hm-ws-badge-tone: var(--hm-muted);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 2px 10px;
  border-radius: 999px;
  font-family: var(--hm-font-body);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  color: var(--hm-ws-badge-tone);
  background: color-mix(in srgb, var(--hm-ws-badge-tone) 12%, transparent);
}

.hm-ws-badge__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.hm-ws-badge--success {
  --hm-ws-badge-tone: var(--hm-ok);
}

.hm-ws-badge--error {
  --hm-ws-badge-tone: var(--hm-error);
}

.hm-ws-badge--warning {
  --hm-ws-badge-tone: var(--hm-warning);
}

.hm-ws-badge--info {
  --hm-ws-badge-tone: var(--hm-accent);
}

.hm-ws-badge--pending {
  --hm-ws-badge-tone: var(--hm-paused-l);
}

.hm-ws-badge--custom {
  color: var(--hm-text);
  background: color-mix(in srgb, var(--hm-text) 6%, transparent);
}
</style>
