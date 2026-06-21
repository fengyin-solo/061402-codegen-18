import { createRouter, createWebHistory } from 'vue-router';

const Index = () => import('../views/Index.vue');
const Archive = () => import('../views/Archive/index.vue');

const routes = [
  {
    path: '/',
    name: 'Index',
    component: Index,
    meta: {
      title: '海岛生存'
    }
  },
  {
    path: '/archive',
    name: 'Archive',
    component: Archive,
    meta: {
      title: '海岛档案馆'
    }
  }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
});

export default router;