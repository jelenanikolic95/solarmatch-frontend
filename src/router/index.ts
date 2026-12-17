import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { useAuthStore } from '@/stores/auth'
import type { UserRole } from '@/types/api'

declare module 'vue-router' {
  interface RouteMeta {
    role?: UserRole
    /** Only for logged-out visitors (login, sign-up). */
    guest?: boolean
    title?: string
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { guest: true, title: 'Log in' },
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue'),
      meta: { guest: true, title: 'Sign up' },
    },

    // Homeowner
    {
      path: '/homes',
      name: 'my-houses',
      component: () => import('@/views/MyHousesView.vue'),
      meta: { role: 'homeowner', title: 'My homes' },
    },
    {
      path: '/homes/new',
      name: 'new-house',
      component: () => import('@/views/NewHouseView.vue'),
      meta: { role: 'homeowner', title: 'Add a home' },
    },
    {
      path: '/homes/:id',
      name: 'house',
      component: () => import('@/views/CompareQuotesView.vue'),
      props: (route) => ({ id: Number(route.params.id) }),
      meta: { role: 'homeowner', title: 'Compare quotes' },
    },

    // Installer
    {
      path: '/projects',
      name: 'browse',
      component: () => import('@/views/BrowseView.vue'),
      meta: { role: 'installer', title: 'Open projects' },
    },
    {
      path: '/projects/:id',
      name: 'project',
      component: () => import('@/views/ProjectQuoteView.vue'),
      props: (route) => ({ id: Number(route.params.id) }),
      meta: { role: 'installer', title: 'Submit a quote' },
    },
    {
      path: '/quotes',
      name: 'my-quotes',
      component: () => import('@/views/MyQuotesView.vue'),
      meta: { role: 'installer', title: 'My quotes' },
    },

    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

/** Where to go after logging in: the page they wanted, or their role's main page. */
export function landingFor(role: UserRole, redirect?: unknown) {
  // Only paths inside the app: "//evil.com" would leave the site.
  if (typeof redirect === 'string' && redirect.startsWith('/') && !redirect.startsWith('//')) {
    return redirect
  }
  return role === 'homeowner' ? { name: 'my-houses' } : { name: 'browse' }
}

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  await auth.init()
  if (to.meta.role) {
    if (!auth.user) return { name: 'login', query: { redirect: to.fullPath } }
    // Logged in with the other role: back to the home page.
    if (auth.user.role !== to.meta.role) return { name: 'home' }
  }
  if (to.meta.guest && auth.user) return landingFor(auth.user.role)
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · SolarMatch` : 'SolarMatch'
})

export default router
