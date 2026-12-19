#!/usr/bin/env node
// Measures the parts of an HIG review a browser can prove.
// Usage: node scripts/audit_web.mjs <url> [more urls] [--crawl N] [--out DIR] [--max-height PX] [--no-dark]
// Writes DIR/index.json, DIR/<page>/findings.json and screenshots. The agent reads them and does the judgment work.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const valued = new Set(['--out', '--max-height', '--crawl']);
const urls = args.filter((a, i) => !a.startsWith('--') && !valued.has(args[i - 1]));
if (!urls.length) {
  console.error('usage: audit_web.mjs <url> [more urls] [--crawl N] [--out DIR] [--max-height PX] [--no-dark]');
  process.exit(2);
}
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
};
const outDir = path.resolve(opt('--out', `steve-jive-${new URL(urls[0]).hostname}`));
const maxHeight = Number(opt('--max-height', 8000));
const crawl = Number(opt('--crawl', 0));
const doDark = !args.includes('--no-dark');
fs.mkdirSync(outDir, { recursive: true });

const VIEWPORTS = [
  { name: 'mobile', width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' },
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 2, isMobile: false, hasTouch: false },
];

// Shared in-page helpers. Installed once per page with addInitScript-free evaluate, so each measure call is self-contained.
function helpers() {
  if (window.__sj) return;
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const cache = new Map();
  const sj = { unparsed: new Set() };
  // Canvas converts any CSS color the browser understands (rgb, hex, lab, oklab, oklch, color()) to sRGB bytes.
  sj.parse = (c) => {
    if (!c) return null;
    if (cache.has(c)) return cache.get(c);
    let r = null;
    const m = c.match(/^rgba?\(([^)]+)\)$/);
    if (m) {
      const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
      r = { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    } else if (c === 'transparent') {
      r = { r: 0, g: 0, b: 0, a: 0 };
    } else {
      cx.clearRect(0, 0, 1, 1);
      cx.fillStyle = '#010203';
      cx.fillStyle = c;
      if (cx.fillStyle === '#010203') sj.unparsed.add(c);
      else {
        cx.fillRect(0, 0, 1, 1);
        const d = cx.getImageData(0, 0, 1, 1).data;
        r = { r: d[0], g: d[1], b: d[2], a: d[3] / 255 };
      }
    }
    cache.set(c, r);
    return r;
  };
  sj.hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  sj.lum = ({ r, g, b }) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  sj.blend = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  sj.ratio = (a, b) => { const L1 = sj.lum(a), L2 = sj.lum(b); return (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); };
  // Visible to a sighted user right now: rendered, not inert or aria-hidden, not inside a collapsed (zero-height clipped) container.
  sj.vis = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    if (el.closest('[inert], [aria-hidden="true"]')) return false;
    for (let n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.overflow !== 'visible' || s.overflowY !== 'visible') {
        const pr = n.getBoundingClientRect();
        if (pr.height < 2 || pr.width < 2) return false;
        if (r.bottom <= pr.top || r.top >= pr.bottom || r.right <= pr.left || r.left >= pr.right) return false;
      }
    }
    return true;
  };
  sj.sel = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.id) s += `#${el.id}`;
    else if (el.classList.length) s += '.' + [...el.classList].slice(0, 3).join('.');
    const region = el.closest('header, nav, main, footer, aside, [role=dialog]');
    const t = (el.innerText || el.getAttribute('aria-label') || el.getAttribute('alt') || el.getAttribute('placeholder') || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${region ? region.tagName.toLowerCase() + ' > ' : ''}${s}${t ? ` "${t}"` : ''}`;
  };
  sj.bgOf = (el, dark) => {
    const layers = [];
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage && s.backgroundImage !== 'none') return { unknown: true };
      const c = sj.parse(s.backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
    }
    let base = dark && !layers.some((l) => l.a >= 1) ? { r: 0, g: 0, b: 0, a: 1 } : { r: 255, g: 255, b: 255, a: 1 };
    for (let i = layers.length - 1; i >= 0; i--) base = sj.blend(layers[i], base);
    return base;
  };
  window.__sj = sj;
}

function measure(ctx) {
  const { parse, hex, blend, ratio, vis, sel, bgOf } = window.__sj;
  const out = {};
  const meta = document.querySelector('meta[name=viewport]');
  const vp = meta ? meta.content : null;
  const maxScale = vp && vp.match(/maximum-scale\s*=\s*([\d.]+)/i);
  out.page = {
    title: document.title,
    lang: document.documentElement.lang || null,
    viewportMeta: vp,
    blocksZoom: !!vp && (/user-scalable\s*=\s*(no|0)/i.test(vp) || (!!maxScale && Number(maxScale[1]) < 2)),
    viewportFitCover: !!vp && /viewport-fit\s*=\s*cover/i.test(vp),
    colorSchemeMeta: document.querySelector('meta[name=color-scheme]')?.content || null,
    rootColorScheme: getComputedStyle(document.documentElement).colorScheme,
    themeColors: [...document.querySelectorAll('meta[name=theme-color]')].map((m) => `${m.content}${m.media ? ` (${m.media})` : ''}`),
    appleTouchIcon: !!document.querySelector('link[rel~=apple-touch-icon]'),
    manifest: !!document.querySelector('link[rel=manifest]'),
    landmarks: ['main', 'nav', 'header', 'footer'].filter((t) => document.querySelector(`${t}, [role=${{ header: 'banner', footer: 'contentinfo', nav: 'navigation', main: 'main' }[t]}]`)),
    h1Count: [...document.querySelectorAll('h1')].filter(vis).length,
    headingOutline: [...document.querySelectorAll('h1, h2, h3')].filter(vis).slice(0, 30).map((h) => `${h.tagName} ${h.innerText.trim().slice(0, 50)}`),
  };

  // Hit targets, grouped so one CSS class with 40 instances is one line.
  const interactive = [...document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [role=tab], [role=checkbox], [role=switch], [role=menuitem], [tabindex]:not([tabindex="-1"])')].filter(vis);
  const groups = new Map();
  let small = 0, under28 = 0;
  for (const el of interactive) {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    const inlineInText = el.tagName === 'A' && s.display === 'inline' && el.parentElement && /^(P|LI|SPAN|TD|DD|EM|STRONG)$/.test(el.parentElement.tagName) && el.parentElement.innerText.trim().length > (el.innerText || '').trim().length + 20;
    if (inlineInText) continue;
    if (r.width >= ctx.minTarget && r.height >= ctx.minTarget) continue;
    small++;
    if (r.width < 28 || r.height < 28) under28++;
    const region = el.closest('header, nav, main, footer, aside, [role=dialog]');
    const key = `${region ? region.tagName.toLowerCase() : 'body'} ${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join('.')} ${Math.round(r.width / 4) * 4}x${Math.round(r.height / 4) * 4}`;
    const g = groups.get(key) || { group: key, count: 0, examples: [] };
    g.count++;
    if (g.examples.length < 3) g.examples.push(`${sel(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
    groups.set(key, g);
  }
  out.hitTargets = {
    minimum: ctx.minTarget,
    interactiveCount: interactive.length,
    belowMinimum: small,
    under28px: under28,
    groups: [...groups.values()].sort((a, b) => b.count - a.count).slice(0, 25),
  };

  const nameOf = (el) => (el.getAttribute('aria-label') || (el.getAttribute('aria-labelledby') || '').split(' ').map((id) => document.getElementById(id)?.innerText || '').join(' ') || el.getAttribute('title') || el.innerText || el.value || el.querySelector?.('img[alt]')?.alt || el.querySelector?.('svg title')?.textContent || '').trim();
  const nameless = interactive.filter((el) => {
    if (nameOf(el)) return false;
    if (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)) return false;
    return !el.closest('label');
  });
  out.unnamedControls = { count: nameless.length, examples: nameless.slice(0, 15).map(sel) };
  out.vagueNames = interactive.filter((el) => /^(#|click here|here|more|read more|learn more|link|button|›|»|→)$/i.test(nameOf(el))).slice(0, 15).map(sel);
  const fields = [...document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=checkbox]):not([type=radio]), textarea, select')].filter(vis);
  const labelled = (f) => f.getAttribute('aria-label') || f.getAttribute('aria-labelledby') || (f.id && document.querySelector(`label[for="${CSS.escape(f.id)}"]`)) || f.closest('label');
  out.placeholderOnlyFields = { count: fields.filter((f) => f.placeholder && !labelled(f)).length, examples: fields.filter((f) => f.placeholder && !labelled(f)).slice(0, 10).map(sel) };
  out.missingAutocomplete = fields.filter((f) => /email|name|tel|phone|address|zip|postal|password|card/i.test(`${f.name} ${f.id} ${f.type} ${f.placeholder}`) && !f.getAttribute('autocomplete')).slice(0, 10).map(sel);
  out.smallInputFont = ctx.mobile ? fields.filter((f) => parseFloat(getComputedStyle(f).fontSize) < 16).slice(0, 10).map((f) => ({ el: sel(f), px: getComputedStyle(f).fontSize })) : [];
  const imgs = [...document.querySelectorAll('img')].filter(vis);
  out.images = { count: imgs.length, missingAlt: imgs.filter((i) => !i.hasAttribute('alt')).slice(0, 15).map((i) => (i.currentSrc || i.src).split('/').pop().slice(0, 60)) };

  // Text: size, contrast, line length
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  const sizes = {};
  const low = [];
  const pairs = new Map();
  const tiny = [];
  let unknownBg = 0, textEls = 0, decorative = 0;
  // Text drawn inside a scaled mockup (a phone frame or screenshot rebuilt in HTML) is an illustration, not UI.
  const illustration = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n);
      const m = s.transform && s.transform.match(/^matrix\(([-\d.e]+)/);
      if (m && Math.abs(Number(m[1])) < 0.75) return true;
      if (s.containerType && s.containerType !== 'normal' && parseFloat(getComputedStyle(el).fontSize) < 9) return true;
    }
    return false;
  };
  for (let n; (n = walker.nextNode());) {
    const el = n.parentElement;
    if (!el || seen.has(el) || !n.textContent.trim()) continue;
    seen.add(el);
    if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) continue;
    if (el.closest('[role=img], [role=presentation], svg') || illustration(el)) { decorative++; continue; }
    if (!vis(el)) continue;
    textEls++;
    const s = getComputedStyle(el);
    const px = parseFloat(s.fontSize);
    sizes[Math.round(px)] = (sizes[Math.round(px)] || 0) + 1;
    if (px < ctx.minFont) tiny.push({ el: sel(el), px });
    const fg = parse(s.color);
    const bg = bgOf(el, ctx.dark);
    if (bg.unknown) { unknownBg++; continue; }
    if (!fg) continue;
    const f = blend(fg, bg);
    const r = ratio(f, bg);
    const large = px >= 24 || (Number(s.fontWeight) >= 700 && px >= 18.66);
    const need = large ? 3 : 4.5;
    if (r < need) {
      const entry = { el: sel(el), ratio: Math.round(r * 100) / 100, need, px, fg: hex(f), bg: hex(bg) };
      if (r < 1.3) entry.suspect = 'background is probably painted by a sibling, pseudo-element or overlay; confirm on the screenshot';
      low.push(entry);
      const key = `${hex(f)} on ${hex(bg)}`;
      const p = pairs.get(key) || { pair: key, ratio: entry.ratio, count: 0, examples: [] };
      p.count++;
      if (p.examples.length < 4) p.examples.push(entry.el);
      pairs.set(key, p);
    }
  }
  low.sort((a, b) => a.ratio - b.ratio);
  out.text = {
    elements: textEls,
    fontSizeHistogram: sizes,
    belowMinFont: { min: ctx.minFont, count: tiny.length, examples: tiny.slice(0, 15) },
    lowContrast: {
      count: low.length,
      byColorPair: [...pairs.values()].sort((a, b) => b.count - a.count).slice(0, 15),
      worst: low.slice(0, 15),
    },
    unverifiableOverImage: unknownBg,
    skippedDecorative: decorative,
    unparsedColors: [...window.__sj.unparsed].slice(0, 10),
  };
  out.longLines = [...document.querySelectorAll('p, li')].filter((p) => vis(p) && p.innerText.length > 200).map((p) => {
    const s = getComputedStyle(p);
    return { el: sel(p), charsPerLine: Math.round(p.getBoundingClientRect().width / (parseFloat(s.fontSize) * 0.5)), lineHeight: s.lineHeight, fontSize: s.fontSize };
  }).filter((x) => x.charsPerLine > 90).slice(0, 10);

  out.media = [...document.querySelectorAll('video, audio')].map((v) => ({ el: sel(v), autoplay: v.autoplay, paused: v.paused, muted: v.muted, loop: v.loop, controls: v.controls, src: (v.currentSrc || '').split('/').pop().slice(0, 60) }));
  out.iframes = [...document.querySelectorAll('iframe')].filter(vis).map((f) => ({ src: (f.src || '').slice(0, 100), title: f.title || null, allowAutoplay: /autoplay/.test(f.allow || '') }));
  out.runningAnimations = document.getAnimations().filter((a) => a.playState === 'running').length;
  out.usesSafeAreaEnv = [...document.styleSheets].some((ss) => { try { return [...ss.cssRules].some((r) => r.cssText.includes('safe-area-inset')); } catch { return false; } });
  return out;
}

