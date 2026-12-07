<script setup lang="ts">
import { ref } from 'vue';

import { useSheetDrag } from '../../components/ui/PopupBox/sheet-drag';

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

// On a phone the box is a bottom sheet; its handle drags it closed (§ M14) unless
// the popup cannot be dismissed at all.
const sheet = ref<HTMLElement | null>(null);
useSheetDrag(sheet, onClose, () => !props.isUnclosable);
</script>

<template>
  <!-- The width goes through `--hm-modal-width`, not an inline `width`: an inline
       width beats every stylesheet rule, so the phone bottom sheet (mobility § M14)
       could never take the full viewport width. -->
  <div
    ref="sheet"
    class="hm-modal relative text-left rtl:text-right flex flex-col pb-0"
    :style="{ '--hm-modal-width': boxWidth }"
  >
    <div
      v-if="showHead"
      class="flex items-center justify-between pt-6 pb-5 px-6 border-b border-hm-border"
    >
      <p
        v-if="title"
        class="hm-modal__title !mb-0"
      >
        {{ title }}
      </p>
      <span
        v-if="!isUnclosable"
        class="cursor-pointer transition-colors duration-200 text-hm-muted hover:text-hm-text"
        @click="onClose"
      >
        <UiAppIcon
          name="x-mark"
          class="w-5 h-5"
        />
      </span>
    </div>
    <div class="flex flex-col w-full p-6">
      <slot name="content" />
    </div>
  </div>
</template>
