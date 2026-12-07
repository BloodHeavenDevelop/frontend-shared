<script setup lang="ts">
import type { ToastType } from '../../components/ui/ToastsContainer/composables';

/**
 * Workspace toast — an elevated card with a tinted status icon disc and no side
 * stripe. Same API and dismissal rules as the terminal `<UiToast>` (errors never
 * auto-dismiss).
 */
interface Props {
  delay?: number;
  manual?: boolean;
  type?: ToastType;
  noProgress?: boolean;
  noBorder?: boolean;
  loader?: {
    show: boolean;
    color: string;
  };
  icon?: {
    name: string;
    color: string;
  };
}

interface Emits {
  (event: 'close'): void;
}

const emit = defineEmits<Emits>();

const props = defineProps<Props>();

const slots = useSlots() as Record<string, any>;

const onClose = () => {
  emit('close');
};

const isAutoDismiss = computed(() => !!props.delay && !props.manual && props.type !== 'error');

if (isAutoDismiss.value) {
  useTimeoutFn(onClose, props.delay as number);
}

watch(
  () => [props.delay, props.manual, props.type],
  () => {
    if (isAutoDismiss.value) {
      useTimeoutFn(onClose, props.delay as number);
    }
  },
);

const tone = computed(() => `hm-ws-toast--${props.type ?? 'info'}`);
</script>

<template>
  <div
    class="hm-ws-toast just-toast"
    :class="[tone, { 'hm-ws-toast--bare': noBorder }]"
  >
    <span
      v-if="icon?.name || loader?.show || type"
      class="hm-ws-toast__disc"
      aria-hidden="true"
    >
      <UiCircularLoader
        v-if="loader?.show"
        class="text-[16px]"
        :style="{ color: loader.color }"
      />
      <UiAppIcon
        v-else-if="icon?.name"
        class="w-4 h-4"
        :name="icon.name"
        :color="icon.color"
      />
      <span
        v-else
        class="hm-ws-toast__dot"
      />
    </span>

    <div
      v-if="slots.title || slots.description"
      class="hm-ws-toast__content"
    >
      <span
        v-if="slots.title"
        class="hm-ws-toast__title"
        ><slot name="title"
      /></span>
      <span
        v-if="slots.description"
        class="hm-ws-toast__description"
        ><slot name="description"
      /></span>
    </div>

    <div
      v-if="slots.default"
      class="hm-ws-toast__extra"
    >
      <slot />
    </div>

    <button
      type="button"
      class="hm-ws-toast__close"
      aria-label="Close"
      @click.stop="onClose"
    >
      <UiAppIcon
        class="h-4 w-4"
        name="x-mark"
      />
    </button>

    <div
      v-if="!noProgress && isAutoDismiss"
      class="hm-ws-toast__progress"
    >
      <div
        class="hm-ws-toast__progress-bar"
        :style="{ animationDuration: delay ? `${delay}ms` : undefined }"
      />
    </div>
  </div>
</template>

<style scoped>
.hm-ws-toast {
  --hm-ws-toast-tone: var(--hm-accent);
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 300px;
  max-width: 420px;
  padding: 14px 44px 14px 14px;
  overflow: hidden;
  pointer-events: auto;
  font-family: var(--hm-font-body);
  color: var(--hm-text);
  background: var(--hm-surface);
  border: 1px solid var(--hm-border);
  border-radius: var(--hm-ws-radius-md);
  box-shadow: var(--hm-ws-shadow-lg);
}

.hm-ws-toast--bare {
  border-color: transparent;
}

.hm-ws-toast--success {
  --hm-ws-toast-tone: var(--hm-ok);
}

.hm-ws-toast--error {
  --hm-ws-toast-tone: var(--hm-error);
}

.hm-ws-toast--warning {
  --hm-ws-toast-tone: var(--hm-warning);
}

.hm-ws-toast__disc {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  color: var(--hm-ws-toast-tone);
  background: color-mix(in srgb, var(--hm-ws-toast-tone) 14%, transparent);
}

.hm-ws-toast__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
}

.hm-ws-toast__content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding-top: 4px;
}

.hm-ws-toast__title {
  font-size: 14px;
  font-weight: 600;
}

.hm-ws-toast__description {
  font-size: 13px;
  color: var(--hm-muted);
}

.hm-ws-toast__extra {
  margin-top: 8px;
}

.hm-ws-toast__close {
  position: absolute;
  top: 12px;
  right: 12px;
  display: inline-flex;
  padding: 2px;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--hm-muted);
  cursor: pointer;
}

.hm-ws-toast__close:hover {
  color: var(--hm-text);
  background: color-mix(in srgb, var(--hm-text) 6%, transparent);
}

.hm-ws-toast__progress {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 3px;
  overflow: hidden;
}

.hm-ws-toast__progress-bar {
  width: 100%;
  height: 100%;
  background: var(--hm-ws-toast-tone);
  opacity: 0.6;
  animation-name: hm-fill-in;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
</style>
