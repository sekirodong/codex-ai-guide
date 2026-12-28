# 零基础轻松上手最新 AI（5 步极速教程）

> 不用懂代码、不用敲黑框命令，照着下面 **5 步点鼠标**，5 分钟就能在 Windows 或 MacBook 上用上最新的 Codex / AI 模型。

---

## 第 1 步：解决科学上网

下载和登录海外 AI 软件需要先打开代理软件（已经有的直接跳过这一步）。

- 还没有？点这里照着装 **[FlClash（Windows & MacBook 通用）](/guide/proxy)**
- 常见机场和“网址打不开用 Edge 搜最新官网”的办法也都在上面那一页。

---

## 第 2 步：安装 Codex（ChatGPT 桌面端）

打开官方下载页，把客户端装到电脑上：

- **官方下载页**：<https://chatgpt.com/download>（Codex 已集成在官方桌面应用中）
  - **Windows**：下载安装包直接双击安装，或在页面点 Microsoft Store 安装。
  - **MacBook**：下载 `.dmg` 文件，双击把图标拖进「应用程序」即可。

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

## 遇到卡点？看这 3 条就够了

1. **GitHub 或官网打不开**：确认第 1 步的 FlClash 已经开启（建议打开系统代理或 TUN 模式）。
2. **Windows 安装 CC Switch 提示不兼容**：看清芯片版本，绝大多数 Windows 电脑选 `x64.msi`，不要误下成 `arm64.msi`。
3. **在 CC Switch 填完密钥后 Codex 没反应**：一定把 Codex **彻底退出再重新打开**（不能只最小化或关窗口）。

---

> 💡 **已经用起来了，想继续深入学习怎么让 AI 整理文件、做知识库或自动干活？**  
> 可以按需逛逛右上角的「进阶与更多」：[Codex 实用技巧](/learn/03-codex-practice) · [Skills / MCP / RAG](/learn/04-skills-mcp-rag) · [常见问题 FAQ](/faq/)。
