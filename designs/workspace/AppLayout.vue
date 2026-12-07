<script setup lang="ts">
import { computed, ref } from 'vue';

import AppBody from '../../components/ui/AppBody/AppBody.vue';
import AppFooter from '../../components/ui/AppFooter/AppFooter.vue';
import AppHeader from '../../components/ui/AppHeader/AppHeader.vue';
import { isAppNavGroup } from '../../components/ui/AppHeader/types';
import type {
  AppMeta,
  AppNavActiveMatcher,
  AppNavEntry,
  AppNavGroup,
} from '../../components/ui/AppHeader/types';
import MobileNav from '../../components/ui/MobileNav/MobileNav.vue';

/**
 * Workspace shell: a left sidebar (brand, `header-left`, navigation, and — at its
 * foot — the footer's status and switchers) beside a slim top bar and the canvas.
 * Same props, events and slots as the terminal `<UiAppLayout>`; only the places the
 * slots land differ:
 *
 *   logo, header-left       sidebar head
 *   header-nav              sidebar, after the entries
 *   header-center, header-account, header-end, #header-actions   top bar
 *   footer-*                sidebar foot
 *
 * The sidebar collapses to icons-free initials on a narrow desktop by the user's
 * toggle; below 768px it disappears and <UiMobileNav> takes over, as in terminal.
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
    meta?: AppMeta;
    onlineLabel?: string;
    offlineLabel?: string;
    themeSwitcher?: boolean;
    themeLabel?: string;
    designSwitcher?: boolean;
    designLabel?: string;
    maxTabs?: number;
    moreLabel?: string;
    menuLabel?: string;
    mobileNavLabel?: string;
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
    meta: () => ({}),
    onlineLabel: 'online',
    offlineLabel: 'offline',
    themeSwitcher: true,
    themeLabel: 'theme',
    designSwitcher: true,
    designLabel: 'design',
    maxTabs: 3,
    moreLabel: 'More',
    menuLabel: 'Menu',
    mobileNavLabel: 'Primary',
  },
);

const emit = defineEmits<{ (e: 'sign-out'): void }>();

const route = useRoute();

const isActiveRoute = (to: string) =>
  props.isActive ? props.isActive(to) : route.path === to || route.path.startsWith(`${to}/`);

const isGroupActive = (group: AppNavGroup) => group.items.some((item) => isActiveRoute(item.to));

const entryKey = (entry: AppNavEntry) =>
  isAppNavGroup(entry) ? `group-${entry.label}` : `link-${entry.to}`;

/** Groups start open when they hold the current page; the user's toggles win after. */
const toggled = ref<Record<string, boolean>>({});
const isGroupOpen = (group: AppNavGroup) =>
  toggled.value[group.label] ?? isGroupActive(group);
const toggleGroup = (group: AppNavGroup) => {
  toggled.value = { ...toggled.value, [group.label]: !isGroupOpen(group) };
};

const collapsed = ref(false);

const mobileMeta = computed<AppMeta>(() => ({
  ...props.meta,
  buildSha: props.meta.buildSha?.slice(0, 7),
}));
</script>