async function focusAudit(page, n = 30) {
  await page.evaluate(() => { window.scrollTo(0, 0); document.activeElement?.blur?.(); });
  const res = [];
  for (let i = 0; i < n; i++) {
    await page.keyboard.press('Tab');
    const r = await page.evaluate(() => {
      const { parse, sel, bgOf, ratio } = window.__sj;
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const s = getComputedStyle(el);
      const ow = s.outlineStyle === 'none' ? 0 : parseFloat(s.outlineWidth) || 0;
      const oc = parse(s.outlineColor);
      const shadow = s.boxShadow && s.boxShadow !== 'none';
      const bg = bgOf(el.parentElement || el, false);
      const ringContrast = oc && !bg.unknown && oc.a > 0 ? Math.round(ratio({ ...oc, a: 1 }, bg) * 100) / 100 : null;
      const rect = el.getBoundingClientRect();
      return {
        el: sel(el),
        outline: `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`,
        boxShadow: shadow ? s.boxShadow.slice(0, 80) : null,
        hasRing: ow > 0 || shadow,
        weak: !shadow && ow > 0 && (ow < 2 || (oc && oc.a < 0.6) || (ringContrast !== null && ringContrast < 3)),
        ringContrast,
        onScreen: rect.bottom > 0 && rect.top < innerHeight && rect.width > 0,
      };
    });
    if (r) res.push(r);
  }
  return {
    tabbed: res.length,
    noRing: res.filter((r) => !r.hasRing).map((r) => r.el),
    weakRing: res.filter((r) => r.weak).map((r) => `${r.el} [${r.outline}${r.ringContrast ? `, ${r.ringContrast}:1` : ''}]`),
    offScreen: res.filter((r) => !r.onScreen).map((r) => r.el),
  };
}

