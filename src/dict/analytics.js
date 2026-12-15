/**
 * Vercel 中文翻译油猴脚本 — 词典子模块：分析引导卡
 * path: src/dict/analytics.js
 * version: 0.45.16
 *
 * 覆盖仪表盘 Tips 的网站分析引导卡（标题 / 说明 / 启用按钮）。
 * observe.js 已接近 200 行上限，Analytics 新文案落在此模块。
 */
((ns) => {
  'use strict';

  ns.dictionary.add({
    // ── Tips 分析引导卡 ──
    'Track Visitors and Page Views': {
      'zh-CN': '跟踪访客与页面浏览量',
      'zh-TW': '追蹤訪客與頁面瀏覽量',
    },
    'See real-time traffic, top pages, and audience trends.': {
      'zh-CN': '查看实时流量、热门页面与受众趋势。',
      'zh-TW': '檢視即時流量、熱門頁面與受眾趨勢。',
    },
    'Enable Analytics': { 'zh-CN': '启用分析', 'zh-TW': '啟用分析' },
  });
})((window.VercelCN = window.VercelCN || {}));