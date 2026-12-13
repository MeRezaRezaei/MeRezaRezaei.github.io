import { createApp } from 'vue'
import App from './App.vue'
import { vReveal, vTilt } from './directives/effects'
import './assets/main.css'

const app = createApp(App)
app.directive('reveal', vReveal)
app.directive('tilt', vTilt)
app.mount('#app')
