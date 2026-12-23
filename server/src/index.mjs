import { createServer } from 'node:http'
import { config, wechatConfigured } from './config.mjs'
import { findProject, legalDocuments, projects } from './catalog.mjs'
import { loginTestUser, loginWithWeChat, publicUser, requireUser } from './auth.mjs'
import {
  createApplication,
  findApplication,
  findUserApplication,
  listApplications,
  reviewApplication,
} from './store.mjs'

function send(res, status, body) {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
  })
  res.end(payload)
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      if (!chunks.length) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch {
        const error = new Error('请求内容不是有效的 JSON')
        error.status = 400
        reject(error)
      }
    })
    req.on('error', reject)
  })
}

function publicProject(project) {
  return {
    id: project.id,
    kind: project.kind,
    label: project.label,
    title: project.title,
    category: project.category,
    stage: project.stage,
    summary: project.summary,
    description: project.description,
    milestones: project.milestones,
    participation: project.participation,
    acceptsApplications: project.acceptsApplications,
    ownerName: project.ownerName,
    directions: project.directions,
  }
}

function publicApplication(application) {
  return {
    id: application.id,
    projectId: application.projectId,
    projectTitle: application.projectTitle,
    displayName: application.displayName,
    direction: application.direction,
    statement: application.statement,
    status: application.status,
    reviewNote: application.reviewNote,
    createdAt: application.createdAt,
    reviewedAt: application.reviewedAt,
    applicantLabel: application.applicantLabel,
  }
}

function requireAgreed(body) {
  if (body?.agreed !== true) {
    const error = new Error('请先阅读并同意用户协议和隐私政策')
    error.status = 400
    throw error
  }
}

