import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'

const dataFile = resolve(process.cwd(), 'data/store.json')

function emptyState() {
  return {
    users: {},
    sessions: {},
    applications: [],
  }
}

function loadState() {
  try {
    return { ...emptyState(), ...JSON.parse(readFileSync(dataFile, 'utf8')) }
  } catch {
    return emptyState()
  }
}

const state = loadState()

function persist() {
  mkdirSync(dirname(dataFile), { recursive: true })
  writeFileSync(dataFile, JSON.stringify(state, null, 2))
}

export function resetStore() {
  state.users = {}
  state.sessions = {}
  state.applications = []
  persist()
}

export function upsertUser(user) {
  state.users[user.id] = { ...state.users[user.id], ...user }
  persist()
  return state.users[user.id]
}

export function getUser(id) {
  return state.users[id] ?? null
}

export function createSession(userId) {
  const token = randomUUID()
  state.sessions[token] = { userId, createdAt: new Date().toISOString() }
  persist()
  return token
}

export function getSessionUser(token) {
  const session = token ? state.sessions[token] : null
  if (!session) return null
  return getUser(session.userId)
}

export function listApplications(filter = {}) {
  return state.applications.filter((item) => {
    if (filter.userId && item.userId !== filter.userId) return false
    if (filter.projectId && item.projectId !== filter.projectId) return false
    if (filter.ownerId && item.ownerId !== filter.ownerId) return false
    return true
  })
}

export function findApplication(id) {
  return state.applications.find((item) => item.id === id) ?? null
}

export function findUserApplication(userId, projectId) {
  return state.applications.find((item) => item.userId === userId && item.projectId === projectId) ?? null
}

export function createApplication(application) {
  const record = {
    id: randomUUID(),
    status: 'pending',
    reviewNote: '',
    createdAt: new Date().toISOString(),
    reviewedAt: null,
    ...application,
  }
  state.applications.push(record)
  persist()
  return record
}

export function reviewApplication(id, decision, reviewNote) {
  const record = findApplication(id)
  if (!record) return null
  record.status = decision
  record.reviewNote = reviewNote
  record.reviewedAt = new Date().toISOString()
  persist()
  return record
}
