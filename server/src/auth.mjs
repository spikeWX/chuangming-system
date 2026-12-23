import { config, wechatConfigured } from './config.mjs'
import { createSession, getSessionUser, upsertUser } from './store.mjs'

const TEST_USERS = {
  member: {
    id: 'test-member',
    displayName: '测试成员',
    role: 'member',
    source: 'test',
  },
  owner: {
    id: 'test-owner',
    displayName: '测试负责人',
    role: 'owner',
    source: 'test',
  },
}

export function publicUser(user) {
  if (!user) return null
  return {
    id: user.id,
    displayName: user.displayName,
    role: user.role,
    source: user.source,
  }
}

export function readBearer(header) {
  if (!header) return ''
  const [scheme, token] = header.split(' ')
  return scheme === 'Bearer' && token ? token : ''
}

export function requireUser(header) {
  return getSessionUser(readBearer(header))
}

export function loginTestUser(role) {
  const user = TEST_USERS[role]
  if (!user) return null
  upsertUser(user)
  return { token: createSession(user.id), user: publicUser(user) }
}

export async function loginWithWeChat(code) {
  if (!wechatConfigured()) {
    const error = new Error('尚未配置正式微信登录凭据')
    error.status = 503
    error.code = 'WECHAT_NOT_CONFIGURED'
    throw error
  }

  const url = new URL('https://api.weixin.qq.com/sns/jscode2session')
  url.searchParams.set('appid', config.wechatAppId)
  url.searchParams.set('secret', config.wechatAppSecret)
  url.searchParams.set('js_code', code)
  url.searchParams.set('grant_type', 'authorization_code')

  const response = await fetch(url)
  const payload = await response.json()
  if (!payload.openid) {
    const error = new Error(payload.errmsg || '微信登录失败')
    error.status = 401
    error.code = 'WECHAT_LOGIN_FAILED'
    throw error
  }

  const isOwner = config.ownerOpenIds.includes(payload.openid)
  const user = upsertUser({
    id: `wx-${payload.openid}`,
    openid: payload.openid,
    displayName: isOwner ? '项目负责人' : '微信成员',
    role: isOwner ? 'owner' : 'member',
    source: 'wechat',
  })

  return { token: createSession(user.id), user: publicUser(user) }
}
