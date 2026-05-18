import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ProjectView from '@/views/ProjectView.vue'
import ActivitiesView from '@/views/ActivitiesView.vue'
import ContactView from '@/views/ContactView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: AboutView
  }
  ,
  {
    path: '/projects',
    name: 'projects',
    component: ProjectView
  }
  ,
  {
    path: '/activities',
    name: 'activities',
    component: ActivitiesView
  }
  ,
  {
    path: '/Contact',
    name: 'contact',
    component: ContactView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router