<template>
  <div
    class="hm-page hm-ws-shell"
    :class="{ 'hm-ws-shell--collapsed': collapsed }"
  >
    <aside class="hm-ws-sidebar">
      <div class="hm-ws-sidebar__head">
        <slot name="logo">
          <NuxtLink
            :to="homeTo"
            class="hm-ws-sidebar__brand"
            :title="title"
          >
            <span class="hm-ws-sidebar__mark">{{ title.charAt(0) }}</span>
            <span class="hm-ws-sidebar__title">{{ title }}</span>
          </NuxtLink>
        </slot>
        <div
          v-if="$slots['header-left']"
          class="hm-ws-sidebar__left"
        >
          <slot name="header-left" />
        </div>
      </div>

      <nav class="hm-ws-sidebar__nav">
        <template
          v-for="entry in entries"
          :key="entryKey(entry)"
        >
          <span
            v-if="entry.dividerBefore"
            class="hm-ws-sidebar__divider"
          />
          <div
            v-if="isAppNavGroup(entry)"
            class="hm-ws-navgroup"
          >
            <button
              type="button"
              class="hm-ws-navlink hm-ws-navgroup__toggle"
              :class="{ 'hm-ws-navlink--within': isGroupActive(entry) }"
              :aria-expanded="isGroupOpen(entry)"
              @click="toggleGroup(entry)"
            >
              <span class="hm-ws-navlink__label">{{ entry.label }}</span>
              <svg
                class="hm-ws-navgroup__chevron"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
            <div
              v-show="isGroupOpen(entry)"
              class="hm-ws-navgroup__items"
            >
              <NuxtLink
                v-for="item in entry.items"
                :key="item.to"
                :to="item.to"
                class="hm-ws-navlink hm-ws-navlink--nested"
                :class="{ 'hm-ws-navlink--active': isActiveRoute(item.to) }"
              >
                <span class="hm-ws-navlink__label">{{ item.label }}</span>
              </NuxtLink>
            </div>
          </div>
          <NuxtLink
            v-else
            :to="entry.to"
            class="hm-ws-navlink"
            :class="{ 'hm-ws-navlink--active': isActiveRoute(entry.to) }"
            :title="entry.label"
          >
            <span class="hm-ws-navlink__initial">{{ entry.label.charAt(0) }}</span>
            <span class="hm-ws-navlink__label">{{ entry.label }}</span>
          </NuxtLink>
        </template>
        <slot name="header-nav" />
      </nav>

      <AppFooter
        class="hm-ws-sidebar__foot"
        :meta="meta"
        :online-label="onlineLabel"
        :offline-label="offlineLabel"
        :theme-switcher="themeSwitcher"
        :theme-label="themeLabel"
        :design-switcher="designSwitcher"
        :design-label="designLabel"
      >
        <template #left>
          <slot name="footer-left" />
        </template>
        <template #center>
          <slot name="footer-center" />
        </template>
        <template #right>
          <slot name="footer-right" />
        </template>
      </AppFooter>

      <button
        type="button"
        class="hm-ws-sidebar__collapse"
        :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        :aria-pressed="collapsed"
        @click="collapsed = !collapsed"
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path :d="collapsed ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6'" />
        </svg>
      </button>
    </aside>

    <div class="hm-ws-main">
      <!-- Navigation lives in the sidebar, so the top bar gets no entries; its own
           brand shows only on a phone, where the sidebar is gone. -->
      <AppHeader
        :title="title"
        :home-to="homeTo"
        :profile-url="profileUrl"
        :profile-to="profileTo"
        :profile-label="profileLabel"
        :sign-out-label="signOutLabel"
        :show-sign-out="showSignOut"
        :is-active="isActive"
        @sign-out="emit('sign-out')"
      >
        <template #center>
          <slot name="header-center" />
        </template>
        <template
          v-if="$slots['header-account']"
          #account
        >
          <slot name="header-account" />
        </template>
        <template #end>
          <slot name="header-end" />
        </template>
      </AppHeader>

      <AppBody>
        <slot />
      </AppBody>
    </div>

    <MobileNav
      :entries="entries"
      :max-tabs="maxTabs"
      :profile-url="profileUrl"
      :profile-to="profileTo"
      :profile-label="profileLabel"
      :sign-out-label="signOutLabel"
      :show-sign-out="showSignOut"
      :is-active="isActive"
      :meta="mobileMeta"
      :online-label="onlineLabel"
      :offline-label="offlineLabel"
      :theme-switcher="themeSwitcher"
      :theme-label="themeLabel"
      :design-switcher="designSwitcher"
      :design-label="designLabel"
      :more-label="moreLabel"
      :menu-label="menuLabel"
      :nav-label="mobileNavLabel"
      @sign-out="emit('sign-out')"
    >
      <template
        v-if="$slots['mobile-identity']"
        #identity
      >
        <slot name="mobile-identity" />
      </template>
    </MobileNav>
  </div>
</template>
