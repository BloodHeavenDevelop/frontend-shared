<script setup lang="ts">
/** Workspace icon button — round hover wash instead of the terminal's framed tile.
 *  Same API as the terminal `<UiIconButton>`. */
interface Props {
  variant?: 'toolbar' | 'ghost' | 'custom';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

withDefaults(defineProps<Props>(), {
  variant: 'toolbar',
  disabled: false,
  type: 'button',
});
</script>

<template>
  <button
    :type="type"
    class="hm-ws-icon-btn"
    :class="[`hm-ws-icon-btn--${variant}`]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<style scoped>
.hm-ws-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid transparent;
  color: var(--hm-muted);
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s;
}

.hm-ws-icon-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.hm-ws-icon-btn--toolbar {
  width: 34px;
  height: 34px;
  border-radius: var(--hm-ws-radius-sm);
  background: var(--hm-surface);
  border-color: var(--hm-border);
}

.hm-ws-icon-btn--ghost {
  width: 28px;
  height: 28px;
  border-radius: 999px;
}

.hm-ws-icon-btn--toolbar:hover:not(:disabled),
.hm-ws-icon-btn--ghost:hover:not(:disabled) {
  background: color-mix(in srgb, var(--hm-text) 6%, transparent);
  color: var(--hm-text);
}

.hm-ws-icon-btn--custom {
  padding: 0;
}

.hm-ws-icon-btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--hm-accent) 30%, transparent);
}

@media (max-width: 768px) {
  .hm-ws-icon-btn--toolbar,
  .hm-ws-icon-btn--ghost {
    width: 44px;
    height: 44px;
  }
}
</style>
