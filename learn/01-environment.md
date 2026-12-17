# 01 环境准备（Windows & MacBook 零基础版）

> 📅 **最后核验日期**：`2026-12-17` ｜ 🎯 **难度**：完全零基础  
> ⏱️ **这一章学完你能做到**：能找到电脑里的任何文件、装好必备软件、配好上网工具（FlClash）、并且把电脑调成随时能运行 AI 的状态。

::: tip 觉得看字累？可以先看这两个辅助视频（只看指定几集就行）
- Windows 文件和装软件入门：[B 站 BV11Q8jz2EAz](https://www.bilibili.com/video/BV11Q8jz2EAz/)（只看“文件管理、软件安装、压缩解压”就行）
- 给电脑装个“后悔药”（Git 入门）：[B 站 BV1LwHv6LEYz](https://www.bilibili.com/video/BV1LwHv6LEYz/)（只看怎么“存档”和“撤回”）
:::

---

## 一、先认识 5 个常见词（不用死背）

后面教程里偶尔会提到这 5 个词，先有个印象就行：

1. **文件夹地址（路径）**：就像快递收货地址，比如 `D:\ai-study`。后面你要告诉 AI “只帮我整理这个文件夹里的东西”，才不会把桌面其他文件弄乱。
2. **文件后缀名**：文件名最后一个点后面的几个字母（比如 `.txt` 是记事本、`.pdf` 是文档、`.exe` 是 Windows 安装包、`.dmg` 是苹果电脑安装包）。
3. **黑框 / 命令窗口（终端）**：平时我们用鼠标点图标指挥电脑；在这里是用**打字发指令**来指挥电脑。Windows 上叫 **PowerShell**，苹果电脑上叫 **终端（Terminal）**。
4. **存档工具（Git）**：你可以把它当成游戏里的**“一键存档 + 读档后悔药”**。让 AI 干活前先存个档，万一 AI 改乱了，一秒恢复原样。
5. **上网转发软件（FlClash）**：平时访问国外网站或 AI 接口会打不开，需要一个本地“转发开关”帮你把网络接通。

---

## 二、Windows 和苹果电脑（MacBook）有啥区别？

MacBook 用户放心跟着学，**步骤几乎一样**，只有下面几个顺手习惯不同：

| 日常操作 | Windows 电脑 | MacBook（苹果电脑） |
| :--- | :--- | :--- |
| **找文件的地方** | 我的电脑 / 资源管理器（按 `Win + E`） | 访达 Finder（按 `Cmd + 空格` 搜 Finder） |
| **让文件显示后缀名** | 文件夹顶部点「查看 → 显示 → 文件扩展名」 | 访达顶部菜单「设置 → 高级 → 显示所有文件扩展名」 |
| **复制文件夹地址** | 右键文件夹 → 点「复制文件地址」 | 右键文件夹 → 按住 `Option` 键 → 点「拷贝为路径名称」 |
| **安装包格式** | `.exe` 或 `.msi`（一般选 `x64` 或 `amd64`） | `.dmg`（M1~M4 芯片选 `arm64`，老款选 `Intel`） |
| **打开打字黑框** | 开始菜单搜 `PowerShell` | 按 `Cmd + 空格` 搜 `Terminal`（终端） |
| **复制 / 粘贴** | `Ctrl + C` / `Ctrl + V` | `Cmd + C` / `Cmd + V` |

---

## 三、跟着做：5 步把电脑准备好

### 第 1 步：建一个专门给 AI 用的空文件夹
为了不碰坏你原来的工作照片和文档，先建一个“练习区”：
- **Windows**：打开 `D:` 盘（或者文档里），右键新建文件夹，起名叫 **`ai-study`**（建议纯英文、别带空格，电脑最不容易报错）。
- **MacBook**：打开访达，在个人目录里新建一个文件夹，也叫 **`ai-study`**。

### 第 2 步：装好浏览器和看文档软件
1. **浏览器**：用电脑自带的 **Edge**，或者装一个 **Chrome**（后面登录账号、找官网都顺手）。
2. **看文档/代码软件（推荐 VS Code）**：比系统记事本好用很多，以后看 AI 写的东西非常清楚。
   - 官网下载：<https://code.visualstudio.com/>（直接点蓝色大按钮下载安装即可）。

### 第 3 步：配好上网工具（FlClash + 常见机场）

先记住最关键的一点：**FlClash 只是一个“空壳软件”（好比电视机），真正提供网线和节点的是“机场订阅”（好比有线电视信号）。** 两样配齐就能顺畅访问海外 AI 服务。

#### 1. 下载 FlClash 软件（开源免费）
- **FlClash 官方仓库**：<https://github.com/chen08209/FlClash>
- **最新版下载地址**：<https://github.com/chen08209/FlClash/releases>
  - Windows 选 `FlClash-x.x.x-windows-amd64-setup.exe`（双击一路下一步）
  - MacBook M 芯片选 `FlClash-x.x.x-macos-arm64.dmg`（老款 Intel 选 `amd64.dmg`）

#### 2. 常见机场参考（支持一键导入 FlClash）
下面这几家是常用的、支持 Clash 订阅格式的机场，按预算选一个即可（更多套餐细节见 [FlClash 完整图文与机场指南](/guide/proxy#机场推荐)）：

| 机场名称 | 价格参考 | 特点与适合人群 | 常见官网 / 查找方式 |
| :--- | :--- | :--- | :--- |
| **ikuuu** | 注册免费送 50GB/月；付费约 ¥12/月起 | 门槛最低，零预算新手入门测试首选 | [ikuuu.win](https://ikuuu.win) · [ikuuu.one](https://ikuuu.one) · [ikuuu.art](https://ikuuu.art) |
| **唯兔云（WeiTuYun）** | ¥6/月起 | 性价比高、专线延迟低，不限设备数 | [weituyun.com](https://weituyun.com) |
| **极连云（JilianYun）** | ¥96/年起（约 ¥8/月） | 全专线，速度快，适合日常高频用 AI | [jilianyun.cc](https://jilianyun.cc) · [jilianyun.top](https://jilianyun.top) |
| **花云（FlowerCloud）** | ¥15/月起 | 综合稳定，适合长期日常使用 | [hushicha.org](https://hushicha.org) |
| **速云梯（Suyunti）** | ¥19/月起 | 老牌稳定，晚高峰表现不错 | [suyunti.com](https://suyunti.com) · [suyunti.net](https://suyunti.net) |

::: tip 网址打不开怎么办？用 Edge 浏览器直接搜！
机场的网址经常会换，如果上面某个链接直接点不开，**打开 Windows 自带的 Edge 浏览器（默认必应搜索）**，直接搜索：
- `ikuuu 最新官网` / `速云梯 官网` / `极连云 最新地址` / `唯兔云 官网`

通常第一页就能找到最新可用入口（**小提醒**：认准正规发布页，注册完顺手收藏它的防失联地址或电报群，别随便下载来路不明的 `.exe` 假安装包）。
:::

#### 3. 30 秒配好 FlClash（详细截图步骤点下面链接）
1. 在机场网站注册登录后，点**“复制 Clash 订阅链接”**（⚠️ **这个链接就像你的门禁卡，千万别发给别人或截图发网上**）。
2. 打开 FlClash → 点左侧「配置」→ 点右上角「+」→ 选「URL」→ 粘贴链接保存并点「激活」。
3. 点左侧「代理」挑一个香港/日本/新加坡节点 → 点「设置」打开 **系统代理**（建议同时右键以管理员身份打开 **TUN 模式**，这样黑框里的命令也能自动联网）。

👉 完整四平台（Windows / Mac / Linux / 安卓）图文步骤与排错看这里：**[FlClash 网络代理详细教程](/guide/proxy)**

### 第 4 步：装上“后悔药”（Git）
- **Windows**：打开 <https://git-scm.com/download/win> 下载安装，一路点 Next 就行；或者在 PowerShell 黑框里粘贴：`winget install --id Git.Git -e --source winget`
- **MacBook**：打开「终端」，敲 `git --version` 按回车，弹窗问要不要装工具时点「安装」即可。

装好后在黑框里敲下面两行（把引号里的字换成你自己的名字和邮箱，方便记录是谁存的档）：

```bash
git config --global user.name "你的英文昵称"
git config --global user.email "your-email@example.com"
```

### 第 5 步：装好运行底座（Node.js，装命令行工具 / MCP 时用到）
如果你在第 3 关直接装 **Codex 桌面端应用**，这一步可以先略过；等后面要用命令行版 Codex CLI、Claude Code 或接 MCP 工具时，再回来装 Node.js（要求 22 以上版本）即可。
👉 按你的电脑系统照抄这里的几行命令就行：**[Node.js 与 Python 一键安装指南](/guide/prerequisites)**

::: warning 一条安全底线
网上看到不认识的命令，别闭着眼睛乱复制运行；尤其是带“删除”或“管理员权限”的命令，一定要先看懂它是干嘛的。
:::

---

## 四、自己动手试一下（1 分钟体验黑框）

打开你的黑框（Windows 打开 PowerShell，MacBook 打开 终端），一行一行敲进去按回车：

```bash
# 1. 走进刚才建好的练习文件夹（Mac 电脑请改成 cd ~/ai-study）
cd D:\ai-study

# 2. 看看自己现在站哪儿了（防止跑错地方）
pwd

# 3. 建一个测试小文件夹并走进去
mkdir first-check
cd first-check

# 4. 给这个文件夹打开“存档功能”
git init
```

---

## 五、检查有没有配好（全部打勾就能进下一关）

把下面 4 行命令依次敲进黑框，看看是不是都能正常蹦出字：

```bash
git --version                  # 蹦出 git version 2.xx 就对了
node --version                 # 蹦出 v22.x.x 或更高就对了
npm --version                  # 蹦出 10.x.x 就对了
curl -I https://github.com     # 看到 200 就说明网络和 FlClash 通了！
```

- [ ] 我能在电脑里找到 `ai-study` 文件夹，并且能看到文件后缀名。
- [ ] 上面 4 行检查命令全部正常通过。
- [ ] 我已经装好 FlClash，知道网址打不开可以用 Edge 搜，也记住**绝不泄露订阅链接**。

卡住了？去查 [安装与网络常见问题 FAQ](/faq/)。  
全部打勾 👉 进入第二关 **[02 AI 基础认知与省钱路线](/learn/02-ai-basics)**。
