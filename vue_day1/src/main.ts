import { createApp } from 'vue'
import App from './App.vue'
import {createRouter} from 'vue-router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

const app=createApp(App)

app.use(ElementPlus)

import router from './router'
import './styles/main.css'

app.mount('#app')