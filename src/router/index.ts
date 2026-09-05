import type { RouteRecordRaw } from 'vue-router'

import HomeView from '@/views/HomeView.vue'

/**
 * Route table — Phase 1 ships only `/` (critical first-screen route, not lazy-loaded).
 * Phase 3 extends this with /products /tools /updates /about and the 404 catch-all;
 * non-first-screen views will be lazy-loaded there.
 */
export const routes: RouteRecordRaw[] = [{ path: '/', name: 'home', component: HomeView }]
