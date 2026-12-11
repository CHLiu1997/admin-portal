// 規則清單：遇到哪個網址、哪種方法，就回傳什麼資料。
import type { RequestHandler } from 'msw'
import { authHandlers } from './auth'

export const handlers: RequestHandler[] = [...authHandlers]
