export const TEST_PROJECT_ID = 'test-iot-lab-onboarding'

export const projects = [
  {
    id: 'classroom-environment',
    kind: 'sample',
    label: '示例项目',
    title: '智慧教室环境监测',
    category: '物联网硬件',
    stage: '原型验证',
    summary: '采集温湿度和二氧化碳浓度，查看一节课内的环境变化。',
    description: '用传感器采集教室环境数据并上传至看板。原型验证关注读数稳定性、断线重连，以及开窗前后的二氧化碳浓度变化。',
    milestones: [
      { title: '接通传感器', description: '完成接线，记录温湿度和二氧化碳传感器的读数。', state: '已完成' },
      { title: '联调采集与看板', description: '核对看板的时间戳与读数，检查断网后能否恢复上传。', state: '进行中' },
      { title: '开展教室试测', description: '记录开窗前后的数据，整理异常读数和改进建议。', state: '待开始' },
    ],
    participation: '硬件方向可练习接线和传感器校验，软件方向可练习绘制趋势图。初次参与可从整理一组采集记录入手。',
    acceptsApplications: false,
    ownerId: null,
    ownerName: '',
    directions: [],
  },
  {
    id: 'innovation-exhibit-guide',
    kind: 'sample',
    label: '示例项目',
    title: '校园科创展品导览',
    category: '小程序应用',
    stage: '方案设计',
    summary: '设计扫码看展品的流程，让参观者到展位后能快速找到作品说明。',
    description: '为校园科创展设计移动端导览。参观者扫描展位二维码即可查看作品简介、演示方式和展位位置。',
    milestones: [
      { title: '梳理展品资料', description: '确定作品介绍、演示方式和展位位置的记录格式。', state: '进行中' },
      { title: '设计导览原型', description: '用少量展品试做详情页，走通从扫码到阅读的流程。', state: '待开始' },
      { title: '试走展览路线', description: '记录现场扫码、定位和阅读中遇到的问题。', state: '待开始' },
    ],
    participation: '内容方向可编写展品简介，设计方向可制作详情页原型，测试方向可记录现场扫码与阅读问题。',
    acceptsApplications: false,
    ownerId: null,
    ownerName: '',
    directions: [],
  },
  {
    id: TEST_PROJECT_ID,
    kind: 'test',
    label: '测试项目',
    title: '实验室物联网入门协作',
    category: '物联网实践',
    stage: '招募协作',
    summary: '用一组测试任务走通项目浏览、申请参与和负责人处理。',
    description: '这是用于 P1 联调的测试项目，内容待项目负责人提供正式资料后替换。当前任务是整理一次传感器读数记录，并说明自己希望参与的方向。页面中的受理人、条件和申请字段均为测试标识。',
    milestones: [
      { title: '确认测试资料', description: '核对项目简介、参与方向和受理说明是否完整展示。', state: '已完成' },
      { title: '受理参与申请', description: '测试成员提交申请后，由测试负责人处理。', state: '进行中' },
      { title: '替换正式资料', description: '待项目负责人提供可发布简介、阶段、条件和受理人后更新。', state: '待开始' },
    ],
    participation: '测试成员可选择硬件记录、数据整理或现场协助。正式参与条件待项目负责人确认。',
    acceptsApplications: true,
    ownerId: 'test-owner',
    ownerName: '测试负责人',
    directions: ['硬件记录', '数据整理', '现场协助'],
  },
]

export const legalDocuments = {
  terms: {
    id: 'terms',
    title: '用户协议',
    status: 'pending-association-confirmation',
    notice: '本文本为测试占位，待协会确认正式《用户协议》后替换。当前文本不作为正式运营文本。',
    body: [
      '创明工作室（智慧物联创新协会）小程序目前处于内部开发与测试阶段。',
      '访客可以浏览示例项目和明确标注的测试项目。登录、申请参与和负责人处理仅用于验证流程。',
      '正式运营主体、服务范围和用户权利义务，以协会确认后的文本为准。',
    ],
  },
  privacy: {
    id: 'privacy',
    title: '隐私政策',
    status: 'pending-association-confirmation',
    notice: '本文本为测试占位，待协会确认正式《隐私政策》后替换。当前文本不作为正式运营文本。',
    body: [
      '测试阶段仅收集走通申请流程所需的最少信息：登录身份、申请称呼、参与方向和申请说明。',
      '测试数据会明确标注，不包含真实成员信息。AppSecret 只保存在服务端，由管理员配置。',
      '正式收集字段、保存期限和对外提供规则，以协会确认后的文本为准。',
    ],
  },
}

export function findProject(id) {
  return projects.find((item) => item.id === id) ?? null
}
