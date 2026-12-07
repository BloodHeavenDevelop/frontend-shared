<script setup lang="ts">
import { computed } from 'vue';

import type { AppMeta } from '../../components/ui/AppHeader/types';
import DesignSwitcher from '../../components/ui/DesignSwitcher/DesignSwitcher.vue';
import ThemeSwitcher from '../../components/ui/ThemeSwitcher/ThemeSwitcher.vue';

/**
 * Workspace footer: the build line, the status chips and the switchers in one quiet
 * wrapping row. Standalone it is a thin bar under the page; inside the workspace
 * shell it sits at the foot of the sidebar (`.hm-ws-sidebar__foot`) and stacks.
 * Same props and slots as the terminal footer.
 */
const props = withDefaults(
  defineProps<{
    meta?: AppMeta;
    onlineLabel?: string;
    offlineLabel?: string;
    themeSwitcher?: boolean;
    themeLabel?: string;
    designSwitcher?: boolean;
    designLabel?: string;
  }>(),
  {
    themeSwitcher: true,
    themeLabel: 'theme',
    designSwitcher: true,
    designLabel: 'design',
    meta: () => ({}),
    onlineLabel: 'online',
    offlineLabel: 'offline',
  },
);

const shortSha = computed(() => props.meta.buildSha?.slice(0, 7) ?? '');
</script>

<template>
  <footer class="hm-ws-footer">
    <div class="hm-ws-footer__status">
      <span
        v-if="meta.online !== undefined"
        class="hm-ws-footer__online"
      >
        <span
          class="hm-dot"
          :class="meta.online ? 'hm-dot--ok' : 'hm-dot--error'"
        />
        {{ meta.online ? onlineLabel : offlineLabel }}
      </span>
      <span
        v-if="meta.env"
        class="hm-pill hm-pill--accent"
      >
        {{ meta.env }}
      </span>
      <slot name="center" />
    </div>

    <div class="hm-ws-footer__switchers">
      <slot name="right" />
      <DesignSwitcher
        v-if="designSwitcher"
        :label="designLabel"
      />
      <ThemeSwitcher
        v-if="themeSwitcher"
        :label="themeLabel"
      />
    </div>

    <div class="hm-ws-footer__build">
      <span v-if="meta.version">v{{ meta.version }}</span>
      <span v-if="shortSha">· {{ shortSha }}</span>
      <slot name="left" />
    </div>
  </footer>
</template>
