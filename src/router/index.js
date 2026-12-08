import { createRouter, createWebHashHistory } from 'vue-router'
import { currentUser } from '../assets/auth'

const routes = [
  { path: '/', name: 'home', component: () => import('../pages/HomePage.vue') },
  { path: '/tentang', name: 'about', component: () => import('../pages/AboutPage.vue') },
  {
    path: '/analisis',
    name: 'analyze',
    component: () => import('../pages/AnalyzePage.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/riwayat',
    name: 'history',
    component: () => import('../pages/HistoryPage.vue'),
    meta: { requiresAuth: true },
  },
  { path: '/masuk', name: 'auth', component: () => import('../pages/AuthPage.vue') },
  { path: '/daftar', redirect: { path: '/masuk', query: { mode: 'daftar' } } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !currentUser.value) {
    return { path: '/masuk', query: { mode: 'masuk', redirect: to.fullPath } }
  }
})

export default router
