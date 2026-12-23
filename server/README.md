# 创明系统服务端

P1 本地服务，用于验证「浏览项目 → 登录后申请参与 → 负责人处理 → 成员查看结果」。

AppSecret 只放在服务端环境变量中，由管理员配置。不要把密钥写入小程序或提交到 Git。

## 运行

```bash
cd server
cp .env.example .env
npm test
npm start
```

默认监听 `http://127.0.0.1:8787`。未配置 `WECHAT_APPID` 和 `WECHAT_APPSECRET` 时，服务会标明微信登录尚未接通，并允许使用测试成员、测试负责人登录。

## 正式微信登录

管理员在 `server/.env` 中配置：

- `WECHAT_APPID`
- `WECHAT_APPSECRET`
- `OWNER_OPENIDS`：可处理测试项目申请的微信 openid，多个值用逗号分隔
- 接通正式登录后，将 `ALLOW_TEST_LOGIN` 设为 `false`

服务端使用微信 `code2Session` 换取 openid，只向前端返回自有会话，不返回 `session_key` 或 AppSecret。
