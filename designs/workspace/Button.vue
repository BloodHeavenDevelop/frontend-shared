<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router';

import { NuxtLink } from '#components';
import type { ButtonHtmlType, ButtonSize, ButtonVariant } from '../../components/ui/Button/types';

/**
 * Workspace button. Same API as the terminal `<UiButton>`; the variants read as a
 * product UI's hierarchy rather than a row of tinted chips:
 *   primary  solid accent fill
 *   cyan     the default — a raised surface button with a hairline border
 *   green / purple / red  solid status fills (confirm / special / destructive)
 *   neutral  borderless text button
 */
interface Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: ButtonHtmlType;
  to?: RouteLocationRaw;
  loading?: boolean;
  disabled?: boolean;
  icon?: string;
  trailing?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'cyan',
  size: 'md',
  type: 'button',
  to: undefined,
  loading: false,
  disabled: false,
  trailing: false,
});

const isLink = computed(() => props.to !== undefined);
</script>

<template>
  <component
    :is="isLink ? NuxtLink : 'button'"
    :type="isLink ? undefined : type"
    :to="isLink ? to : undefined"
    :disabled="isLink ? undefined : disabled || loading"
    class="hm-ws-btn"
    :class="[`hm-ws-btn--${variant}`, `hm-ws-btn--${size}`]"
  >
    <span
      class="hm-ws-btn__inner"
      :class="{ 'hm-ws-btn__inner--hidden': loading }"
    >
      <ClientOnly>
        <UiAppIcon
          v-if="icon && !trailing"
          class="hm-ws-btn__icon"
          :name="icon"
        />
      </ClientOnly>

      <slot />

      <ClientOnly>
        <UiAppIcon
          v-if="icon && trailing"
          class="hm-ws-btn__icon"
          :name="icon"
        />
      </ClientOnly>
    </span>

    <UiCircularLoader
      v-if="loading"
      class="hm-ws-btn__loader"
    />
  </component>
</template>

<style scoped>
.hm-ws-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  padding: 0 16px;
  border-radius: var(--hm-ws-radius-sm);
  border: 1px solid transparent;
  font-family: var(--hm-font-body);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition:
    background 0.15s,
    border-color 0.15s,
    box-shadow 0.15s,
    filter 0.15s;
}

.hm-ws-btn:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--hm-accent) 30%, transparent);
}

.hm-ws-btn--sm {
  height: 28px;
  padding: 0 12px;
  font-size: 12px;
}

.hm-ws-btn--primary {
  background: var(--hm-accent);
  color: var(--hm-on-accent);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--hm-shadow) 20%, transparent);
}

.hm-ws-btn--cyan {
  background: var(--hm-surface);
  border-color: var(--hm-border);
  color: var(--hm-text);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--hm-shadow) 10%, transparent);
}

.hm-ws-btn--cyan:hover:not(:disabled) {
  border-color: color-mix(in srgb, var(--hm-accent) 50%, var(--hm-border));
  color: var(--hm-accent);
}

.hm-ws-btn--green {
  background: var(--hm-ok);
  color: var(--hm-on-accent);
}

.hm-ws-btn--purple {
  background: var(--hm-purple);
  color: var(--hm-on-accent);
}

.hm-ws-btn--red {
  background: var(--hm-error);
  color: var(--hm-on-accent);
}

.hm-ws-btn--primary:hover:not(:disabled),
.hm-ws-btn--green:hover:not(:disabled),
.hm-ws-btn--purple:hover:not(:disabled),
.hm-ws-btn--red:hover:not(:disabled) {
  filter: brightness(1.08);
}

.hm-ws-btn--neutral {
  background: transparent;
  color: var(--hm-muted);
}

.hm-ws-btn--neutral:hover:not(:disabled) {
  background: color-mix(in srgb, var(--hm-text) 6%, transparent);
  color: var(--hm-text);
}

.hm-ws-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.hm-ws-btn__inner {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.hm-ws-btn__inner--hidden {
  visibility: hidden;
  pointer-events: none;
}

.hm-ws-btn__icon {
  width: 14px;
  height: 14px;
}

.hm-ws-btn__loader {
  position: absolute;
  top: 50%;
  left: 50%;
  font-size: 14px;
  margin-top: -0.5em;
  margin-left: -0.5em;
}

@media (max-width: 768px) {
  .hm-ws-btn,
  .hm-ws-btn--sm {
    min-height: var(--hm-touch-min);
    font-size: 15px;
  }
}
</style>
