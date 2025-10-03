import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import WorkPage from '@/views/WorkPage.vue'
import CategoryPage from '@/views/CategoryPage.vue'
import SingleProject from '@/views/SingleProject.vue'
import AboutPage from '@/views/AboutPage.vue'

const routes = [
  { path: '/', name: 'HomePage', component: HomePage },
  { path: '/work', name: 'WorkPage', component: WorkPage },
  { path: '/category/:id', name: 'CategoryPage', component: CategoryPage, props: true },
  { path: '/:category/:id', name: 'SingleProject', component: SingleProject, props: true },
  { path: '/about', name: 'AboutPage', component: AboutPage },
  // 404 na home
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
