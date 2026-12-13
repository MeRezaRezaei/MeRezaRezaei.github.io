import { createApp } from 'vue'
import App from './App.vue'
import { vReveal, vSpotlight, vTilt } from './directives/effects'
import './assets/main.css'

const app = createApp(App)
app.directive('reveal', vReveal)
app.directive('tilt', vTilt)
app.directive('spotlight', vSpotlight)
app.mount('#app')
