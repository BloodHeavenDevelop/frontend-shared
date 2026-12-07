<script setup lang="ts">
import { ref } from 'vue';

import { useSheetDrag } from '../../components/ui/PopupBox/sheet-drag';

/**
 * Workspace dialog: a raised card with a soft shadow, a roomy header with a round
 * close button and no rule under it. Same API as the terminal `<UiPopupBox>`; the
 * `.hm-modal` base (width variable, phone bottom sheet) is shared.
 */
interface Props {
  title?: string;
  isUnclosable?: boolean;
  boxWidth?: string;
  showHead?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  isUnclosable: false,
  boxWidth: '520px',
  showHead: true,
});

const emit = defineEmits<{
  close: [];
}>();

function onClose(): void {
  emit('close');
}

const sheet = ref<HTMLElement | null>(null);
useSheetDrag(sheet, onClose, () => !props.isUnclosable);
</script>

<template>
  <div
    ref="sheet"
    class="hm-modal hm-ws-dialog"
    :style="{ '--hm-modal-width': boxWidth }"
  >
    <div
      v-if="showHead"
      class="hm-ws-dialog__head"
    >
      <h2
        v-if="title"
        class="hm-ws-dialog__title"
      >
        {{ title }}
      </h2>
      <button
        v-if="!isUnclosable"
        type="button"
        class="hm-ws-dialog__close"
        aria-label="Close"
        @click="onClose"
      >
        <UiAppIcon
          name="x-mark"
          class="w-4 h-4"
        />
      </button>
    </div>
    <div class="hm-ws-dialog__body">
      <slot name="content" />
    </div>
  </div>
</template>

<style scoped>
.hm-ws-dialog {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 0;
  text-align: left;
}

.hm-ws-dialog__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px 4px;
}

.hm-ws-dialog__title {
  margin: 0;
  font-family: var(--hm-font-display);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--hm-text);
}

.hm-ws-dialog__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  margin-left: auto;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--hm-muted);
  cursor: pointer;
  transition:
    background 0.15s,
    color 0.15s;
}

.hm-ws-dialog__close:hover {
  background: color-mix(in srgb, var(--hm-text) 6%, transparent);
  color: var(--hm-text);
}

.hm-ws-dialog__body {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 16px 24px 24px;
}
</style>
