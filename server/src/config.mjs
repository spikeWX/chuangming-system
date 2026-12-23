import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

function loadEnvFile() {
  const envPath = resolve(process.cwd(), '.env')
  try {
    const text = readFileSync(envPath, 'utf8')
    for (const line of text.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('#')) continue
      const index = trimmed.indexOf('=')
      if (index < 0) continue
      const key = trimmed.slice(0, index).trim()
      const value = trimmed.slice(index + 1).trim()
      if (!(key in process.env)) process.env[key] = value
    }
  } catch {
    // Local .env is optional.
  }
}

loadEnvFile()

function readBoolean(value, fallback) {
  if (value == null || value === '') return fallback
  return ['1', 'true', 'yes', 'on'].includes(String(value).toLowerCase())
}

export const config = {
  port: Number(process.env.PORT || 8787),
  host: process.env.HOST || '127.0.0.1',
  wechatAppId: process.env.WECHAT_APPID || '',
  wechatAppSecret: process.env.WECHAT_APPSECRET || '',
  ownerOpenIds: (process.env.OWNER_OPENIDS || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean),
  allowTestLogin: readBoolean(process.env.ALLOW_TEST_LOGIN, true),
  sessionSecret: process.env.SESSION_SECRET || 'chuangming-local-dev-only',
}

export function wechatConfigured() {
  return Boolean(config.wechatAppId && config.wechatAppSecret)
}
