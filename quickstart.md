# 零基础轻松上手最新 AI（5 步极速教程）

> 不用懂代码、不用敲黑框命令，照着下面 **5 步点鼠标**，5 分钟就能在 Windows 或 MacBook 上用上最新的 Codex / AI 模型。

---

## 第 1 步：自行解决科学上网

请先自行确保电脑已配置好科学上网环境，能够正常访问 Google、ChatGPT 官网与 GitHub。

---

## 第 2 步：安装并注册登录 Codex（ChatGPT 桌面端）

打开官方下载页，把客户端装到电脑上：

- **官方下载页**：<https://chatgpt.com/download>（Codex 已集成在官方桌面应用中）
  - **Windows**：下载安装包直接双击安装，或在页面点 Microsoft Store 安装。
  - **MacBook**：下载 `.dmg` 文件，双击把图标拖进「应用程序」即可。

**注册与登录账号：**
1. **强烈建议先注册一个自己的 Google 邮箱（Gmail）**，后面登录 ChatGPT / Codex 以及其他海外 AI 工具都会方便很多（直接支持用中国手机号注册，见下方教程）。
2. 打开 Codex / ChatGPT 应用，点击使用 **Google 账号（Gmail）** 一键注册并登录。
3. **如果注册 ChatGPT 后遇到需要收海外短信验证码**：看下面的「SMS 接码平台参考」或直接使用 **[HeroSMS（中文界面）](https://hero-sms.com/cn)**。

### 附：如何注册 Google 邮箱（Gmail，支持中国手机号）

还没有 Gmail？2 分钟注册一个（**支持直接使用中国大陆 `+86` 手机号验证**）：

1. 打开注册页：<https://accounts.google.com/signup>
2. 填写姓名（拼音或英文均可）、出生日期和性别，然后选一个自己好记的 `@gmail.com` 邮箱名并设置密码。
3. **手机号验证**：国家/地区下拉选择 **中国（+86）**，输入你的中国手机号接收短信验证码并填入。
   - *小贴士*：如果网页端偶发提示“此电话号码无法用于进行验证”，可以试试把浏览器界面语言切换成英文、更换一个网络节点，或者直接在手机上下载 **Gmail / YouTube App** 注册，一般就能顺利通过。
4. 绑定一个备用邮箱（填你常用的 QQ / 163 邮箱，方便以后找回账号），点同意条款即注册完成。

---

## 补充：SMS 接码平台参考（注册遇到手机验证时用）

如果用 Google 邮箱注册后弹出手机号验证，可以参考以下虚拟手机号接码平台（完整类型区别与官方规则见 [账号验证与 SMS 接码详情](/resources/sms-and-account-safety)）：

| 接码平台 | 说明 | 入口 |
| :--- | :--- | :--- |
| **HeroSMS** | 支持中文界面的虚拟手机号接码平台，操作直观 | [前往 HeroSMS](https://hero-sms.com/cn) |
| **5SIM** | 按国家/服务选择的一次性接码号码 | [前往 5SIM](https://5sim.net/) |
| **SMSPool** | 临时号码与长期租号选项 | [前往 SMSPool](https://www.smspool.net/) |
| **OnlineSIM** | 多国家号码和租用服务 | [前往 OnlineSIM](https://onlinesim.io/) |
| **TextVerified** | 临时号码及租用服务 | [前往 TextVerified](https://www.textverified.com/) |

::: tip 账号安全提醒
- 临时接码平台属于第三方服务，**不保证**每个号码都能通过平台验证，库存与通过率会动态变化；
- 不要用公共/临时接码号码绑定支付方式、云盘或重要个人资产，具体以平台官方最新验证规则为准。
:::

---

## 第 3 步：安装 CC Switch（一键切换模型与密钥）

CC Switch 是一个免费开源的小工具，用来帮你把 API Key 一键填进 Codex，不用自己找文件改配置。

- **官方下载页**：<https://github.com/farion1231/cc-switch/releases>
  - **普通 Windows 电脑（绝大多数）**：下载带 `Windows-x64.msi` 的文件，双击安装；
  - **ARM 芯片 Windows 电脑**：下载带 `Windows-arm64.msi` 的文件；
  - **MacBook**：下载 `.dmg` 文件，拖进「应用程序」即可。

---

## 第 4 步：在站点注册并生成 API Key

打开中转站，拿一串用来调用最新模型的密钥（按量计费，用多少扣多少）：

- **站点地址**：<https://astrlinkai.xyz/>（后台直达：<https://app.astrlinkai.xyz/>）

操作只需 3 下：
1. 注册并登录账号，先**小额充值**（比如十几块钱试水）。
2. 进入后台的 **「令牌管理 / API 密钥」**，点新建密钥。
3. 复制生成的 **`sk-...` 密钥** 和后台显示的 **接口地址（Base URL）**。

::: warning 注意
`sk-...` 密钥就像密码，**千万不要截图发给别人**。
:::

---

## 第 5 步：把 API Key 填进 CC Switch，重启 Codex 开用

1. 打开 **CC Switch**，在最左侧点一下 **Codex**。
2. 点右上角橙色的 **「+ 添加供应商」**，把刚才复制的 **接口地址** 和 **`sk-...` 密钥** 填进去，保存并点启用（看到右侧显示「使用中」就对了）。
3. **关键一步：彻底重启 Codex 桌面版！**
   - 直接点 CC Switch 界面提示栏右侧的 **「重启 Codex 桌面版」** 按钮；
   - 或者手动彻底退出再重开（**MacBook 上必须按 `Cmd + Q` 彻底退出，只点左上角红叉关窗口不行**）。
4. 重新打开 Codex，就能直接用最新模型聊天和干活了！

---

## 遇到卡点？看这 2 条就够了

1. **Windows 安装 CC Switch 提示不兼容**：看清芯片版本，绝大多数 Windows 电脑选 `x64.msi`，不要误下成 `arm64.msi`。
2. **在 CC Switch 填完密钥后 Codex 没反应**：一定把 Codex **彻底退出再重新打开**（不能只最小化或关窗口）。

---

> 💡 **已经用起来了，想继续深入学习怎么让 AI 整理文件、做知识库或自动干活？**  
> 可以按需逛逛右上角的「进阶与更多」：[Codex 实用技巧](/learn/03-codex-practice) · [Skills / MCP / RAG](/learn/04-skills-mcp-rag) · [常见问题 FAQ](/faq/)。
