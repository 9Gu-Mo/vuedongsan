import { createApp } from 'vue'
import App from './App.vue'
import make from './router.js'

createApp(App).use(make).mount('#app')
