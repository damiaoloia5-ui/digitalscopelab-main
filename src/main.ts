import { ViteSSG } from 'vite-ssg'

import App from './App.vue'
import { routes } from './router'

import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './styles/main.css'

// Document head is managed by vite-ssg's built-in @unhead/vue v2 integration —
// useHead() is available directly in components without manual wiring.
export const createApp = ViteSSG(App, { routes })
