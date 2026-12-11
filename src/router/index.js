import { createRouter, createWebHashHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import CompaniesView from '../views/CompaniesView.vue'
import CompanyDetailView from '../views/CompanyDetailView.vue'
import TemplatesView from '../views/TemplatesView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/companies', name: 'companies', component: CompaniesView },
    { path: '/companies/:id', name: 'company-detail', component: CompanyDetailView, props: true },
    { path: '/templates', name: 'templates', component: TemplatesView },
  ],
})

export default router
