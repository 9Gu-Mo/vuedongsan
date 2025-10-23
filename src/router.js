import { createWebHistory, createRouter } from "vue-router";
import Goods from './Goods.vue';

const routes = [
  {
    path: "/Goods",
    component: Goods,
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router; 