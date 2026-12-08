import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

async function enableMocking() {
  // Vite 提供的變數：跑 npm run dev 時是 true，跑 npm run build 打包正式版時是 false。
  // 不是開發模式，就不啟動 MSW
  if (!import.meta.env.DEV) return
  const { worker } = await import('./mocks/browser')
  return worker.start({
    onUnhandledFrame: 'bypass', // 沒寫 handler 的請求（例如 Vite 自己的資源）直接放行，不跳警告
  })
}

// 利用非同步的方式，避免第一批請求在攔截生效前就送出
enableMocking().then(() => {
  const app = createApp(App)
  app.use(createPinia())
  app.use(router)
  app.use(ElementPlus)
  app.mount('#app')
})