// Dynamic Type equivalent: raise the browser's default font size the way a reader would, then see what grew.
async function textScaling(context, url) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const sample = () => page.evaluate(() => [...document.querySelectorAll('p, li, a, button, h1, h2, h3, label, td')].filter((e) => e.innerText && e.innerText.trim() && e.getBoundingClientRect().height > 0).slice(0, 300).map((e) => parseFloat(getComputedStyle(e).fontSize)));
  const before = await sample();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } });
  await page.waitForTimeout(500);
  const after = await sample();
  const n = Math.min(before.length, after.length);
  let grew = 0;
  for (let i = 0; i < n; i++) if (after[i] > before[i] * 1.2) grew++;
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.close();
  return { sampled: n, grewAt2x: grew, share: n ? Math.round((grew / n) * 100) / 100 : null, horizontalOverflowAt2x: overflow };
}

async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  // Scroll the whole page so lazy and scroll-reveal content renders before screenshots and measurement.
  await page.evaluate(async () => {
    const step = innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1200);
}

async function auditPage(browser, url, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const report = { url, auditedAt: new Date().toISOString(), runs: {} };
  for (const vp of VIEWPORTS) {
    for (const scheme of doDark ? ['light', 'dark'] : ['light']) {
      const key = `${vp.name}-${scheme}`;
      const context = await browser.newContext({ ...vp, viewport: { width: vp.width, height: vp.height }, colorScheme: scheme });
      const page = await context.newPage();
      const consoleErrors = [];
      page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text().slice(0, 200)));
      const t0 = Date.now();
      const resp = await page.goto(url, { waitUntil: 'load', timeout: 60000 }).catch((e) => ({ error: e.message }));
      const loadMs = Date.now() - t0;
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(dir, `${key}-fold.png`) });
      await settle(page);
      await page.evaluate(helpers);
      const m = await page.evaluate(measure, { mobile: vp.isMobile, dark: scheme === 'dark', minTarget: vp.isMobile ? 44 : 28, minFont: vp.isMobile ? 11 : 10 });
      m.loadMs = loadMs;
      m.status = resp?.status?.() ?? resp?.error ?? null;
      m.consoleErrors = consoleErrors.slice(0, 10);
      m.bodyBackground = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      m.pageHeight = h;
      await page.screenshot({ path: path.join(dir, `${key}-full.png`), clip: { x: 0, y: 0, width: vp.width, height: Math.min(h, maxHeight) }, fullPage: true });
      if (scheme === 'light') {
        m.focus = await focusAudit(page);
        m.textScaling = await textScaling(context, url);
      }
      report.runs[key] = m;
      await context.close();
    }
    const rm = await browser.newContext({ ...vp, viewport: { width: vp.width, height: vp.height }, reducedMotion: 'reduce' });
    const p2 = await rm.newPage();
    await p2.goto(url, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
    await p2.waitForTimeout(3000);
    report.runs[`${vp.name}-light`].reducedMotion = await p2.evaluate(() => ({
      runningAnimations: document.getAnimations().filter((a) => a.playState === 'running').length,
      playingMedia: [...document.querySelectorAll('video')].filter((v) => !v.paused).map((v) => ({ src: (v.currentSrc || '').split('/').pop().slice(0, 60), loop: v.loop, controls: v.controls })),
    }));
    await rm.close();
  }
  const narrow = await browser.newContext({ viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true });
  const p3 = await narrow.newPage();
  await p3.goto(url, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
  await settle(p3);
  report.reflow320 = await p3.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, overflowsBy: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
  await p3.screenshot({ path: path.join(dir, 'narrow-320.png') });
  await narrow.close();
  if (doDark) report.darkModeResponds = report.runs['desktop-light'].bodyBackground !== report.runs['desktop-dark'].bodyBackground;
  fs.writeFileSync(path.join(dir, 'findings.json'), JSON.stringify(report, null, 2));
  return report;
}