const server = createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') {
      send(res, 204, {})
      return
    }

    const url = new URL(req.url || '/', `http://${req.headers.host || '127.0.0.1'}`)
    const user = requireUser(req.headers.authorization)

    if (req.method === 'GET' && url.pathname === '/health') {
      send(res, 200, { ok: true })
      return
    }

    if (req.method === 'GET' && url.pathname === '/api/meta') {
      send(res, 200, {
        wechatConfigured: wechatConfigured(),
        testLoginEnabled: config.allowTestLogin,
        legalStatus: 'pending-association-confirmation',
        testProjectId: 'test-iot-lab-onboarding',
      })
      return
    }

    if (req.method === 'GET' && url.pathname === '/api/projects') {
      send(res, 200, { projects: projects.map(publicProject) })
      return
    }

    const projectMatch = url.pathname.match(/^\/api\/projects\/([^/]+)$/)
    if (req.method === 'GET' && projectMatch) {
      const project = findProject(decodeURIComponent(projectMatch[1]))
      if (!project) {
        send(res, 404, { error: '项目不存在' })
        return
      }
      send(res, 200, { project: publicProject(project) })
      return
    }

    if (req.method === 'GET' && url.pathname === '/api/legal/terms') {
      send(res, 200, legalDocuments.terms)
      return
    }

    if (req.method === 'GET' && url.pathname === '/api/legal/privacy') {
      send(res, 200, legalDocuments.privacy)
      return
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/wechat') {
      const body = await readBody(req)
      requireAgreed(body)
      if (!body.code) {
        send(res, 400, { error: '缺少微信登录凭证' })
        return
      }
      const session = await loginWithWeChat(body.code)
      send(res, 200, session)
      return
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/test') {
      const body = await readBody(req)
      requireAgreed(body)
      if (!config.allowTestLogin) {
        send(res, 403, { error: '测试登录已关闭' })
        return
      }
      const session = loginTestUser(body.role)
      if (!session) {
        send(res, 400, { error: '请选择测试成员或测试负责人' })
        return
      }
      send(res, 200, session)
      return
    }

    if (req.method === 'GET' && url.pathname === '/api/me') {
      if (!user) {
        send(res, 401, { error: '请先登录' })
        return
      }
      send(res, 200, { user: publicUser(user) })
      return
    }

    const applyMatch = url.pathname.match(/^\/api\/projects\/([^/]+)\/applications$/)
    if (req.method === 'POST' && applyMatch) {
      if (!user) {
        send(res, 401, { error: '请先登录后再申请参与' })
        return
      }
      const project = findProject(decodeURIComponent(applyMatch[1]))
      if (!project) {
        send(res, 404, { error: '项目不存在' })
        return
      }
      if (!project.acceptsApplications) {
        send(res, 400, { error: '该项目当前不开放申请' })
        return
      }
      if (project.ownerId === user.id) {
        send(res, 400, { error: '项目负责人无需申请自己负责的项目' })
        return
      }
      const existing = findUserApplication(user.id, project.id)
      if (existing) {
        send(res, 409, { error: '你已申请过该项目', application: publicApplication(existing) })
        return
      }

      const body = await readBody(req)
      const displayName = String(body.displayName || '').trim()
      const direction = String(body.direction || '').trim()
      const statement = String(body.statement || '').trim()
      if (!displayName || !direction || !statement) {
        send(res, 400, { error: '请填写测试称呼、参与方向和申请说明' })
        return
      }
      if (!project.directions.includes(direction)) {
        send(res, 400, { error: '请选择项目提供的参与方向' })
        return
      }

      const application = createApplication({
        projectId: project.id,
        projectTitle: project.title,
        ownerId: project.ownerId,
        userId: user.id,
        applicantLabel: user.source === 'test' ? user.displayName : '微信成员',
        displayName,
        direction,
        statement,
      })
      send(res, 201, { application: publicApplication(application) })
      return
    }

    if (req.method === 'GET' && url.pathname === '/api/me/applications') {
      if (!user) {
        send(res, 401, { error: '请先登录' })
        return
      }
      send(res, 200, {
        applications: listApplications({ userId: user.id }).map(publicApplication),
      })
      return
    }

    if (req.method === 'GET' && url.pathname === '/api/owner/applications') {
      if (!user) {
        send(res, 401, { error: '请先登录' })
        return
      }
      if (user.role !== 'owner') {
        send(res, 403, { error: '只有项目负责人可以处理申请' })
        return
      }
      const projectId = url.searchParams.get('projectId') || undefined
      send(res, 200, {
        applications: listApplications({ ownerId: user.id, projectId }).map(publicApplication),
      })
      return
    }

    const reviewMatch = url.pathname.match(/^\/api\/applications\/([^/]+)$/)
    if (req.method === 'PATCH' && reviewMatch) {
      if (!user) {
        send(res, 401, { error: '请先登录' })
        return
      }
      if (user.role !== 'owner') {
        send(res, 403, { error: '只有项目负责人可以处理申请' })
        return
      }
      const application = findApplication(decodeURIComponent(reviewMatch[1]))
      if (!application) {
        send(res, 404, { error: '申请不存在' })
        return
      }
      if (application.ownerId !== user.id) {
        send(res, 403, { error: '只能处理自己负责项目的申请' })
        return
      }
      if (application.status !== 'pending') {
        send(res, 409, { error: '该申请已经处理过', application: publicApplication(application) })
        return
      }
      const body = await readBody(req)
      if (body.decision !== 'accepted' && body.decision !== 'rejected') {
        send(res, 400, { error: '请选择通过或未通过' })
        return
      }
      const reviewed = reviewApplication(application.id, body.decision, String(body.reviewNote || '').trim())
      send(res, 200, { application: publicApplication(reviewed) })
      return
    }

    send(res, 404, { error: '接口不存在' })
  } catch (error) {
    send(res, error.status || 500, {
      error: error.message || '服务暂时不可用',
      code: error.code,
      testLoginEnabled: config.allowTestLogin,
    })
  }
})

if (process.argv[1] && process.argv[1].endsWith('index.mjs')) {
  server.listen(config.port, config.host, () => {
    console.log(`创明系统服务已启动 http://${config.host}:${config.port}`)
    console.log(wechatConfigured() ? '已配置微信登录凭据' : '未配置微信 AppSecret，可使用明确标注的测试登录')
  })
}

export { server }
