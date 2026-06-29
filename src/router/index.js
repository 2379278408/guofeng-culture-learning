import { createRouter, createWebHistory } from 'vue-router';
import LoginView from '../views/LoginView.vue';
import RegisterView from '../views/RegisterView.vue';
import HomeView from '../views/HomeView.vue';
import PoetryView from '../views/PoetryView.vue';
import CultureView from '../views/CultureView.vue';
import { getSession } from '../utils/auth';

const routes = [
  { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
  { path: '/register', name: 'register', component: RegisterView, meta: { guestOnly: true } },
  { path: '/', name: 'home', component: HomeView, meta: { requiresAuth: true } },
  { path: '/poetry', name: 'poetry', component: PoetryView, meta: { requiresAuth: true } },
  { path: '/culture', name: 'culture', component: CultureView, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to) => {
  const session = getSession();

  if (to.meta.requiresAuth && !session) {
    return { name: 'login' };
  }

  if (to.meta.guestOnly && session) {
    return { name: 'home' };
  }

  return true;
});

export default router;
