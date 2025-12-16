import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomePage.vue')
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/ProfilePage.vue')
  },
  {
    path: '/search',
    name: 'Search',
    component: () => import('../views/SearchPage.vue')
  },
  {
    path: '/item/:id',
    name: 'Detail',
    component: () => import('../views/DetailPage.vue')
  },
  {
    path: '/add',
    name: 'Add',
    component: () => import('../views/EditPage.vue')
  },
  {
    path: '/edit/:id',
    name: 'Edit',
    component: () => import('../views/EditPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
