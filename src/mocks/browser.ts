import { setupWorker } from 'msw/browser' // 建立「瀏覽器版」的攔截器。(MSW 也有 Node 版 msw/node，給單元測試用，所以這裡特別指定 msw/browser。)
import { handlers } from './handlers'

export const worker = setupWorker(...handlers)
