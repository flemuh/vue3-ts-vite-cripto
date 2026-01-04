import { createRouter, createWebHistory } from 'vue-router';
// A view 'HomeView' será sua página principal, que carrega a PresaleLaunchPage
import IndexView from '@/views/IndexView.vue';   // Sua página de contagem regressiva
import HomeView from '@/views/HomeView.vue';
import BagNomicsView from '@/views/BagNomicsView.vue';
import RoadmapView from '@/views/RoadmapView.vue';
import WhitepaperView from '@/views/WhitepaperView.vue';
import HowToBuyView from '@/views/HowToBuyView.vue';

const routes = [
  // A rota de contagem regressiva, acessível apenas se a data não passou
  // (O componente já tem a lógica de redirecionamento, então está ok)
  {
    path: '/',
    name: 'Index',
    component: IndexView,
  },
  {
    path: '/launch',
    name: 'Home',
    component: HomeView,
    meta: {
      layout: 'DefaultLayout',
    },
    // CORREÇÃO: 'alias' faz com que a rota '/' também renderize este componente
    // se a rota '/' do IndexView não for encontrada ou se você quiser um link direto.
    // Para simplificar, vamos manter a lógica atual de redirecionamento do IndexView.
    // O ajuste no Header já é o mais importante. O seu router está bom.
  },
  {
    path: '/bagnomics',
    name: 'BagNomics',
    component: BagNomicsView,
    meta: { layout: 'DefaultLayout' }, // Adicione o meta para ter o Header
  },
  {
    path: '/whitepaper',
    name: 'Whitepaper',
    component: WhitepaperView,
    meta: { layout: 'DefaultLayout' }, // Adicione o meta para ter o Header
  },
  {
    path: '/roadmap',
    name: 'Roadmap',
    component: RoadmapView,
    meta: { layout: 'DefaultLayout' }, // Adicione o meta para ter o Header
  },
  {
    path: '/howtobuy',
    name: 'HowToBuy',
    component: HowToBuyView,
    meta: { layout: 'DefaultLayout' }, // Adicione o meta para ter o Header
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;