# Personal AI Empowerment Guide（个人 AI 赋能指南）

> **从电脑零基础，到使用 Codex，再到搭建个人 AI 助手**  
> 环境准备 → AI 认知 → Codex 实战 → Skills / MCP / RAG → Agent 与自动化 → 个人 AI 助手  
> 同时整合 **Claude Code · Codex CLI · OpenClaw · Hermes Agent · CC Switch** 多工具部署手册。
>
> 📅 **资料核验日期**：`2026-12-17` ｜ 💻 **适用系统**：Windows 10/11（主线）& macOS / MacBook（同步对照）

---

## 项目定位

这不是一个 AI 产品，也不是普通的视频收藏夹，而是一套发布在 GitHub 上、同步提供 VitePress 在线文档站的**中文开源图文实践教程**。

我们坚持三个原则：
1. **零基础可跟随**：先图形界面，后命令行；先使用，后理解原理；首次出现的术语必解释。
2. **图文为主、视频辅助**：以本项目图文步骤为主线，辅以精选 B 站视频（控制在 10 个以内），不以“看完视频”作为完成标准。
3. **学完能做出来**：每一课遵循 `认识概念 → 理解原理 → 跟着操作 → 独立实践 → 检查结果`，配有验收标准与常见排错。

---

## 六阶段学习地图

| 阶段 | 核心内容 | 阶段验收 | 教程入口 |
| :--- | :--- | :--- | :--- |
| **01 环境准备** | Windows & MacBook 基础、文件与路径、软件安装、Git 与终端入门、Node/Python、FlClash 代理与网络排错 | 能找到文件、安装必要软件、理解系统代理并完成基础环境检查 | [01 环境准备](learn/01-environment.md) · [Node/Python](guide/prerequisites.md) · [FlClash 代理](guide/proxy.md) |
| **02 AI 基础认知与资源选择** | 大模型原理、Token 与上下文、模型分类、AI 会员/官方 API/第三方中转/本地模型四条路线、硬件指南、账号验证与 SMS 接码风险 | 能判断任务需要哪类模型，理解费用来源，选出适合自己预算与硬件的路线 | [02 AI 基础认知](learn/02-ai-basics.md) · [账号与接码风险](resources/sms-and-account-safety.md) |
| **03 Codex 入门与实战** | 安装与登录、工作区、任务描述、计划与执行、文件处理、资料整理、结果审查、Git 回退与权限边界 | 独立完成一个可交付的小任务，并能检查 AI 修改结果 | [03 Codex 实战](learn/03-codex-practice.md) · [Codex 多系统安装](codex/multi-system-install.md) |
| **04 扩展能力（Skills / MCP / RAG）** | Skills（复用工作方法）、MCP（连接工具与数据）、RAG（检索个人资料）的概念、配置与最小实验 | 完成至少 1 个 Skill、1 个只读 MCP 和 1 个基础 RAG 知识库实验 | [04 扩展能力](learn/04-skills-mcp-rag.md) |
| **05 Agent 与自动化** | Agent Loop、任务拆解、工具调用、上下文、子 Agent、多 Agent 协作、审批边界、异常恢复与成本控制 | 能设计一条有边界、可检查、失败可恢复的自动化工作流 | [05 Agent 与自动化](learn/05-agent-automation.md) · [AWS 多 Agent 编排](codex/aws-orchestrator.md) |
| **06 个人 AI 助手** | 整合规则、Skills、MCP、RAG 与 Agent，制作学习/研究/文档/数据/项目管理助手 | 交付一个自己能用、能查、能持续维护的个人 AI 助手 | [06 个人 AI 助手](learn/06-personal-assistant.md) |

---

## 配套资源与多工具生态

- **精选资源与开源研究**
  - [精选 B 站视频索引（≤10 个）](resources/bilibili-videos.md)
  - [可借鉴开源项目拆解（6 问研究框架）](resources/open-source-projects.md)
  - [账号注册与临时 SMS 接码风险索引](resources/sms-and-account-safety.md)
- **常见问题与安全守则**
  - [8 大阶段常见问题目录（FAQ）与求助指南](faq/index.md)
- **多工具部署手册（原《AI 开发者部署指南》整合专区）**
  - [AI CLI 常用命令与 Token 中转指南](guide/ai-cli-commands.md)
  - [Claude Code 核心与多系统安装指南](claude-code/index.md)
  - [OpenAI Codex CLI 参考手册](codex/index.md)
  - [CC Switch 多工具统一管理](cc-switch/index.md)
  - [OpenClaw 自托管个人 AI 助手](openclaw/index.md)
  - [Hermes Agent 自进化代理](hermes/index.md)

---

## 本地预览在线文档站（VitePress）

本仓库同时支持在 GitHub 直接阅读 Markdown，以及通过 VitePress 构建在线文档站（推送到 `main` 分支会自动触发 GitHub Pages 部署）：

```bash
npm install
npm run docs:dev     # 本地热更新预览
npm run docs:build   # 生产构建检查
```

> 🌐 **在线文档站**：推送到 `main` 分支后由 GitHub Actions 自动部署至 `https://sekirodong.github.io/codex-ai-guide/`（`.vitepress/config.mts` 中的 `base` 已配置为 `/codex-ai-guide/`）。

---

## 安全与维护声明

- 禁止在仓库、Issue 或截图中公开 API Key、代理订阅链接、短信验证码、Cookie 或个人隐私文件。
- 价格、模型能力、软件界面、服务地区与平台验证规则均会随时间变化，各文档顶部均标注**最后核验日期**，正式操作前请以对应官方最新说明为准。
