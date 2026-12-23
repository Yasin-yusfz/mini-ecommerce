import { createRouter, createWebHistory } from 'vue-router'
import Mainlayout from '@/layouts/MainLayout.vue'
import HomePage from '@/pages/HomePage.vue'
import ProductsPage from '@/pages/ProductsPage.vue'
import ProductPage from '@/pages/ProductPage.vue'
import CartPage from '@/pages/CartPage.vue'
import CheckoutPage from '@/pages/CheckoutPage.vue'




const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Mainlayout,
      children: [
        {
          path: '',
          name: 'home',
          component: HomePage
        },
        {
          path: 'products',
          name: 'products',
          component: ProductsPage
        },
        {
          path: 'products/:id',
          name: 'product',
          component: ProductPage
        },
        {
          path: 'cart',
          name: 'cart',
          component: CartPage
        },
        {
          path: 'checkout',
          name: 'checkout',
          component: CheckoutPage
        }
      ]
    }
  ],
})

export default router
