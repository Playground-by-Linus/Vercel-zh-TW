/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：输入框与属性文案
 * path: src/dict/input.js
 * version: 0.45.18
 *
 * 覆盖 placeholder / title / aria-label / alt 等展示属性文案。
 * 这些字符串不是文本节点，由 scanner.translateAttrs 单独处理。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── 项目列表搜索 ──
    'Search Projects': { 'zh-CN': '搜索项目', 'zh-TW': '搜尋專案' },
    'Search Projects...': { 'zh-CN': '搜索项目…', 'zh-TW': '搜尋專案…' },

    // ── 连接器搜索 ──
    'Search connectors': { 'zh-CN': '搜索连接器', 'zh-TW': '搜尋連接器' },
    'Search...': { 'zh-CN': '搜索...', 'zh-TW': '搜尋...' },

    // ── 新建项目页输入框 ──
    'Ask v0 to build or enter a Git repository URL…': {
      'zh-CN': '让 v0 构建，或输入 Git 仓库 URL…',
      'zh-TW': '讓 v0 建置，或輸入 Git 儲存庫 URL…',
    },

    // ── 构建日志搜索 ──
    'Find in logs': { 'zh-CN': '在日志中查找', 'zh-TW': '在日誌中尋找' },

    // ── Passport 连接下拉 ──
    'Select connection': { 'zh-CN': '选择连接', 'zh-TW': '選擇連線' },

    // ── 项目活动页用户搜索 ──
    'All users...': { 'zh-CN': '所有用户…', 'zh-TW': '所有使用者…' },

    // ── 环境变量搜索 ──
    'Search variables...': { 'zh-CN': '搜索变量…', 'zh-TW': '搜尋變數…' },

    // ── Dashboard 控制台无障碍与提示属性 ──
    'Open scope switcher': { 'zh-CN': '打开范围切换器', 'zh-TW': '開啟範圍切換器' },
    'Breadcrumb': { 'zh-CN': '导航路径', 'zh-TW': '導覽路徑' },
    'Open project switcher': { 'zh-CN': '打开项目切换器', 'zh-TW': '開啟專案切換器' },
    'Filter and Sort Projects': { 'zh-CN': '筛选和排序项目', 'zh-TW': '篩選與排序專案' },
    'Show More Usage': { 'zh-CN': '显示更多用量', 'zh-TW': '顯示更多用量' },
    'View Source': { 'zh-CN': '查看源码', 'zh-TW': '檢視原始碼' },
    'View Deployment': { 'zh-CN': '查看部署', 'zh-TW': '檢視部署' },
    'View Pull Request': { 'zh-CN': '查看 Pull Request', 'zh-TW': '檢視 Pull Request' },
    'View Latest Deployment': { 'zh-CN': '查看最新部署', 'zh-TW': '檢視最新部署' },
    'Preview Menu': { 'zh-CN': '预览菜单', 'zh-TW': '預覽選單' },
    'Project Menu': { 'zh-CN': '项目菜单', 'zh-TW': '專案選單' },
    'Select widget': { 'zh-CN': '选择小组件', 'zh-TW': '選擇小工具' },
    'Vercel Agent is available on Pro': { 'zh-CN': 'Vercel Agent 仅 Pro 套餐可用', 'zh-TW': 'Vercel Agent 僅 Pro 方案可用' },
  });
})((window.VercelCN = window.VercelCN || {}));
