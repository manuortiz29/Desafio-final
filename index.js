import { createRouter, createWebHistory } from 'vue-router'
import MapView from '../views/MapView.vue'
import LobbyView from '../views/LobbyView.vue'
import ZoneView from '../views/ZoneView.vue'

const routes = [
  { path: '/', component: MapView },
  { path: '/lobby', component: LobbyView },
  { path: '/zone/:id', component: ZoneView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
