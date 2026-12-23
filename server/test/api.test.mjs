import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

process.env.ALLOW_TEST_LOGIN = 'true'
process.env.WECHAT_APPID = ''
process.env.WECHAT_APPSECRET = ''
process.chdir(mkdtempSync(join(tmpdir(), 'chuangming-server-')))

const { server } = await import('../src/index.mjs')
const { resetStore } = await import('../src/store.mjs')

let baseUrl = ''

before(async () => {
  resetStore()
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  baseUrl = `http://127.0.0.1:${address.port}`
})

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())))
})

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })
  const body = await response.json()
  return { status: response.status, body }
}

test('guest can browse sample and test projects', async () => {
  const { status, body } = await request('/api/projects')
  assert.equal(status, 200)
  assert.equal(body.projects.length, 3)
  assert.equal(body.projects[0].label, '示例项目')
  assert.equal(body.projects[2].label, '测试项目')
  assert.equal(body.projects[2].acceptsApplications, true)
})

test('invalid project returns a clear error', async () => {
  const { status, body } = await request('/api/projects/unknown-project')
  assert.equal(status, 404)
  assert.equal(body.error, '项目不存在')
})

test('login requires agreement and supports labeled test identities', async () => {
  const denied = await request('/api/auth/test', {
    method: 'POST',
    body: JSON.stringify({ role: 'member', agreed: false }),
  })
  assert.equal(denied.status, 400)

  const member = await request('/api/auth/test', {
    method: 'POST',
    body: JSON.stringify({ role: 'member', agreed: true }),
  })
  assert.equal(member.status, 200)
  assert.equal(member.body.user.displayName, '测试成员')
  assert.equal(member.body.user.source, 'test')
})

test('member can apply once, owner can review, member can see the result', async () => {
  const member = await request('/api/auth/test', {
    method: 'POST',
    body: JSON.stringify({ role: 'member', agreed: true }),
  })
  const owner = await request('/api/auth/test', {
    method: 'POST',
    body: JSON.stringify({ role: 'owner', agreed: true }),
  })

  const created = await request('/api/projects/test-iot-lab-onboarding/applications', {
    method: 'POST',
    headers: { Authorization: `Bearer ${member.body.token}` },
    body: JSON.stringify({
      displayName: '测试同学甲',
      direction: '数据整理',
      statement: '希望协助整理一组测试读数。',
    }),
  })
  assert.equal(created.status, 201)
  assert.equal(created.body.application.status, 'pending')

  const duplicate = await request('/api/projects/test-iot-lab-onboarding/applications', {
    method: 'POST',
    headers: { Authorization: `Bearer ${member.body.token}` },
    body: JSON.stringify({
      displayName: '测试同学甲',
      direction: '数据整理',
      statement: '再次提交。',
    }),
  })
  assert.equal(duplicate.status, 409)
  assert.equal(duplicate.body.error, '你已申请过该项目')

  const queue = await request('/api/owner/applications?projectId=test-iot-lab-onboarding', {
    headers: { Authorization: `Bearer ${owner.body.token}` },
  })
  assert.equal(queue.status, 200)
  assert.equal(queue.body.applications.length, 1)

  const reviewed = await request(`/api/applications/${created.body.application.id}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${owner.body.token}` },
    body: JSON.stringify({ decision: 'accepted', reviewNote: '测试通过，可按数据整理方向参与。' }),
  })
  assert.equal(reviewed.status, 200)
  assert.equal(reviewed.body.application.status, 'accepted')

  const mine = await request('/api/me/applications', {
    headers: { Authorization: `Bearer ${member.body.token}` },
  })
  assert.equal(mine.status, 200)
  assert.equal(mine.body.applications[0].status, 'accepted')
  assert.equal(mine.body.applications[0].reviewNote, '测试通过，可按数据整理方向参与。')
})

test('member cannot review applications', async () => {
  const member = await request('/api/auth/test', {
    method: 'POST',
    body: JSON.stringify({ role: 'member', agreed: true }),
  })
  const queue = await request('/api/owner/applications', {
    headers: { Authorization: `Bearer ${member.body.token}` },
  })
  assert.equal(queue.status, 403)
})

test('wechat login stays unavailable until AppSecret is configured on the server', async () => {
  const result = await request('/api/auth/wechat', {
    method: 'POST',
    body: JSON.stringify({ code: 'unused', agreed: true }),
  })
  assert.equal(result.status, 503)
  assert.equal(result.body.code, 'WECHAT_NOT_CONFIGURED')
})
