export type ProjectKind = 'sample' | 'test'

export type Milestone = {
  title: string
  description: string
  state: '已完成' | '进行中' | '待开始'
}

export type Project = {
  id: string
  kind: ProjectKind
  label: string
  title: string
  category: string
  stage: string
  summary: string
  description: string
  milestones: Milestone[]
  participation: string
  acceptsApplications: boolean
  ownerName: string
  directions: string[]
}

export type SessionUser = {
  id: string
  displayName: string
  role: 'member' | 'owner'
  source: 'test' | 'wechat'
}

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected'

export type Application = {
  id: string
  projectId: string
  projectTitle: string
  displayName: string
  direction: string
  statement: string
  status: ApplicationStatus
  reviewNote: string
  createdAt: string
  reviewedAt: string | null
  applicantLabel: string
}

export type ServerMeta = {
  wechatConfigured: boolean
  testLoginEnabled: boolean
  legalStatus: string
  testProjectId: string
}

export const applicationStatusText: Record<ApplicationStatus, string> = {
  pending: '待处理',
  accepted: '已通过',
  rejected: '未通过',
}
