# 01 电脑与环境基础（Windows & MacBook）

> 📅 **最后核验日期**：`2026-12-17` ｜ 🎯 **难度**：完全零基础  
> ⏱️ **这一章学完你能做到**：能找到电脑里的任何文件、装好必备软件、学会用 Git 给文件做“存档后悔药”。

::: tip 辅助视频（可选）
- Windows 文件和装软件入门：[B 站 BV11Q8jz2EAz](https://www.bilibili.com/video/BV11Q8jz2EAz/)（只看“文件管理、软件安装、压缩解压”就行）
- 给电脑装个“后悔药”（Git 入门）：[B 站 BV1LwHv6LEYz](https://www.bilibili.com/video/BV1LwHv6LEYz/)（只看怎么“存档”和“撤回”）
:::

---

## 一、先认识 4 个常见词（不用死背）

1. **文件夹地址（路径）**：就像快递收货地址，比如 `D:\ai-study`。后面你要告诉 AI “只帮我整理这个文件夹里的东西”，才不会把桌面其他文件弄乱。
2. **文件后缀名**：文件名最后一个点后面的几个字母（比如 `.txt` 是记事本、`.pdf` 是文档、`.exe` 是 Windows 安装包、`.dmg` 是苹果电脑安装包）。
3. **黑框 / 命令窗口（终端）**：平时我们用鼠标点图标指挥电脑；在这里是用打字发指令来指挥电脑。Windows 上叫 **PowerShell**，苹果电脑上叫 **终端（Terminal）**。
4. **存档工具（Git）**：你可以把它当成游戏里的**“一键存档 + 读档后悔药”**。让 AI 干活前先存个档，万一 AI 改乱了，一秒恢复原样。

---

## 二、Windows 和苹果电脑（MacBook）有啥区别？

| 日常操作 | Windows 电脑 | MacBook（苹果电脑） |
| :--- | :--- | :--- |
| **找文件的地方** | 我的电脑 / 资源管理器（按 `Win + E`） | 访达 Finder（按 `Cmd + 空格` 搜 Finder） |
| **让文件显示后缀名** | 文件夹顶部点「查看 → 显示 → 文件扩展名」 | 访达顶部菜单「设置 → 高级 → 显示所有文件扩展名」 |
| **复制文件夹地址** | 右键文件夹 → 点「复制文件地址」 | 右键文件夹 → 按住 `Option` 键 → 点「拷贝为路径名称」 |
| **安装包格式** | `.exe` 或 `.msi`（一般选 `x64` 或 `amd64`） | `.dmg`（M1~M4 芯片选 `arm64`，老款选 `Intel`） |
| **打开打字黑框** | 开始菜单搜 `PowerShell` | 按 `Cmd + 空格` 搜 `Terminal`（终端） |
| **复制 / 粘贴** | `Ctrl + C` / `Ctrl + V` | `Cmd + C` / `Cmd + V` |

---

## 三、跟着做：4 步把电脑准备好

### 第 1 步：建一个专门给 AI 用的空文件夹
- **Windows**：打开 `D:` 盘（或者文档里），右键新建文件夹，起名叫 **`ai-study`**（建议纯英文、别带空格）。
- **MacBook**：打开访达，在个人目录里新建一个文件夹，也叫 **`ai-study`**。

### 第 2 步：装好看文档/代码软件（推荐 VS Code）
比系统记事本好用很多，以后看 AI 写的东西非常清楚：
- 官网下载：<https://code.visualstudio.com/>（点蓝色大按钮下载安装即可）。

### 第 3 步：装上“后悔药”（Git）
- **Windows**：打开 <https://git-scm.com/download/win> 下载安装，一路点 Next；或在 PowerShell 里运行 `winget install --id Git.Git -e --source winget`。
- **MacBook**：打开「终端」，敲 `git --version` 按回车，弹窗问要不要装工具时点「安装」即可。

装好后在黑框里敲下面两行（把引号里的字换成你自己的名字和邮箱）：

```bash
git config --global user.name "你的英文昵称"
git config --global user.email "your-email@example.com"
```

### 第 4 步：Node.js 与 Python（按需安装）
如果你直接用 **Codex 桌面端应用**，这一步可以先略过；等后面要用命令行工具（Codex CLI / Claude Code）或接 MCP 时，再按这里安装即可：
👉 **[Node.js 与 Python 一键安装指南](/guide/prerequisites)**

---

## 四、检查有没有配好

```bash
git --version                  # 蹦出 git version 2.xx 就对了
```

准备好之后，直接去 **[极速上手教程](/quickstart)** 或 **[02 AI 基础认知](/learn/02-ai-basics)**。
