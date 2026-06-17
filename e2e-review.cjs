const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://localhost:5183/';
const OUT = path.join(__dirname, 'review-screenshots');
const TOTAL = 51;
const W = 1920, H = 1080;

(async () => {
  if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();

  const results = [];
  const globalConsole = [];
  page.on('console', m => { if (m.type() === 'error') globalConsole.push(m.text()); });
  page.on('pageerror', e => globalConsole.push('PAGEERROR: ' + e.message));

  for (let n = 1; n <= TOTAL; n++) {
    const consoleErrs = [];
    const h = (m) => { if (m.type() === 'error') consoleErrs.push(m.text()); };
    const pe = (e) => consoleErrs.push('PAGEERROR: ' + e.message);
    page.on('console', h);
    page.on('pageerror', pe);

    await page.goto(BASE + '#slide-' + n, { waitUntil: 'networkidle' });
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('.slide.active', { timeout: 5000 });
    // ensure the active slide matches the requested number
    await page.waitForFunction((want) => {
      const a = document.querySelector('.slide.active');
      return a && a.dataset.number === String(want);
    }, n, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(450);

    const info = await page.evaluate((designH) => {
      const active = document.querySelector('.slide.active');
      if (!active) return { error: 'no active slide' };
      const content = active.querySelector('.slide-content');
      const num = active.dataset.number;
      const type = active.dataset.type;
      const section = active.dataset.section;
      const title = (active.querySelector('.slide-title') || {}).textContent || '';
      // overflow: content scroll vs the 1920x1080 design box
      const cRect = content.getBoundingClientRect();
      const sRect = active.getBoundingClientRect();
      const overflowY = Math.max(0, Math.round(content.scrollHeight - content.clientHeight));
      const overflowX = Math.max(0, Math.round(content.scrollWidth - content.clientWidth));
      // does content visually exceed the design height (with small tolerance)?
      const contentBottomBeyond = Math.round(cRect.bottom - sRect.bottom);
      const contentRightBeyond = Math.round(cRect.right - sRect.right);
      return {
        num, type, section, title: title.trim().slice(0, 80),
        scrollOverflowY: overflowY, scrollOverflowX: overflowX,
        contentBottomBeyond, contentRightBeyond,
        contentScrollH: content.scrollHeight, contentClientH: content.clientHeight,
      };
    }, H);

    const shot = path.join(OUT, 'slide-' + String(n).padStart(2, '0') + '.png');
    await page.screenshot({ path: shot });

    page.off('console', h);
    page.off('pageerror', pe);

    const flagged = (info.scrollOverflowY > 4 || info.scrollOverflowX > 4 || info.contentBottomBeyond > 6 || info.contentRightBeyond > 6 || consoleErrs.length > 0);
    results.push({ slide: n, ...info, consoleErrors: consoleErrs, FLAG: flagged });
    console.log(`slide ${n}: ${flagged ? 'FLAG' : 'ok'} overY=${info.scrollOverflowY} bottomBeyond=${info.contentBottomBeyond} errs=${consoleErrs.length} | ${info.title}`);
  }

  await browser.close();

  const summary = {
    base: BASE, total: TOTAL,
    flagged: results.filter(r => r.FLAG).map(r => r.slide),
    globalConsoleErrors: globalConsole,
    results,
  };
  fs.writeFileSync(path.join(__dirname, 'playwright-results.json'), JSON.stringify(summary, null, 2));
  console.log('\n=== DONE ===');
  console.log('Flagged slides:', summary.flagged.join(', ') || 'NONE');
  console.log('Global console errors:', globalConsole.length);
})();


