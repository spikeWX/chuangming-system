import { API_BASE } from '../config'
import type { Application, ServerMeta, SessionUser } from '../types'
import { clearSession, getToken } from './session'

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH'
  data?: Record<string, unknown>
  auth?: boolean
}

export class ApiError extends Error {
  status: number
  code?: string
  payload: Record<string, unknown>

  constructor(message: string, status: number, payload: Record<string, unknown> = {}) {
    super(message)
    this.status = status
    this.code = typeof payload.code === 'string' ? payload.code : undefined
    this.payload = payload
  }
}

export function request<T>(path: string, options: RequestOptions = {}) {
  const header: Record<string, string> = { 'Content-Type': 'application/json' }
  if (options.auth) {
    const token = getToken()
    if (token) header.Authorization = `Bearer ${token}`
  }

  return new Promise<T>((resolve, reject) => {
    uni.request({
      url: `${API_BASE}${path}`,
      method: (options.method || 'GET') as UniApp.RequestOptions['method'],
      data: options.data,
      header,
      success: (response) => {
        const payload = (response.data || {}) as Record<string, unknown>
        if (response.statusCode >= 200 && response.statusCode < 300) {
          resolve(payload as T)
          return
        }
        if (response.statusCode === 401) clearSession()
        reject(new ApiError(String(payload.error || '请求失败'), response.statusCode, payload))
      },
      fail: () => {
        reject(new ApiError('无法连接本地服务，请先启动 server 后再试', 0))
      },
    })
  })
}

export function fetchMeta() {
  return request<ServerMeta>('/api/meta')
}

export function loginWithWeChat(code: string) {
  return request<{ token: string; user: SessionUser }>('/api/auth/wechat', {
    method: 'POST',
    data: { code, agreed: true },
  })
}

export function loginWithTestRole(role: 'member' | 'owner') {
  return request<{ token: string; user: SessionUser }>('/api/auth/test', {
    method: 'POST',
    data: { role, agreed: true },
  })
}

export function submitApplication(projectId: string, data: { displayName: string; direction: string; statement: string }) {
  return request<{ application: Application }>(`/api/projects/${projectId}/applications`, {
    method: 'POST',
    data,
    auth: true,
  })
}

export function fetchMyApplications() {
  return request<{ applications: Application[] }>('/api/me/applications', { auth: true })
}

export function fetchOwnerApplications(projectId?: string) {
  const query = projectId ? `?projectId=${encodeURIComponent(projectId)}` : ''
  return request<{ applications: Application[] }>(`/api/owner/applications${query}`, { auth: true })
}

export function reviewApplication(id: string, decision: 'accepted' | 'rejected', reviewNote: string) {
  return request<{ application: Application }>(`/api/applications/${id}`, {
    method: 'PATCH',
    data: { decision, reviewNote },
    auth: true,
  })
}

export function fetchLegal(kind: 'terms' | 'privacy') {
  return request<{ title: string; notice: string; body: string[] }>(`/api/legal/${kind}`)
}
