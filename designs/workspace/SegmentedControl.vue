<script setup lang="ts" generic="T extends string | number">
/** Workspace segmented control — a recessed track whose active option is a raised
 *  surface chip. Same API as the terminal `<UiSegmentedControl>`. */
interface Option<T> {
  label: string;
  value: T;
  disabled?: boolean;
}

interface Props {
  options: Option<T>[];
  size?: 'sm' | 'md';
  ariaLabel?: string;
}

withDefaults(defineProps<Props>(), {
  size: 'md',
  ariaLabel: undefined,
});

const model = defineModel<T>({ required: true });

const onSelect = (value: T, disabled?: boolean) => {
  if (disabled) return;
  model.value = value;
};
</script>

<template>
  <div
    class="hm-ws-seg"
    :class="[`hm-ws-seg--${size}`]"
    role="tablist"
    :aria-label="ariaLabel"
  >
    <button
      v-for="opt in options"
      :key="String(opt.value)"
      type="button"
      role="tab"
      class="hm-ws-seg__item"
      :class="{ 'hm-ws-seg__item--active': model === opt.value }"
      :aria-selected="model === opt.value"
      :disabled="opt.disabled"
      @click="onSelect(opt.value, opt.disabled)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>

<style scoped>
.hm-ws-seg {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: var(--hm-ws-radius-sm);
  background: color-mix(in srgb, var(--hm-text) 6%, transparent);
}

.hm-ws-seg__item {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  padding: 0 14px;
  border: none;
  border-radius: calc(var(--hm-ws-radius-sm) - 2px);
  background: transparent;
  font-family: var(--hm-font-body);
  font-size: 13px;
  font-weight: 500;
  color: var(--hm-muted);
  white-space: nowrap;
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s,
    box-shadow 0.15s;
}

.hm-ws-seg--sm .hm-ws-seg__item {
  height: 22px;
  padding: 0 10px;
  font-size: 12px;
}

.hm-ws-seg__item:hover:not(:disabled):not(.hm-ws-seg__item--active) {
  color: var(--hm-text);
}

.hm-ws-seg__item--active {
  background: var(--hm-surface);
  color: var(--hm-text);
  box-shadow: 0 1px 3px color-mix(in srgb, var(--hm-shadow) 25%, transparent);
}

.hm-ws-seg__item:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .hm-ws-seg {
    display: flex;
    width: 100%;
  }

  .hm-ws-seg__item {
    flex: 1 1 0;
    min-width: 0;
  }

  .hm-ws-seg--md .hm-ws-seg__item,
  .hm-ws-seg--sm .hm-ws-seg__item {
    height: 40px;
  }
}
</style>
