# 创明工作室（智慧物联创新协会）品牌资产

| 品牌项 | 统一写法 |
| --- | --- |
| 中文全称 | 创明工作室（智慧物联创新协会） |
| 中文简称 | 创明工作室 |
| 英文名称 | CHUANGMING STUDIO |
| 品牌简称 | CM |
| 小程序名称 | 创明工作室（智慧物联创新协会） |
| 品牌标语 | 创你所思，明你所想 |

设计方向为方案 A「智慧互联」。完整名称用于品牌字标、正式材料及小程序名称。栏宽有限的界面可用中文简称。

## 交付目录

### [01-Logo · 品牌标志](01-Logo)

- 独立 CM 图形：[白底 PNG](01-Logo/CM标准标志-白底.png)、[透明底 PNG](01-Logo/cm-logo-transparent.png)、[SVG 矢量](01-Logo/CM标志-矢量.svg)
- 横版组合：[白底 PNG](01-Logo/CM横版标志-白底.png)、[透明底 PNG](01-Logo/CM横版标志-透明底.png)、[SVG 矢量](01-Logo/CM横版标志-矢量.svg)
- 应用版本：[深蓝单色 SVG](01-Logo/CM深蓝单色标志.svg)、[纯黑单色 SVG](01-Logo/CM纯黑单色标志.svg)、[纯白反白 SVG](01-Logo/CM纯白反白标志.svg)
- [登录标语艺术字 · 透明 PNG](01-Logo/cm-slogan-art.png)

### [02-App-Icon · 小程序头像](02-App-Icon)

- PNG 尺寸：[1024 px](02-App-Icon/小程序头像-1024.png)、[512 px](02-App-Icon/小程序头像-512.png)、[256 px](02-App-Icon/小程序头像-256.png)

### [03-Brand-Guidelines · 品牌视觉规范](03-Brand-Guidelines)

- [品牌视觉识别规范 PDF](03-Brand-Guidelines/品牌视觉识别规范.pdf)与[品牌色 JSON](03-Brand-Guidelines/brand-colors.json)

### [04-UI-Design-System · 界面设计系统](04-UI-Design-System)

- [界面组件总览](04-UI-Design-System/界面组件总览.png)、[组件规范与开发接入](04-UI-Design-System/组件规范与开发接入.md)、[设计变量 JSON](04-UI-Design-System/design-tokens.json)
- [公共 Sass](04-UI-Design-System/ui-styles.scss)、[登录页 Sass](04-UI-Design-System/login-screen.scss)、[英文品牌 Sass](04-UI-Design-System/brand-identity.scss)、[内嵌字体](04-UI-Design-System/brand-identity-font.scss)及[授权](04-UI-Design-System/OFL-Manrope.txt)
- [线性图标](04-UI-Design-System/icons)与[原生底栏 PNG](04-UI-Design-System/icons/tabbar)

### [05-Login-UI · 登录页](05-Login-UI)

- [高保真图](05-Login-UI/登录页-高保真.png)、[尺寸标注](05-Login-UI/登录页-尺寸标注.png)、[四态对照](05-Login-UI/登录页-四态对照.png)
- [登录组件源码](05-Login-UI/LoginScreen.vue)与[接入说明](05-Login-UI/登录页组件接入.md)
- [通用品牌组件源码](05-Login-UI/BrandIdentity.vue)与[使用说明](05-Login-UI/通用品牌组件使用说明.md)

交付图、视觉手册和人工阅读文档使用中文文件名。代码、配置及小程序运行时图片使用英文文件名，便于在 Uni-app 中引用。

## 登录交接

登录页品牌区按艺术字标语、标准 CM 图形、正式中文全称的顺序呈现。双层英文组合 **Chuangming / STUDIO** 用于欢迎、关于等需要英文展示的区域。

基准图为 375 × 812 CSS px，截图展示初次进入时未勾选的状态。点击登录后由接入层按勾选状态显示提示或发起请求。加载时锁定重复提交，失败后可重试。

自定义导航按设备读取状态栏、右上胶囊与底部安全区。工程需接入实际登录处理及《用户协议》《隐私政策》页面。 [Uni-app 窗口信息](https://uniapp.dcloud.net.cn/api/system/getWindowInfo.html) · [胶囊位置](https://uniapp.dcloud.net.cn/api/ui/menuButton?id=getmenubuttonboundingclientrect) · [登录接口](https://uniapp.dcloud.net.cn/api/plugins/login)
