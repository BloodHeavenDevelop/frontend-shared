<script setup lang="ts">
import { isAppNavGroup } from '../../components/ui/AppHeader/types';
import type {
  AppNavActiveMatcher,
  AppNavEntry,
  AppNavGroup,
} from '../../components/ui/AppHeader/types';
import NavDropdown from '../../components/ui/NavDropdown/NavDropdown.vue';

/**
 * Workspace top bar: a slim sticky row on the surface colour — brand and `left` on
 * the left, `center` in the middle, then the nav entries (when it is used without
 * the workspace sidebar, e.g. on a public page), the `#header-actions` teleport
 * target and the account anchors on the right. Same props, events and slots as the
 * terminal header; inside the workspace shell the sidebar carries brand and nav, so
 * the shell passes no entries and the brand shows only below 768px.
 */
const props = withDefaults(
  defineProps<{
    title: string;
    homeTo?: string;
    entries?: AppNavEntry[];
    profileUrl?: string;
    profileTo?: string;
    profileLabel?: string;
    signOutLabel?: string;
    showSignOut?: boolean;
    isActive?: AppNavActiveMatcher;
  }>(),
  {
    homeTo: '/',
    entries: () => [],
    profileUrl: '',
    profileTo: '',
    profileLabel: 'My Profile',
    signOutLabel: 'Sign Out',
    showSignOut: false,
    isActive: undefined,
  },
);

const emit = defineEmits<{ (e: 'sign-out'): void }>();

const route = useRoute();

const isActiveRoute = (to: string) =>
  props.isActive ? props.isActive(to) : route.path === to || route.path.startsWith(`${to}/`);

const isGroupActive = (group: AppNavGroup) => group.items.some((item) => isActiveRoute(item.to));

const entryKey = (entry: AppNavEntry) =>
  isAppNavGroup(entry) ? `group-${entry.label}` : `link-${entry.to}`;
</script>

<template>
  <header class="hm-ws-topbar">
    <div class="hm-ws-topbar__left">
      <slot name="logo">
        <NuxtLink
          :to="homeTo"
          class="hm-ws-topbar__brand"
        >
          <span class="hm-ws-sidebar__mark">{{ title.charAt(0) }}</span>
          {{ title }}
        </NuxtLink>
      </slot>
      <slot name="left" />
    </div>

    <div class="hm-ws-topbar__center">
      <slot name="center" />
    </div>

    <nav class="hm-ws-topbar__nav">
      <template
        v-for="entry in entries"
        :key="entryKey(entry)"
      >
        <NavDropdown
          v-if="isAppNavGroup(entry)"
          :label="entry.label"
          :items="entry.items"
          :active="isGroupActive(entry)"
        />
        <NuxtLink
          v-else
          :to="entry.to"
          class="hm-ws-tab"
          :class="{ 'hm-ws-tab--active': isActiveRoute(entry.to) }"
        >
          {{ entry.label }}
        </NuxtLink>
      </template>

      <slot name="nav" />

      <!-- Page-specific actions teleport target. It must stay in the DOM even when
           empty, or a page teleporting into it throws. -->
      <div
        id="header-actions"
        class="hm-ws-topbar__actions"
      />

      <div class="hm-ws-topbar__account">
        <slot name="account">
          <NuxtLink
            v-if="profileTo"
            :to="profileTo"
            class="hm-ws-account"
          >
            {{ profileLabel }}
          </NuxtLink>
          <a
            v-else-if="profileUrl"
            :href="profileUrl"
            class="hm-ws-account"
          >
            {{ profileLabel }}
          </a>
          <button
            v-if="showSignOut"
            type="button"
            class="hm-ws-account hm-ws-account--signout"
            @click="emit('sign-out')"
          >
            {{ signOutLabel }}
          </button>
        </slot>
      </div>

      <slot name="end" />
    </nav>
  </header>
</template>
