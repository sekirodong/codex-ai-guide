# 03 Codex 入门与实战

> 📅 **最后核验日期**：`2026-12-17` ｜ 🎯 **难度等级**：基础  
> ⏱️ **阶段目标**：完成 Codex CLI 的安装与登录，理解工作区与权限边界，独立用 Codex 完成一个可交付的小任务，并学会用 Git 检查和回退 AI 的修改。

::: tip 本课配套资源
- 辅助视频：[B 站 BV1WJ4u6vESR（Codex 从安装到 Agent 实战）](https://www.bilibili.com/video/BV1WJ4u6vESR/)（优先看安装、前置准备和基础操作章节）
- 多系统详细安装手册：[OpenAI Codex CLI 多系统安装教程](/codex/multi-system-install)
- 命令与参数速查：[OpenAI Codex CLI 官方快速启动](/codex/quickstart)
:::

---

## 一、认识概念：Codex 和网页聊天机器人有什么不同？

- **网页版 AI**：你把文字复制给它，它给你一段文字，你再手动复制回电脑保存。
- **Codex CLI（终端里的 AI 助手）**：它直接工作在你指定的电脑文件夹（**工作区**）里——能读取目录里的文件、制定执行计划、在你**同意后**直接修改文件或运行命令，并能自己检查结果。

这带来两个关键变化：
1. **效率质变**：不再靠人工反复复制粘贴，可以一次处理几十个文件。
2. **必须懂安全边界**：既然它能改文件、跑命令，你就必须学会**限定工作区、看懂权限弹窗、用 Git 存档与检查差异**。

---

## 二、跟着操作：安装与登录（Windows & MacBook）

前提：已在 [01 环境准备](/learn/01-environment) 中装好 **Node.js 22+**、**Git** 与 **FlClash 代理**。

### 1. 安装 Codex CLI
打开终端（Windows 打开 PowerShell，或按需使用 WSL2；MacBook 打开 Terminal），执行：

```bash
npm install -g @openai/codex
codex --version
```

> 如果 Windows 原生环境遇到兼容性问题，可参考 [Codex 多系统安装教程（含 WSL2 与 macOS）](/codex/multi-system-install)。

### 2. 登录或配置 API
Codex 支持两种常见认证方式（选其一即可）：
- **方式 A：交互式登录（使用 ChatGPT 账号或官方引导）**
  ```bash
  codex login
  ```
  > 注：使用 ChatGPT 账号登录时可能触发平台手机号验证，请以 [OpenAI 官方说明](https://help.openai.com/en/articles/8983040-what-does-phone-verification-look-like) 为准。
- **方式 B：环境变量接入官方 API 或兼容 API**
  ```powershell
  # Windows PowerShell 示例（临时生效）
  $env:OPENAI_API_KEY = "sk-你的密钥"
  # 若使用兼容 API 中转站，再补一行：
  # $env:OPENAI_BASE_URL = "https://你的兼容接口地址/v1"
  ```
  ```bash
  # MacBook (macOS Terminal) 示例（临时生效）
  export OPENAI_API_KEY="sk-你的密钥"
  # export OPENAI_BASE_URL="https://你的兼容接口地址/v1"
  ```

::: danger 密钥安全提醒
永远不要把包含 `sk-...` 密钥的截图或配置文件发给他人，也不要提交到 GitHub。
:::

---

## 三、核心工作流：给 AI 派活的标准四步法

新手用 Codex 最容易翻车的原因只有一个：**一句话太模糊，又一路点“同意”，结果 AI 改了一堆不该改的文件。**

请养成下面这四步肌肉记忆：

### 第 1 步：限定干净的工作区 + Git 先存档
每次开始新任务前，只在对应的项目文件夹里启动 `codex`，并且先用 Git 存个档：

```bash
cd D:\ai-study\first-check   # MacBook 请换成 cd ~/ai-study/first-check
git status                   # 确认工作区状态
```

### 第 2 步：写清楚任务描述，要求“先给计划，再执行”
好的任务描述包含 4 要素：**目标 + 范围 + 约束 + 验收标准**。

- ❌ 差的指令：`帮我整理一下这个文件夹`
- ✅ 好的指令：
  > “请先阅读当前目录下的所有 `.txt` 和 `.md` 文件，**不要修改原文件**。给我一份整理计划：按主题分类列出文件名、提炼每份文件的 2 句话摘要，并生成一份 `INDEX.md`。请先输出计划，等我确认后再执行。”

### 第 3 步：看懂权限模式与审批弹窗
Codex 执行读写或终端命令时，会按审批模式征求你的同意：
- **默认提示模式（强烈推荐新手）**：每次修改文件或执行命令都会暂停，让你看清具体动作后再点允许。
- **自动批准模式（`auto-edit` / `full-auto`）**：只建议在**已用 Git 存档的独立练习目录**里谨慎使用，切勿在存有重要个人文档的目录里开全自动。

### 第 4 步：审查结果（不要盲信 AI 说“已完成”）
AI 说做完了之后，用 Git 和肉眼做两件事：

```bash
# 查看 AI 改动了哪些文件
git status

# 逐行查看具体改了什么（绿色是新增，红色是删除）
git diff
```

如果发现 AI 改乱了，一键撤销未提交的改动：

```bash
# 撤销某个文件的修改
git checkout -- 文件名
```

如果检查满意，就存一个新档：

```bash
git add .
git commit -m "完成资料整理与索引生成"
```

---

## 四、独立实践：完成你的第一个可交付小任务

按以下步骤在 `ai-study/codex-demo` 中完成一次完整实战：

1. 新建文件夹 `codex-demo`，在里面手动放入 3 份随便写几行字的笔记文件（例如 `note1.txt`、`note2.txt`、`todo.txt`）。
2. 在该目录打开终端，执行 `git init`、`git add .`、`git commit -m "init"` 做好初始存档。
3. 输入 `codex` 启动交互会话，给它发一条带约束的指令：
   > “请读取当前目录下 3 个 `.txt` 文件，帮我汇总成一份结构清晰的 `SUMMARY.md`（包含：内容概览、待办清单表格、下一步建议），不要删除或改动原来的 `.txt` 文件。先给我计划再执行。”
4. 观察 Codex 给出的计划，确认无误后允许它创建 `SUMMARY.md`。
5. 退出或新开终端窗口，运行 `git status` 检查确认原有 `.txt` 未被改动，打开 `SUMMARY.md` 逐项核对内容是否准确，没有编造原文件里不存在的信息。

---

## 五、检查结果（阶段验收清单）

满足以下全部 4 条，即通过第三阶段验收：
- [ ] 已成功安装并运行 `codex`，知道如何安全配置登录或 API Key。
- [ ] 独立完成了上述文件整理/资料汇总小任务，拿到了可交付的 `SUMMARY.md`。
- [ ] 实际用过 `git status` / `git diff` 检查 AI 的修改，知道改坏时如何回退。
- [ ] 养成“先要计划、限定目录、看清权限再放行”的习惯。

遇到 `command not found`、`401` 或权限报错？查看 [Codex 常见问题](/faq/#五、codex-使用问题)。  
验收通过后，进入进阶核心 👉 **[04 扩展能力：Skills / MCP / RAG](/learn/04-skills-mcp-rag)**。
