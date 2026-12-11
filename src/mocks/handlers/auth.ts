import type { LoginParams } from '@/types/api'
import { http, HttpResponse } from 'msw'

const users = [
  {
    id: 1,
    username: 'admin',
    password: 'ad123',
    nickname: '系統管理員',
    role: 'admin',
    permission: ['*'],
  },
  {
    id: 2,
    username: 'operator',
    password: 'op123',
    nickname: '營運人員',
    role: 'operator',
    permission: [
      'dashboard:view',
      'product:view',
      'product:create',
      'product:update',
      'product:delete',
      'order:view',
      'order:create',
      'order:update',
      'order:delete',
    ],
  },
  {
    id: 3,
    username: 'service',
    password: 'ser123',
    nickname: '客服人員',
    role: 'service',
    permission: ['order:view', 'member:view'],
  },
]

export const authHandlers = [
  // 登入：比對帳號密碼，成功就回傳 token
  http.post('/api/auth/login', async ({ request }) => {
    const { username, password } = (await request.json()) as LoginParams

    const user = users.find((u) => u.username === username && u.password === password)
    // 登入請求的回應
    if (!user) {
      return HttpResponse.json({
        code: 1,
        message: '帳號或密碼錯誤',
        data: null,
      })
    }

    return HttpResponse.json({
      code: 0,
      message: '登入成功',
      data: { token: `mock-token-${user.username}` },
    })
  }),

  // 取得使用者資訊：從 Header 讀 token，找出是哪個使用者
  http.get('/api/auth/userinfo', ({ request }) => {
    const token = request.headers.get('Authorization')?.replace('Bearer ', '')
    const user = users.find((u) => `mock-token-${u.username}` === token)

    if (!user) {
      return HttpResponse.json(
        { code: 401, message: '未登入或 Token 已失效', data: null },
        { status: 401 },
      )
    }

    return HttpResponse.json({
      code: 0,
      message: '取得使用者資訊成功',
      data: {
        id: user.id,
        username: user.username,
        nickname: user.nickname,
        role: user.role,
        permission: user.permission,
      },
    })
  }),
]
