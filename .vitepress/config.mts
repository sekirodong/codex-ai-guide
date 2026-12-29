import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Codex & AI 极速上手',
  description: '零基础轻松上手最新 AI 模型（Codex 桌面端 + CC Switch + AstrlinkAI），附进阶教程与多工具部署手册',
  lang: 'zh-CN',
  base: '/codex-ai-guide/',

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '极速上手', link: '/quickstart' },
      { text: 'CC Switch', link: '/cc-switch/' },
      {
        text: '进阶与更多',
        items: [
          { text: 'Codex 实用技巧', link: '/learn/03-codex-practice' },
          { text: 'CC Switch 统一管理', link: '/cc-switch/' },
          { text: '电脑与环境基础（Win & Mac）', link: '/learn/01-environment' },
          { text: 'AI 认知与省钱路线', link: '/learn/02-ai-basics' },
          { text: 'Skills / MCP / RAG', link: '/learn/04-skills-mcp-rag' },
          { text: 'Agent 与个人助手', link: '/learn/06-personal-assistant' },
          { text: '多工具手册（Claude Code / OpenClaw / Hermes）', link: '/guide/ai-cli-commands' },
          { text: '精选 B 站视频', link: '/resources/bilibili-videos' },
          { text: '常见问题 FAQ', link: '/faq/' },
        ],
      },
    ],

    sidebar: {
      '/quickstart': [
        {
          text: '新手必看',
          items: [
            { text: '5 步极速上手（主教程）', link: '/quickstart' },
            { text: 'SMS 接码平台与账号验证', link: '/resources/sms-and-account-safety' },
            { text: 'CC Switch 下载与说明', link: '/cc-switch/' },
            { text: 'Codex 实用技巧', link: '/learn/03-codex-practice' },
            { text: '常见问题 FAQ', link: '/faq/' },
          ],
        },
      ],
      '/learn/': [
        {
          text: '快速入口',
          items: [
            { text: '⚡ 极速上手（推荐新手先看）', link: '/quickstart' },
          ],
        },
        {
          text: '系统进阶教程（按需阅读）',
          items: [
            { text: '01 电脑与环境基础', link: '/learn/01-environment' },
            { text: '02 AI 认知与省钱路线', link: '/learn/02-ai-basics' },
            { text: '03 Codex 实用技巧', link: '/learn/03-codex-practice' },
            { text: '04 Skills / MCP / RAG', link: '/learn/04-skills-mcp-rag' },
            { text: '05 Agent 与自动化', link: '/learn/05-agent-automation' },
            { text: '06 个人 AI 助手实战', link: '/learn/06-personal-assistant' },
          ],
        },
      ],
      '/resources/': [
        {
          text: '资料索引',
          items: [
            { text: '精选 B 站视频', link: '/resources/bilibili-videos' },
            { text: '可借鉴开源项目', link: '/resources/open-source-projects' },
            { text: '账号验证与接码风险', link: '/resources/sms-and-account-safety' },
          ],
        },
      ],
      '/faq/': [
        {
          text: '排错与求助',
          items: [
            { text: '⚡ 极速上手', link: '/quickstart' },
            { text: '常见问题 FAQ', link: '/faq/' },
          ],
        },
      ],
      '/guide/': [
        {
          text: '常用准备',
          items: [
            { text: '⚡ 极速上手', link: '/quickstart' },
            { text: 'Node.js / Python 环境安装', link: '/guide/prerequisites' },
            { text: 'AI CLI 命令与中转指南', link: '/guide/ai-cli-commands' },
          ],
        },
        {
          text: '多工具手册',
          items: [
            { text: 'OpenAI Codex CLI', link: '/codex/' },
            { text: 'Claude Code', link: '/claude-code/' },
            { text: 'CC Switch 统一管理', link: '/cc-switch/' },
            { text: 'OpenClaw', link: '/openclaw/' },
            { text: 'Hermes Agent', link: '/hermes/' },
          ],
        },
      ],
      '/claude-code/': [
        {
          text: 'Claude Code',
          items: [
            { text: '简介', link: '/claude-code/' },
            { text: '快速上手（Datawhale）', link: '/claude-code/quickstart' },
            { text: '多系统安装指南', link: '/claude-code/windows-install' },
            { text: 'Cursor 集成', link: '/claude-code/cursor-integration' },
          ],
        },
      ],
      '/codex/': [
        {
          text: 'OpenAI Codex CLI',
          items: [
            { text: '⚡ 极速上手（桌面端）', link: '/quickstart' },
            { text: '简介', link: '/codex/' },
            { text: '官方快速启动', link: '/codex/quickstart' },
            { text: '多系统安装教程', link: '/codex/multi-system-install' },
            { text: 'AWS Agent 编排', link: '/codex/aws-orchestrator' },
          ],
        },
      ],
      '/openclaw/': [
        {
          text: 'OpenClaw',
          items: [
            { text: '部署指南', link: '/openclaw/' },
          ],
        },
      ],
      '/hermes/': [
        {
          text: 'Hermes Agent',
          items: [
            { text: '部署指南', link: '/hermes/' },
          ],
        },
      ],
      '/cc-switch/': [
        {
          text: 'CC Switch',
          items: [
            { text: '⚡ 返回极速上手', link: '/quickstart' },
            { text: '简介与下载', link: '/cc-switch/' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/sekirodong/codex-ai-guide' },
    ],

    footer: {
      message: 'Codex & AI 极速上手指南',
      copyright: 'Copyright © 2026 sekirodong',
    },

    search: {
      provider: 'local',
    },
  },
})
