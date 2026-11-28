import './assets/main.css'
import './assets/project-palettes.css'
import { createApp } from 'vue'
import App from './App.vue'
import { legacySection } from './lib/legacy'

const base = import.meta.env.BASE_URL
const section = legacySection(window.location.pathname.slice(base.length), window.location.hash)
if (section) history.replaceState(history.state, '', base + location.search + '#' + section)

createApp(App).mount('#app')
