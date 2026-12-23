# 创明系统微信小程序

访客可以直接浏览项目列表和详情。两个项目标有「示例项目」，第三个标有「测试项目」，用于验证 P1 申请流程。示例和测试数据不含真实成员信息。

## 运行

使用 Node.js 20 或以上版本和微信开发者工具。先启动本地服务，再构建小程序。

```bash
cd server
npm test
npm start
```

```bash
cd mini-program
npm ci
npm run type-check
npm run build:mp-weixin
```

在微信开发者工具中选择「导入项目」，目录指向 `mini-program/dist/build/mp-weixin`。沿用 Uni-app 生成的 `project.config.json`。本地服务地址为 `http://127.0.0.1:8787`，因此当前构建关闭了域名校验，仅用于开发者工具联调。默认 AppID 为 `touristappid`。手机扫码预览需使用本人有权限的微信测试号或正式 AppID。 [微信测试号说明](https://developers.weixin.qq.com/miniprogram/dev/devtools/sandbox.html)

开发时可运行 `npm run dev:mp-weixin` 监听源文件，在开发者工具中导入 `mini-program/dist/dev/mp-weixin`。

## 使用自己的 AppID

需要使用关联到本人微信开发者账号的小程序 AppID 时，可在开发者工具的项目详情中设置。若希望后续构建自动采用该 AppID，在 `mini-program` 目录内复制一份构建生成的配置。

```bash
cp dist/build/mp-weixin/project.config.json src/project.wx.json
```

编辑 `src/project.wx.json` 中的 `appid`，再运行构建或重启监听。该文件由 Git 忽略，团队默认配置仍由 `src/manifest.json` 提供。正式 AppSecret 只配置在 `server/.env`，由管理员保管。

## 检查流程

1. 启动后应看到创明工作室标志、两个示例项目和一个测试项目，无需登录。
2. 分别打开两个示例项目，确认名称、简介、里程碑和参与方向与列表对应，再使用微信导航栏返回列表。示例项目不开放申请。
3. 打开「实验室物联网入门协作」，确认页面标明测试项目、测试受理人和测试参与方向。
4. 未登录时点击「登录后申请参与」，进入复用品牌组件的登录页。未勾选协议时应看到提示。
5. 勾选协议后登录。正式微信凭据未配置时，使用「测试成员」身份。
6. 填写测试称呼、参与方向和申请说明并提交。再次提交应提示已经申请过。
7. 在「我的申请」查看待处理状态。退出后改用「测试负责人」登录，在「处理申请」中通过或拒绝。
8. 再切换回测试成员，确认「我的申请」显示处理结果。
9. 在开发者工具中添加编译模式，将启动页面设为 `pages/projects/detail`。分别使用空启动参数和 `id=unknown-project`，确认显示「项目不存在」，且「返回项目列表」可进入列表。

《用户协议》《隐私政策》和申请字段目前是测试占位，待协会确认正式文本后替换。
