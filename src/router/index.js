import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/Pages/HomePage.vue'
import CartPage from '@/Pages/CartPage.vue'
import LayoutPage from '@/Pages/LayoutPage/LayoutPage.vue'
import CategoryChildPage from '@/Pages/CategoryChildPage.vue'
import AppLogin from '@/components/AppLogin.vue'
import UserPage from '@/Pages/UserPage.vue'

const routes = [
  { path: '/login', component: AppLogin },
  {
    path: '/',
    component: LayoutPage,
    children: [
      {
        path: '/',
        name: 'home',
        component: HomePage,
      },
      {
        path: 'category/:id',
        name: 'category',
        component: CategoryChildPage,
      },
    ],
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartPage,
  },
  {
    path: '/user',
    name: 'user',
    component: UserPage,
  },
  {
    path: '/user/registration',
    name: 'user-registration',
    component: () => import('@/Pages/UserRegistrationPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router
