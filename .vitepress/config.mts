import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Personal AI Empowerment Guide',
  description: '从电脑零基础到使用 Codex 与搭建个人 AI 助手的中文开源实战教程，整合 Claude Code、Codex CLI、OpenClaw、Hermes 与 CC Switch 部署指南',
  lang: 'zh-CN',
  // GitHub Pages 部署路径（与仓库名 codex-ai-guide 保持一致）
  base: '/codex-ai-guide/',

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      {
        text: '六阶段教程',
        items: [
          { text: '01 环境准备（Win & Mac）', link: '/learn/01-environment' },
          { text: '02 AI 认知与资源选择', link: '/learn/02-ai-basics' },
          { text: '03 Codex 入门与实战', link: '/learn/03-codex-practice' },
          { text: '04 Skills / MCP / RAG', link: '/learn/04-skills-mcp-rag' },
          { text: '05 Agent 与自动化', link: '/learn/05-agent-automation' },
          { text: '06 个人 AI 助手', link: '/learn/06-personal-assistant' },
        ],
      },
      {
        text: '环境与代理',
        items: [
          { text: 'Node.js / Python / Git 环境', link: '/guide/prerequisites' },
          { text: 'FlClash 网络代理配置', link: '/guide/proxy' },
          { text: 'AI CLI 命令与 Token 中转', link: '/guide/ai-cli-commands' },
        ],
      },
      {
        text: '多工具手册',
        items: [
          { text: 'OpenAI Codex CLI', link: '/codex/' },
          { text: 'Claude Code', link: '/claude-code/' },
          { text: 'CC Switch 统一管理', link: '/cc-switch/' },
          { text: 'OpenClaw 个人助手', link: '/openclaw/' },
          { text: 'Hermes Agent', link: '/hermes/' },
        ],
      },
      {
        text: '资源与 FAQ',
        items: [
          { text: '精选 B 站视频（≤10）', link: '/resources/bilibili-videos' },
          { text: '可借鉴开源项目', link: '/resources/open-source-projects' },
          { text: '账号验证与接码风险', link: '/resources/sms-and-account-safety' },
          { text: '常见问题 FAQ 与求助', link: '/faq/' },
        ],
      },
    ],

    sidebar: {
      '/learn/': [
        {
          text: '六阶段学习主线',
          items: [
            { text: '01 环境准备（Win & Mac）', link: '/learn/01-environment' },
            { text: '02 AI 基础认知与资源选择', link: '/learn/02-ai-basics' },
            { text: '03 Codex 入门与实战', link: '/learn/03-codex-practice' },
            { text: '04 扩展能力：Skills / MCP / RAG', link: '/learn/04-skills-mcp-rag' },
            { text: '05 Agent 与自动化', link: '/learn/05-agent-automation' },
            { text: '06 个人 AI 助手实战', link: '/learn/06-personal-assistant' },
          ],
        },
        {
          text: '常用配套手册',
          items: [
            { text: 'Node / Python 环境安装', link: '/guide/prerequisites' },
            { text: 'FlClash 网络代理配置', link: '/guide/proxy' },
            { text: '精选 B 站视频', link: '/resources/bilibili-videos' },
            { text: '常见问题 FAQ', link: '/faq/' },
          ],
        },
      ],
      '/resources/': [
        {
          text: '资料索引与研究',
          items: [
            { text: '精选 B 站视频（≤10 个）', link: '/resources/bilibili-videos' },
            { text: '可借鉴开源项目拆解', link: '/resources/open-source-projects' },
            { text: '账号验证与 SMS 接码风险', link: '/resources/sms-and-account-safety' },
          ],
        },
        {
          text: '返回主线',
          items: [
            { text: '01 环境准备', link: '/learn/01-environment' },
            { text: '02 AI 基础认知', link: '/learn/02-ai-basics' },
            { text: '常见问题 FAQ', link: '/faq/' },
          ],
        },
      ],
      '/faq/': [
        {
          text: '排错与安全',
          items: [
            { text: '8 大阶段 FAQ 与求助指南', link: '/faq/' },
          ],
        },
        {
          text: '六阶段主线',
          items: [
            { text: '01 环境准备', link: '/learn/01-environment' },
            { text: '02 AI 基础认知', link: '/learn/02-ai-basics' },
            { text: '03 Codex 实战', link: '/learn/03-codex-practice' },
            { text: '04 Skills / MCP / RAG', link: '/learn/04-skills-mcp-rag' },
            { text: '05 Agent 与自动化', link: '/learn/05-agent-automation' },
            { text: '06 个人 AI 助手', link: '/learn/06-personal-assistant' },
          ],
        },
      ],
      '/guide/': [
        {
          text: '环境与网络准备',
          items: [
            { text: '01 环境准备总览（零基础）', link: '/learn/01-environment' },
            { text: 'Node.js / npm / pip / uv 安装', link: '/guide/prerequisites' },
            { text: 'FlClash 网络代理配置', link: '/guide/proxy' },
            { text: 'AI CLI 命令速查与 Token 中转', link: '/guide/ai-cli-commands' },
          ],
        },
        {
          text: '多工具部署手册',
          items: [
            { text: 'OpenAI Codex CLI', link: '/codex/' },
            { text: 'Claude Code', link: '/claude-code/' },
            { text: 'OpenClaw', link: '/openclaw/' },
            { text: 'Hermes Agent', link: '/hermes/' },
            { text: 'CC Switch 统一管理', link: '/cc-switch/' },
          ],
        },
      ],
      '/claude-code/': [
        {
          text: '前置准备',
          items: [
            { text: '01 环境准备（零基础）', link: '/learn/01-environment' },
            { text: 'Node.js / npm 安装', link: '/guide/prerequisites' },
            { text: 'FlClash 网络代理', link: '/guide/proxy' },
          ],
        },
        {
          text: 'Claude Code',
          items: [
            { text: '简介', link: '/claude-code/' },
            { text: '快速上手（Datawhale）', link: '/claude-code/quickstart' },
            { text: '多系统安装指南', link: '/claude-code/windows-install' },
            { text: 'Cursor 集成', link: '/claude-code/cursor-integration' },
          ],
        },
        {
          text: '配套工具',
          items: [
            { text: 'AI CLI 命令速查', link: '/guide/ai-cli-commands' },
            { text: 'CC Switch 统一管理', link: '/cc-switch/' },
          ],
        },
      ],
      '/codex/': [
        {
          text: '前置准备与主线',
          items: [
            { text: '03 Codex 零基础实战（主线）', link: '/learn/03-codex-practice' },
            { text: 'Node.js / npm 安装', link: '/guide/prerequisites' },
            { text: 'FlClash 网络代理', link: '/guide/proxy' },
          ],
        },
        {
          text: 'OpenAI Codex CLI 参考',
          items: [
            { text: '简介', link: '/codex/' },
            { text: '官方快速启动', link: '/codex/quickstart' },
            { text: '多系统安装教程', link: '/codex/multi-system-install' },
            { text: 'AWS Agent 编排（进阶）', link: '/codex/aws-orchestrator' },
          ],
        },
        {
          text: '配套工具',
          items: [
            { text: 'AI CLI 命令速查', link: '/guide/ai-cli-commands' },
            { text: 'CC Switch 统一管理', link: '/cc-switch/' },
          ],
        },
      ],
      '/openclaw/': [
        {
          text: '前置准备',
          items: [
            { text: 'Node.js 22+ 环境准备', link: '/guide/prerequisites' },
            { text: 'FlClash 网络代理', link: '/guide/proxy' },
          ],
        },
        {
          text: 'OpenClaw',
          items: [
            { text: '部署指南', link: '/openclaw/' },
          ],
        },
        {
          text: '相关阅读',
          items: [
            { text: '06 个人 AI 助手实战', link: '/learn/06-personal-assistant' },
            { text: 'Hermes Agent', link: '/hermes/' },
            { text: 'CC Switch 统一管理', link: '/cc-switch/' },
          ],
        },
      ],
      '/hermes/': [
        {
          text: '前置准备',
          items: [
            { text: 'Python / pip / uv 环境准备', link: '/guide/prerequisites' },
            { text: 'FlClash 网络代理', link: '/guide/proxy' },
          ],
        },
        {
          text: 'Hermes Agent',
          items: [
            { text: '部署指南', link: '/hermes/' },
          ],
        },
        {
          text: '相关阅读',
          items: [
            { text: '06 个人 AI 助手实战', link: '/learn/06-personal-assistant' },
            { text: 'OpenClaw', link: '/openclaw/' },
            { text: 'CC Switch 统一管理', link: '/cc-switch/' },
          ],
        },
      ],
      '/cc-switch/': [
        {
          text: 'CC Switch',
          items: [
            { text: '简介与下载', link: '/cc-switch/' },
          ],
        },
        {
          text: '管理的工具',
          items: [
            { text: 'OpenAI Codex CLI', link: '/codex/' },
            { text: 'Claude Code', link: '/claude-code/' },
            { text: 'OpenClaw', link: '/openclaw/' },
            { text: 'Hermes Agent', link: '/hermes/' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/sekirodong/codex-ai-guide' },
    ],

    footer: {
      message: 'Personal AI Empowerment Guide · 开源图文实战教程（资料核验日期：2026-12-17）',
      copyright: 'Copyright © 2026 sekirodong',
    },

    search: {
      provider: 'local',
    },
  },
})
