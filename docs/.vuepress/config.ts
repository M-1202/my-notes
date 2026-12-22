import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { plumeTheme } from 'vuepress-theme-plume'

export default defineUserConfig({
  lang: 'zh-CN',
  title: '沐末的笔记',
  description: '记录 AI 辅助开发的实践、问题和可复用的提示词。',
  base: '/my-notes/',
  head: [['link', { rel: 'icon', href: '/my-notes/mark.svg' }]],
  bundler: viteBundler(),
  theme: plumeTheme({
    logo: '/mark.svg',
    repo: 'M-1202/my-notes',
    search: { provider: 'local' },
    markdown: { math: { type: 'mathjax' } }, navbar: [
      { text: '首页', link: '/' },
      { text: 'AI 笔记', link: '/ai/codex/' },
      { text: '提示词', link: '/ai/prompts/' },
    ],
    collections: [
      { type: 'doc', dir: 'AI', title: 'AI', linkPrefix: '/ai/', sidebar: 'auto', autoFrontmatter: false },
    ],
  }),
})
