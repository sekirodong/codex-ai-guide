# 零基础轻松上手最新 AI（5 步极速教程）

> 不用懂代码、不用敲黑框命令，**甚至不需要注册/登录 ChatGPT 账号**！照着下面 **5 步看图点鼠标**，5 分钟就能在 Windows 或 MacBook 上用上最新的 Codex / AI 模型。

::: tip 省事核心提示（实测有效）
**Codex 装完后不需要登录官方账号！** 只要用第 3~5 步的 **CC Switch** 切换到可用的中转地址（如 AstrlinkAI）并彻底重启 Codex，就能直接跳过登录、马上使用最新模型。
:::

---

## 第 1 步：自行解决科学上网

请先自行确保电脑已配置好科学上网环境，能够正常访问 ChatGPT 官网与 GitHub。

---

## 第 2 步：安装 Codex（ChatGPT 桌面端，装完先不用登录）

打开官方下载页，把客户端装到电脑上即可：

- **官方下载页**：<https://chatgpt.com/download>（Codex 已集成在官方桌面应用中）
  - **Windows**：下载安装包直接双击安装，或在页面点 Microsoft Store 安装。
  - **MacBook**：下载 `.dmg` 文件，双击把图标拖进「应用程序」即可。

> **装好先不用登录！** 直接继续第 3 步；如果你以后想注册官方账号或其他海外 AI 工具，文末附有 [Google 邮箱与 SMS 接码补充说明](#可选补充-google-邮箱注册与-sms-接码平台)。

---

## 第 3 步：安装 CC Switch（一键切换模型与密钥）

CC Switch 是一个免费开源的小工具，用来帮你把中转站的 API Key 一键填进 Codex，不用自己找文件改配置。

- **官方下载页**：<https://github.com/farion1231/cc-switch/releases>
  - 打开页面后默认只显示前几个 Linux 文件，**先滑到底部点 `Show all 25 assets` 展开全部安装包**：
  - **普通 Windows 电脑（绝大多数）**：下载带 `Windows-x64.msi` 的文件，双击安装；
  - **ARM 芯片 Windows 电脑**：下载带 `Windows-arm64.msi` 的文件；
  - **MacBook**：下载 `.dmg` 文件，拖进「应用程序」即可。

![展开 CC Switch 全部安装包并下载对应系统版本](/images/quickstart/01-cc-switch-download.png)

---

## 第 4 步：在站点注册并生成 API Key

打开中转站，拿一串用来调用最新模型的密钥（按量计费，用多少扣多少）：

- **站点地址**：<https://astrlinkai.xyz/>

1. 注册登录并先**小额充值**（在左侧「钱包」充值十几块钱试水即可）。
2. 点左侧 **「API 密钥」** → 点右上角蓝色 **「+ 创建 API 密钥」**。

![Astrlink AI 后台进入 API 密钥并新建](/images/quickstart/02-astrlink-keys.jpg)

3. 在弹出的窗口里：**填个好记的名称（如 `codex`）→ 选分组 → 过期时间点「永不」→ 点右下角「保存更改」**，列表里就会出现一条「已启用」的新密钥。

![填写名称、分组与过期时间并保存生成密钥](/images/quickstart/03-astrlink-create-key.jpg)

4. 回到上一步的列表，点击新密钥右侧的**复制小图标**，复制那串 `sk-...` 密钥备用。

::: warning 注意
`sk-...` 密钥就像密码，**千万不要截图发给别人**。
:::

---

## 第 5 步：把 API Key 填进 CC Switch，重启 Codex 直接开用

### 5.1 打开 CC Switch 并点击添加供应商
打开 **CC Switch**，左侧先点选 **Codex（OpenAI 图标）**，再点右上角橙色的 **「+ 添加供应商」**。

![在 CC Switch 左侧选择 Codex 并点击添加供应商](/images/quickstart/04-cc-switch-codex-home.png)

### 5.2 填写 AstrlinkAI 信息并获取模型列表
按下面 5 处依次填入：
1. **名称**：随便起一个（如 `astrlink`）
2. **官网链接**：`https://astrlinkai.xyz`
3. **API Key**：粘贴第 4 步复制的 `sk-...` 密钥
4. **API 请求地址**：`https://astrlinkai.xyz/v1`（注意末尾带 `/v1`）
5. 填完点击 **「获取模型列表」**，拉取成功后按钮会变成 **「选择模型」**。

![填写供应商名称、网址、API Key 与 /v1 请求地址](/images/quickstart/05-cc-switch-add-form.png)

### 5.3 勾选全部模型、选默认模型并保存
1. 点击 **「选择模型」**，在弹出的窗口里点右上角 **「全选」** 把最新模型都勾上，再点右下角橙色 **「应用」**。

![勾选全部可用模型并点击应用](/images/quickstart/07-cc-switch-models.jpg)

2. 回到表单，在 **「默认模型」** 下拉框里挑一个主力模型（例如最新 GPT 系列），最后点右下角橙色 **「添加」** 保存配置。

![填完后的正确效果与选择默认模型后点击添加](/images/quickstart/06-cc-switch-filled.png)

### 5.4 切换启用并彻底重启 Codex
1. 回到列表后，找到刚才新加的配置，点击它右侧的 **三角形「切换」按钮**；
2. 看到这一行边框变蓝、右侧显示 **「● 使用中」**，就说明切换成功了；
3. **最关键一步：彻底退出并重新打开 Codex 桌面版**（MacBook 上必须按 `Cmd + Q` 彻底退出，只关窗口不行）。
4. 重启完成后**无需登录官方账号**，直接就能选最新模型开始对话和干活！

![点击三角形切换为使用中并重启 Codex 桌面版](/images/quickstart/08-cc-switch-activate.png)

---

## 遇到卡点？看这 3 条就够了

1. **GitHub 找不到 Windows 安装包**：记得滑到 Assets 最底下点一下 `Show all 25 assets` 展开全部文件；绝大多数 Windows 电脑选 `x64.msi`，不要误下成 `arm64.msi`。
2. **点「获取模型列表」报错**：检查 `API 请求地址` 末尾是否漏了 `/v1`（正确写法：`https://astrlinkai.xyz/v1`），以及 `sk-...` 密钥前后有没有多粘空格。
3. **在 CC Switch 切换成「使用中」后 Codex 还是旧模型或提示登录**：一定要把 Codex **彻底退出再重新打开**（不能只最小化或关窗口）。

---

## 可选补充：Google 邮箱注册与 SMS 接码平台

> 用上面的中转站方案已经**不需要登录官方账号**；不过如果你以后还想注册官方 ChatGPT / Claude / GitHub 等海外 AI 工具，**强烈建议顺手注册一个自己的 Google 邮箱（Gmail）**。

### 1. 如何注册 Google 邮箱（Gmail，支持中国手机号）

2 分钟注册一个（**支持直接使用中国大陆 `+86` 手机号验证**）：

1. 打开注册页：<https://accounts.google.com/signup>
2. 填写姓名（拼音或英文均可）、出生日期和性别，然后选一个自己好记的 `@gmail.com` 邮箱名并设置密码。
3. **手机号验证**：国家/地区下拉选择 **中国（+86）**，输入你的中国手机号接收短信验证码并填入。
   - *小贴士*：如果网页端偶发提示“此电话号码无法用于进行验证”，可以试试把浏览器界面语言切换成英文、更换一个网络节点，或者直接在手机上下载 **Gmail / YouTube App** 注册，一般就能顺利通过。
4. 绑定一个备用邮箱（填你常用的 QQ / 163 邮箱，方便以后找回账号），点同意条款即注册完成。

### 2. SMS 接码平台参考（注册海外平台遇到手机验证时用）

如果用 Google 邮箱注册其他海外 AI 平台时弹出海外手机号验证，可以参考以下虚拟手机号接码平台（完整类型区别与官方规则见 [账号验证与 SMS 接码详情](/resources/sms-and-account-safety)）：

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

> 💡 **已经用起来了，想继续深入学习怎么让 AI 整理文件、做知识库或自动干活？**  
> 可以按需逛逛右上角的「进阶与更多」：[Codex 实用技巧](/learn/03-codex-practice) · [Skills / MCP / RAG](/learn/04-skills-mcp-rag) · [常见问题 FAQ](/faq/)。
