# 04 扩展能力：Skills / MCP / RAG

> 📅 **最后核验日期**：`2026-12-17` ｜ 🎯 **难度等级**：进阶  
> ⏱️ **阶段目标**：分清 Skills、MCP、RAG 三者分别解决什么问题；先学会用现成能力，再独立完成 **1 个基础 Skill、1 个只读 MCP 连接、1 个基础 RAG 知识库实验**。

::: tip 本课配套辅助视频（可选）
- Skills 入门：[B 站 BV1ideg65EX6（Codex + Agent Skills 入门）](https://www.bilibili.com/video/BV1ideg65EX6/)
- MCP 入门：[B 站 BV1XaE96REta（MCP 入门与实战）](https://www.bilibili.com/video/BV1XaE96REta/)
- RAG 知识库：[B 站 BV1838R6EEof（Dify 零基础搭建 Agent 与 RAG）](https://www.bilibili.com/video/BV1838R6EEof/)
:::

---

## 一、一张表分清 Skills、MCP、RAG

初学者最容易把这三个英文缩写混在一起。用**“请一位专业助理上班”**来类比，一秒就能记住：

| 模块 | 一句话大白话 | 初学者先学会 | 之后再深入 |
| :--- | :--- | :--- | :--- |
| **Skills（技能）** | 写给助理的**《标准作业手册（SOP）》**：遇到某类任务按固定步骤、固定格式干活 | 安装、识别、调用现成 Skill；写一个最简 `SKILL.md` | 配套脚本、自动化测试、可复用复杂工作流 |
| **MCP（模型上下文协议）** | 给助理插上的**“统一 USB 接口”**：安全连接外部工具、文件、数据库或网页服务 | 理解 Client/Server 连接关系，添加一个**只读 MCP** | 自研 MCP Server、Tools/Resources、细粒度权限控制 |
| **RAG（检索增强生成）** | 给助理配的**“可检索个人资料柜”**：先从你的文档里查出相关段落，再基于原文回答 | 用现成工具建立个人知识库，并**核对引用来源** | 文档解析、切片策略、Embedding、Rerank 与检索评估 |

---

## 二、模块 A：Skills（把你的好方法沉淀下来）

### 1. 为什么需要 Skill？
如果你每次让 Codex 整理会议纪要或写学习笔记，都要重新复制一大段格式要求，非常低效。把这套固定要求写成一个规范的 `SKILL.md` 文件（参考 [Agent Skills 规范](https://github.com/agentskills/agentskills)），AI 遇到匹配任务时就会自动按标准执行。

### 2. 最小实验：亲手创建你的第 1 个 Skill
在你的练习项目下新建目录 `.agents/skills/study-notes/`（或对应工具的 skills 目录），创建 `SKILL.md`：

```markdown
---
name: study-notes
description: 当用户要求把零散文章、笔记或文档整理成结构化学习笔记时使用。
---

# 学习笔记整理规范

## 执行步骤
1. 通读用户指定的源文件，**严禁编造原文未出现的数据或结论**。
2. 按以下固定结构输出 Markdown：
   - **一句话核心结论**
   - **关键概念表（术语 + 大白话解释）**
   - **可执行的 3 条行动清单**
   - **自测思考题（3 题）**
3. 末尾注明参考的源文件名。
```

### 3. 测试与验收
启动 Codex，输入：`请用 study-notes 技能帮我整理当前目录下的 note1.txt`。  
观察它是否严格按上述 4 个小节输出，并且注明了源文件名。

---

## 三、模块 B：MCP（给 AI 接上可控的外部工具）

### 1. 理解原理
- **MCP Host / Client**：你正在使用的 AI 工具（如 Codex CLI、Claude Code、桌面 AI 客户端）。
- **MCP Server**：提供具体能力的小服务（例如：只读查询某个文档库、查询天气、读取指定目录或本地数据库）。
- **安全第一原则**：初学者添加的第一个 MCP 必须是**只读（Read-only）**工具，不要一上来就给外部 MCP 赋予“删除文件、发邮件、操作支付”的写权限。

### 2. 最小实验：添加一个只读 MCP
推荐先参考官方示例仓库 [MCP Quickstart Resources](https://github.com/modelcontextprotocol/quickstart-resources) 或 [MCP Servers](https://github.com/modelcontextprotocol/servers)，或在多工具管理场景下借助 [CC Switch](/cc-switch/) 统一配置和双向同步 MCP。

以一个典型的“只读文档查询 / Fetch” MCP 为例，完成以下 4 步：
1. 确认该 MCP Server 的运行依赖（常见为 `npx` 或 `uvx`）已在第一阶段装好；
2. 在你的 AI 客户端配置文件中登记该 MCP Server（命令、参数、只读范围）；
3. 重启或刷新客户端，确认 MCP 状态为 **Connected / 已连接**，并查看暴露出来的工具列表（Tools）；
4. 发起一次真实只读查询（例如让 AI 通过 MCP 获取某个公开文档页的标题与要点），观察工具调用日志是否触发。

::: warning MCP 排错提醒
如果 MCP 启动失败，90% 是以下三个原因之一：Node/Python 路径不在 `PATH` 中、网络未走代理导致 `npx`/`uvx` 拉包超时、或者配置文件 JSON/TOML 语法多了逗号。详见 [Skills/MCP 常见问题](/faq/#六、skills-与-mcp-问题)。
:::

---

## 四、模块 C：RAG（建立你的个人知识库）

### 1. 理解原理（4 步流水线）
为什么直接把 50 份 PDF 塞进聊天框会失败？因为上下文窗口放不下、费用太高且容易胡说。RAG 的核心流程是：
1. **解析与切片（Chunking）**：把 PDF / Markdown / Word 拆成一个个几百字的小段落。
2. **向量化（Embedding）**：用 Embedding 模型把每个段落转成一串代表语义的数字，存入向量库。
3. **检索（Retrieval）**：你提问时，系统只挑出最相关的 3~5 个段落（进阶时还会用 Reranker 二次精排）。
4. **带引用生成（Grounded Generation）**：把挑出来的原文段落交给大模型，要求它**只根据这些原文回答并标明出处**。

### 2. 最小实验：搭建并核验一个基础知识库
推荐从开源工具中选一个最符合你当前电脑环境的起步：
- **最省心桌面版**：[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)（有图形界面，支持接入云端 API 或本地 Ollama，适合零基础）。
- **可视化工作流版**：[Dify](https://github.com/langgenius/dify)（配合 B 站视频 [BV1838R6EEof](https://www.bilibili.com/video/BV1838R6EEof/)，适合想直观看到切片、检索和工作流的人）。

**实验步骤：**
1. 准备 3~5 份你熟悉的资料（Markdown 或可复制文字的纯文本 PDF，避免先用模糊扫描件）。
2. 导入工具并创建知识库，完成向量索引。
3. 提 **3 个问题** 测试：
   - 问题 1（原文明确有的细节）：核对回答是否准确，**点击引用来源**看是否指向正确段落；
   - 问题 2（跨文档总结）：核对是否整合了多份资料；
   - 问题 3（原文根本没提到的事）：测试 AI 是老实说“资料中未提及”，还是开始瞎编（幻觉）。

---

## 五、检查结果（阶段验收清单）

满足以下全部 4 条，即通过第四阶段验收：
- [ ] 能用大白话向别人解释 Skills、MCP、RAG 各自的分工。
- [ ] 至少完成 1 个自定义 `SKILL.md` 并成功触发执行。
- [ ] 至少成功连接 1 个**只读 MCP**，能看到真实的工具调用结果。
- [ ] 用 3~5 份个人资料搭起 1 个最小 RAG 知识库，并完成“核对引用 + 防幻觉”测试。

验收通过后，进入下一阶段 👉 **[05 Agent 与自动化](/learn/05-agent-automation)**。
