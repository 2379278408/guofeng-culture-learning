<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { getSession, logoutUser } from '../utils/auth';

const route = useRoute();
const router = useRouter();

const session = computed(() => getSession());

const navItems = [
  { name: 'home', label: '首页' },
  { name: 'poetry', label: '诗词学习' },
  { name: 'culture', label: '节日历史' }
];

function handleLogout() {
  logoutUser();
  router.push({ name: 'login' });
}
</script>

<template>
  <div class="shell">
    <header class="shell-header">
      <div>
        <p class="eyebrow">Guofeng Learning</p>
        <h1>国风文化学习站</h1>
      </div>
      <div class="header-actions">
        <div class="session-card">
          <span class="session-label">当前用户</span>
          <strong>{{ session?.nickname || session?.username }}</strong>
        </div>
        <button class="ghost-button" type="button" @click="handleLogout">退出登录</button>
      </div>
    </header>

    <nav class="nav-tabs">
      <button
        v-for="item in navItems"
        :key="item.name"
        type="button"
        :class="['nav-tab', { active: route.name === item.name }]"
        @click="router.push({ name: item.name })"
      >
        {{ item.label }}
      </button>
    </nav>

    <main class="page-body">
      <slot />
    </main>
  </div>
</template>
