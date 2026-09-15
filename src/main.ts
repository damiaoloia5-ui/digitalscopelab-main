import { ViteSSG } from 'vite-ssg'

import App from './App.vue'
import { routes } from './router'

// Phase 6.2.3：latin-only 字体层（替代全子集包入口，见 fonts.css 头注）
import './styles/fonts.css'
import './styles/main.css'

// Document head is managed by vite-ssg's built-in @unhead/vue v2 integration —
// useHead() is available directly in components without manual wiring.
export const createApp = ViteSSG(App, { routes })
