import type { SessionUser } from '../types'

const TOKEN_KEY = 'cm.session.token'
const USER_KEY = 'cm.session.user'

export function getToken() {
  return String(uni.getStorageSync(TOKEN_KEY) || '')
}

export function getUser(): SessionUser | null {
  const value = uni.getStorageSync(USER_KEY)
  if (!value || typeof value !== 'object') return null
  return value as SessionUser
}

export function setSession(token: string, user: SessionUser) {
  uni.setStorageSync(TOKEN_KEY, token)
  uni.setStorageSync(USER_KEY, user)
}

export function clearSession() {
  uni.removeStorageSync(TOKEN_KEY)
  uni.removeStorageSync(USER_KEY)
}
