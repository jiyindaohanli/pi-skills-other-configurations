// 页面硬规则检查（AI 生成完页面必须跑这个，失败即修）
// 用法: node scripts/lint-page.mjs templates/list.html [更多文件...]
import { readFileSync } from 'node:fs';
import path from 'node:path';

const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (files.length === 0) {
  console.error('用法: node scripts/lint-page.mjs <页面.html> [...]');
  process.exit(2);
}

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/u;
const BARE_HEX = /#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?(?:[0-9a-fA-F]{2})?\b/g;
const SELF_CLOSING_T = /<(t-[a-z][a-z0-9-]*)\b([^>]*?)\/>/g;
const JS_HREF = /href\s*=\s*["'](?:javascript:|#["'])/gi;
const RAW_SPACE = /\b(padding|margin|gap|row-gap|column-gap|padding-top|padding-bottom|padding-left|padding-right|margin-top|margin-bottom|margin-left|margin-right)\s*:\s*[^;"]*?\b\d+px/g;

const RULES = [
  {
    id: 'R1-pin-versions',
    desc: '依赖必须锁定版本；离线模式用 ./vendor/ 相对路径',
    run(src) {
      const errs = [];
      if (/(?:unpkg\.com|cdn\.jsdelivr\.net)[^"']*@latest/.test(src)) errs.push('禁止 @latest');
      if (/(?:unpkg\.com|cdn\.jsdelivr\.net)[^"']*@next/.test(src)) errs.push('禁止 @next');
      const needs = ['vue@3.5.46', 'tdesign-vue-next@1.20.11'];
      const offline = /(?:src|href)=["']\.\/vendor\//.test(src);
      if (!offline) {
        for (const n of needs) if (!src.includes(n)) errs.push(`缺少锁定依赖 ${n}`);
      } else if (!/vendor\/vue\.global\.prod\.js/.test(src)) {
        errs.push('离线模式缺少 vendor/vue.global.prod.js');
      }
      return errs;
    },
  },
  {
    id: 'R2-file-protocol',
    desc: 'file:// 下不能用 ES module / fetch / XHR / Worker',
    run(src) {
      const errs = [];
      if (/<script[^>]*type=["']module["']/.test(src)) errs.push('禁止 type="module"（file:// 会被 CORS 拦）');
      if (/\bimport\s+[\w{*]/.test(src) && /<script[^>]*>[\s\S]*?\bimport\s/.test(src)) errs.push('禁止静态 import');
      if (/\bfetch\s*\(/.test(src)) errs.push('禁止 fetch（改用内联 MOCK）');
      if (/XMLHttpRequest/.test(src)) errs.push('禁止 XMLHttpRequest');
      return errs;
    },
  },
  {
    id: 'R3-no-raw-hex',
    desc: '页面禁止裸 hex，颜色只能来自 --spec-* / --td-*',
    run(src) {
      const hits = [...src.matchAll(BARE_HEX)].map((m) => m[0]);
      return hits.length ? [`发现 ${hits.length} 处裸 hex: ${[...new Set(hits)].slice(0, 6).join(' ')}`] : [];
    },
  },
  {
    id: 'R4-token-usage',
    desc: '必须消费 spec 层令牌（≥10 处 var(--spec-)，≥3 种不同令牌）',
    run(src) {
      const uses = [...src.matchAll(/var\((--spec-[a-z0-9-]+)/g)].map((m) => m[1]);
      const uniq = new Set(uses);
      const errs = [];
      if (uses.length < 10) errs.push(`var(--spec-*) 仅 ${uses.length} 处，至少 10 处`);
      if (uniq.size < 3) errs.push(`仅用 ${uniq.size} 种 spec 令牌，至少 3 种`);
      return errs;
    },
  },
  {
    id: 'R5-three-states',
    desc: '列表/详情页必须具备 loading / empty / error 三态',
    run(src) {
      const errs = [];
      if (!/t-loading|spec-loading/.test(src)) errs.push('缺少 loading 态（t-loading）');
      if (!/t-empty|spec-empty/.test(src)) errs.push('缺少 empty 态（t-empty）');
      if (!/spec-error|t-alert|spec-error/.test(src)) errs.push('缺少 error 态');
      return errs;
    },
  },
  {
    id: 'R6-explicit-close',
    desc: 'in-DOM 模板里自定义标签必须显式闭合（<t-icon></t-icon>）',
    run(src) {
      const hits = [...src.matchAll(SELF_CLOSING_T)].map((m) => m[1]);
      return hits.length ? [`自闭合标签会被浏览器解析错: ${[...new Set(hits)].join(', ')}`] : [];
    },
  },
  {
    id: 'R7-focus-visible',
    desc: '必须有可见键盘焦点样式，且不允许移除 outline 后不替代',
    run(src) {
      const errs = [];
      if (!/:focus-visible/.test(src)) errs.push('缺少 :focus-visible 样式');
      // outline:none 必须在同一个声明块里有 box-shadow 替代
      for (const m of src.matchAll(/[^{}]+\{[^}]*\}/g)) {
        const block = m[0];
        if (/outline\s*:\s*(?:none|0)\b/.test(block) && !/box-shadow\s*:/.test(block)) {
          errs.push(`声明块去掉 outline 但没有 box-shadow 替代: ${block.slice(0, 48).replace(/\s+/g, ' ')}…`);
        }
      }
      return errs;
    },
  },
  {
    id: 'R8-space-scale',
    desc: 'padding/margin/gap 只能用 spec 间距刻度，禁止裸 px',
    run(src) {
      const hits = [...src.matchAll(RAW_SPACE)].map((m) => m[0]);
      return hits.length ? [`裸 px 间距: ${[...new Set(hits)].slice(0, 5).join(' | ')}`] : [];
    },
  },
  {
    id: 'R9-no-emoji-icons',
    desc: '图标必须用 t-icon / SVG，禁止 emoji',
    run(src) {
      const hits = [...src.matchAll(new RegExp(EMOJI, 'gu'))].map((m) => m[0]);
      return hits.length ? [`发现 emoji 图标: ${[...new Set(hits)].join(' ')}`] : [];
    },
  },
  {
    id: 'R10-real-links',
    desc: '禁止 javascript: 与 href="#" 假跳转',
    run(src) {
      const hits = [...src.matchAll(JS_HREF)].map((m) => m[0]);
      return hits.length ? [`假跳转: ${[...new Set(hits)].join(', ')}`] : [];
    },
  },
  {
    id: 'R12-tag-theme',
    desc: 't-tag 的 theme 只能是 default/primary/success/warning/danger（没有 error）',
    run(src) {
      const allowed = new Set(['default', 'primary', 'success', 'warning', 'danger']);
      const bad = [];
      // 静态值：theme="error"
      for (const m of src.matchAll(/<t-tag\b[^>]*\btheme=["']([a-z-]+)["']/g)) {
        if (!allowed.has(m[1])) bad.push(m[1]);
      }
      // 绑定值：:theme="row.x === 'P0' ? 'error' : 'default'"
      for (const m of src.matchAll(/<t-tag\b[^>]*?:theme=(?:"([^"]*)"|'([^']*)')/g)) {
        const expr = m[1] || m[2] || '';
        for (const w of expr.matchAll(/['"]([a-z-]+)['"]/g)) {
          if (['error', 'info'].includes(w[1])) bad.push(w[1]);
        }
      }
      return bad.length ? [`非法 t-tag theme: ${[...new Set(bad)].join(', ')}（会静默降级成灰色）`] : [];
    },
  },
  {
    id: 'R11-a11y-basics',
    desc: '必须有 lang / viewport / 页面标题',
    run(src) {
      const errs = [];
      if (!/<html[^>]*\blang=["']zh-CN["']/.test(src)) errs.push('<html lang="zh-CN"> 缺失');
      if (!/<meta[^>]*name=["']viewport["']/.test(src)) errs.push('viewport meta 缺失');
      if (!/<title>[^<]{2,}<\/title>/.test(src)) errs.push('<title> 缺失或为空');
      return errs;
    },
  },
];

let totalFail = 0;
for (const file of files) {
  const abs = path.resolve(file);
  let src;
  try {
    src = readFileSync(abs, 'utf8');
  } catch (e) {
    console.error(`\n✗ ${file} 读取失败: ${e.message}`);
    totalFail += 1;
    continue;
  }
  const results = RULES.map((r) => {
    let errs;
    // 内联的 tokens / chart-theme 是生成物，不参与“裸 hex / 裸 px”等规则
    const scan = src
      .replace(/<style id="spec-tokens">[\s\S]*?<\/style>/g, '')
      .replace(/<script id="spec-chart-theme">[\s\S]*?<\/script>/g, '');
    try {
      errs = r.run(scan);
    } catch (e) {
      errs = [`规则执行异常: ${e.message}`];
    }
    return { ...r, errs };
  });
  const failed = results.filter((r) => r.errs.length);
  totalFail += failed.length;
  const lines = src.split('\n').length;
  console.log(`\n${failed.length ? '✗' : '✓'} ${path.relative(process.cwd(), abs)}  (${lines} 行, ${(src.length / 1024).toFixed(1)}KB)`);
  for (const r of results) {
    if (!r.errs.length) continue;
    console.log(`  ✗ ${r.id} — ${r.desc}`);
    for (const e of r.errs) console.log(`      · ${e}`);
  }
  if (!failed.length) console.log(`  全部 ${results.length} 条规则通过`);
}

console.log(`\n${totalFail === 0 ? 'lint 通过' : `${totalFail} 处违规`}`);
process.exit(totalFail === 0 ? 0 : 1);
