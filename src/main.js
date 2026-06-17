import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import api from './api'
import util from './common/util.js'

export function createApp() {
  const app = createSSRApp(App)
  const pinia = createPinia()

  app.use(pinia)

  app.config.globalProperties.$api = api
  app.config.globalProperties.$util = util

  return { app, pinia }
}