async function discover(browser, start, n) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(start, { waitUntil: 'load', timeout: 60000 }).catch(() => {});
  const origin = new URL(start).origin;
  const links = await page.evaluate(() => [...document.querySelectorAll('header a[href], nav a[href], footer a[href], main a[href]')].map((a) => a.href));
  await ctx.close();
  const seen = new Set(urls.map((u) => u.replace(/[#?].*$/, '').replace(/\/$/, '')));
  const found = [];
  for (const l of links) {
    const u = l.replace(/[#?].*$/, '').replace(/\/$/, '');
    if (!u.startsWith(origin) || seen.has(u) || /\.(pdf|png|jpe?g|zip|mp4|svg)$/i.test(u)) continue;
    seen.add(u);
    found.push(u);
    if (found.length >= n) break;
  }
  return found;
}

const slug = (u) => { const p = new URL(u); return (p.pathname.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-') || 'home').slice(0, 60); };
const browser = await chromium.launch();
const index = { auditedAt: new Date().toISOString(), pages: [] };
try {
  const targets = [...urls];
  if (crawl > 0) targets.push(...(await discover(browser, urls[0], crawl)));
  for (const u of targets) {
    const dir = path.join(outDir, slug(u));
    process.stderr.write(`auditing ${u}\n`);
    try {
      const r = await auditPage(browser, u, dir);
      const m = r.runs['mobile-light'];
      index.pages.push({ url: u, dir, mobileTargetsBelow44: m.hitTargets.belowMinimum, lowContrastLight: m.text.lowContrast.count, unnamed: m.unnamedControls.count, blocksZoom: m.page.blocksZoom, textScales: m.textScaling.share });
    } catch (e) {
      index.pages.push({ url: u, error: e.message.slice(0, 200) });
    }
  }
} finally {
  await browser.close();
}
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index, null, 2));
console.log(path.join(outDir, 'index.json'));
