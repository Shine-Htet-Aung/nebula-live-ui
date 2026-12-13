import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import SectionPage from '../pages/SectionPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    {
      path: '/matches',
      name: 'matches',
      component: SectionPage,
      meta: { title: 'Matches', description: 'Follow live, upcoming and completed football matches.' },
    },
    {
      path: '/competitions',
      name: 'competitions',
      component: SectionPage,
      meta: { title: 'Competitions', description: 'Explore football leagues and tournaments around the world.' },
    },
    {
      path: '/clubs',
      name: 'clubs',
      component: SectionPage,
      meta: { title: 'Clubs', description: 'Discover football clubs and their latest results.' },
    },
    {
      path: '/standings',
      name: 'standings',
      component: SectionPage,
      meta: { title: 'Standings', description: 'Check league tables and team positions.' },
    },
    {
      path: '/favorites',
      name: 'favorites',
      component: SectionPage,
      meta: { title: 'Favorites', description: 'Keep track of your favorite clubs and competitions.' },
    },
    {
      path: '/settings',
      name: 'settings',
      component: SectionPage,
      meta: { title: 'Settings', description: 'Manage your Nebula Live preferences.' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
