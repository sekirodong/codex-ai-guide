# 01 环境准备（Windows 主线 & MacBook 对照）

> 📅 **最后核验日期**：`2026-12-17` ｜ 🎯 **难度等级**：入门（完全零基础可跟随）  
> ⏱️ **阶段目标**：能够找到任意文件和文件夹、安全安装必要软件、理解终端与 Git 基础、搞懂系统代理并完成基础环境检查。

::: tip 本课配套辅助视频（可选）
- Windows 文件、路径与软件安装：[B 站 BV11Q8jz2EAz](https://www.bilibili.com/video/BV11Q8jz2EAz/)（只看文件管理、软件安装和压缩解压即可）
- Git + GitHub 入门：[B 站 BV1LwHv6LEYz](https://www.bilibili.com/video/BV1LwHv6LEYz/)（重点看提交、查看修改和回退）
:::

---

## 一、认识概念：电脑里最常用的 5 个基础词

不要被技术名词吓到，先把这 5 个词用大白话记住：

| 术语 | 大白话解释 | 为什么后面要用它 |
| :--- | :--- | :--- |
| **路径（Path）** | 文件在电脑里的“门牌号”，例如 Windows 的 `D:\ai-workspace\demo` 或 Mac 的 `/Users/你的名字/ai-workspace/demo` | 告诉 AI 要帮你处理哪个文件夹，避免改错别的文件 |
| **文件扩展名** | 文件名最后一个点后面的字母（如 `.txt`、`.md`、`.pdf`、`.exe`、`.dmg`），决定它是什么类型的文件 | 识别文档、安装包和配置文件，防止点错未知程序 |
| **终端 / 命令行** | 用打字而不是点鼠标来指挥电脑的窗口（Windows 叫 **PowerShell**，MacBook 叫 **终端 / Terminal**） | 安装和运行 Codex、查看环境版本、用 Git 存档 |
| **Git** | 电脑本地的“无限次存档与后悔药”工具 | 让 AI 改文件前先存个档，改坏了一键退回原样 |
| **系统代理（FlClash）** | 帮电脑把访问海外网站/API 的网络请求转发到合适线路的工具 | 顺畅访问 GitHub、下载依赖包及调用海外大模型 API |

---

## 二、Windows 与 MacBook 操作差异速查表

如果你用的是 **MacBook（macOS）**，整体学习路线与 Windows **差别很小**，主要区别只在下面这几处日常操作：

| 操作场景 | Windows 10/11 | MacBook（macOS） |
| :--- | :--- | :--- |
| **文件管理器** | 资源管理器（快捷键 `Win + E`） | 访达 Finder（快捷键 `Cmd + Space` 搜 Finder） |
| **显示文件扩展名** | 资源管理器顶部「查看 → 显示 → 文件扩展名」 | 访达菜单「设置 → 高级 → 显示所有文件扩展名」 |
| **复制文件夹路径** | 选中文件夹 → 右键「复制文件地址」（或 `Ctrl+Shift+C`） | 选中文件夹 → 右键按住 `Option` 键 →「将...拷贝为路径名称」 |
| **软件安装包格式** | `.exe` / `.msi`（注意选 `x64 / amd64`） | `.dmg` / `.pkg`（M1~M4 芯片选 `arm64 / Apple Silicon`，老款 Intel 选 `x64 / Intel`） |
| **自带命令行工具** | **PowerShell**（开始菜单搜索 `PowerShell`） | **终端 Terminal**（`Cmd + Space` 搜索 `Terminal`） |
| **复制 / 粘贴快捷键** | `Ctrl + C` / `Ctrl + V` | `Cmd + C` / `Cmd + V` |
| **推荐包管理器** | `winget`（系统自带） | `Homebrew`（官网一行命令安装） |

---

## 三、跟着操作：五步配齐基础环境

### 第 1 步：建一个专属的 AI 练习文件夹（先用鼠标）
为了不把桌面或个人重要资料弄乱，先建一个干净的练习目录：
- **Windows**：打开 `D:` 盘（或文档目录），右键「新建 → 文件夹」，命名为 `ai-study`（**尽量用英文和短横线，不要带空格或中文**，能避开大量工具报错）。
- **MacBook**：打开访达进入个人主目录（`/Users/你的用户名`），新建文件夹 `ai-study`。

### 第 2 步：安装浏览器与代码/文本编辑器
1. **现代浏览器**：确保安装最新版 Chrome 或 Edge（用于登录平台、看文档、管理控制台）。
2. **编辑器（推荐 VS Code）**：用来清晰查看 Markdown 文档、代码和 AI 修改前后的差异。
   - 官网：<https://code.visualstudio.com/>（Windows 选 User Installer x64；MacBook 选 Apple Silicon 或 Universal）。

### 第 3 步：配置网络代理（FlClash）
先理解最关键的一条常识：
- **FlClash 是“代理客户端软件”**，它本身不提供节点或流量；
- **订阅链接（代理服务）** 由第三方服务商提供，属于**敏感凭证，绝对不要公开分享或发到群里/GitHub**；
- 代理只改变网络连接路径，不代表某个 AI 平台一定在该地区开放服务或免除手机号验证。

👉 详细图文安装、Windows / MacBook（macOS）配置、TUN 模式与网络排错，请直接按本仓库专门维护的教程操作：
- **[进入：FlClash 网络代理配置指南（含 Win / Mac / Linux / Android）](/guide/proxy)**

### 第 4 步：安装 Git（你的安全后悔药）
- **Windows**：
  - 图形化方式：访问 <https://git-scm.com/download/win> 下载安装包，一路点 `Next`（默认选项即可）。
  - 或在 PowerShell 执行：`winget install --id Git.Git -e --source winget`
- **MacBook**：
  - 打开“终端（Terminal）”，输入 `git --version`，如果系统提示安装“命令行开发者工具（Xcode Command Line Tools）”，点“安装”等待完成即可。

安装完成后，在终端执行下面两行（把引号里换成你自己的昵称和邮箱，用于记录是谁做的修改）：

```bash
git config --global user.name "你的英文昵称"
git config --global user.email "your-email@example.com"
```

### 第 5 步：安装 Node.js（运行 Codex 必备）与 Python（后续实验备用）
👉 本仓库已有完整的三平台安装指南（推荐 Windows 用 `nvm-windows` 或 `winget`，MacBook 用 `Homebrew + nvm`）：
- **[进入：Node.js / npm / Python 环境准备指南](/guide/prerequisites)**

::: warning 命令执行安全守则
- 复制网上的命令前，先看懂它在做什么；**不要默认以管理员身份乱跑未知脚本**。
- 涉及删除（`rm`、`Remove-Item`）、覆盖或上传的命令，执行前务必先确认当前所在目录。
:::

---

## 四、独立实践：在终端里做一次“路径切换 + Git 存档”

打开你的终端（Windows 打开 PowerShell，MacBook 打开 Terminal），把下面的命令逐行敲一遍，感受一下命令行：

```bash
# 1. 进入刚刚建好的练习文件夹（Windows 示例，Mac 请换成 cd ~/ai-study）
cd D:\ai-study

# 2. 查看当前所在位置（确认没有跑错目录）
pwd

# 3. 创建一个新文件夹并进去
mkdir first-check
cd first-check

# 4. 初始化 Git 仓库（给这个文件夹开启“存档功能”）
git init
```

---

## 五、检查结果（阶段验收清单）

在终端依次运行以下 4 条检查命令，把结果和验收标准逐项核对：

```bash
git --version        # 应输出类似 git version 2.xx.x
node --version       # 应输出 v22.x.x 或更高（Codex CLI 要求 Node 22+）
npm --version        # 应输出类似 10.x.x
curl -I https://github.com   # 应返回 HTTP/1.1 200 或 HTTP/2 200（说明网络与代理通畅）
```

满足以下全部 4 条，即通过第一阶段验收：
- [ ] 能用鼠标和终端准确找到自己的 `ai-study` 文件夹路径，并已开启“显示文件扩展名”。
- [ ] `git --version`、`node --version`（≥ 22）、`npm --version` 均正常返回版本号。
- [ ] FlClash 能正常开关系统代理或 TUN 模式，`curl -I https://github.com` 连通正常。
- [ ] 清楚知道：代理订阅链接属于敏感凭证，不能发给别人或提交到 GitHub。

遇到报错？先看 [8 大阶段常见问题 FAQ（安装与网络篇）](/faq/)。  
全部通过后，进入下一阶段 👉 **[02 AI 基础认知与资源选择](/learn/02-ai-basics)**。
