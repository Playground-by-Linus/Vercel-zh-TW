/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：环境变量
 * path: src/dict/env.js
 * version: 0.45.18
 *
 * 覆盖项目设置 · 环境变量页：页面说明与详情链接、项目 / 共享页签、类型 / 环境 / 编辑者 /
 * 变量 / 排序筛选器、空态标题与说明、系统环境变量开关。
 * project.js 与 project-settings.js 均已满 200 行上限，故另立本模块。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 页面说明与页签 ──
    'Link Shared Variable': { 'zh-CN': '关联共享变量', 'zh-TW': '關聯共用變數' },
    'Store API keys, tokens, and config securely.': {
      'zh-CN': '安全地存储 API 密钥、令牌与配置。',
      'zh-TW': '安全地儲存 API 金鑰、權杖與設定。',
    },
    'Learn more about environment variables': {
      'zh-CN': '了解环境变量详情',
      'zh-TW': '進一步瞭解環境變數',
    },
    'Shared': { 'zh-CN': '共享', 'zh-TW': '共用' },

    // ── 筛选器 ──
    // 注：All Types / Last Updated 已有 'All types'（site.js）与 'Last updated'（common.js）
    // 小写变体覆盖，查询大小写不敏感，故此处不重复登记。
    'All Editors': { 'zh-CN': '所有编辑者', 'zh-TW': '所有編輯者' },
    'All Variables': { 'zh-CN': '所有变量', 'zh-TW': '所有變數' },

    // ── 空态 ──
    'No Environment Variables Added': {
      'zh-CN': '尚未添加环境变量',
      'zh-TW': '尚未新增環境變數',
    },
    'Add Environment Variables to Production, Preview, and Development environments, including branches in Preview.': {
      'zh-CN': '为生产、预览和开发环境添加环境变量，包括预览环境中的分支。',
      'zh-TW': '為生產、預覽與開發環境新增環境變數，包括預覽環境中的分支。',
    },

    // ── 系统环境变量开关（文案与链接分属两个文本节点）──
    'Enable access to System Environment Variables': {
      'zh-CN': '允许访问系统环境变量',
      'zh-TW': '允許存取系統環境變數',
    },
    'Enable access to': { 'zh-CN': '允许访问', 'zh-TW': '允許存取' },
    'System Environment Variables': {
      'zh-CN': '系统环境变量',
      'zh-TW': '系統環境變數',
    },
  });
})((window.VercelCN = window.VercelCN || {}));