const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const viewports = [
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1024x768', width: 1024, height: 768 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '390x844', width: 390, height: 844 },
  { name: '360x800', width: 360, height: 800 },
];

const outDir = path.join(__dirname, '..', 'artifacts', 'screenshots');
fs.mkdirSync(outDir, { recursive: true });

async function seedAndGoto(page) {
  await page.addInitScript(() => {
    localStorage.setItem('gamblespass_v16', JSON.stringify({
      balance: 10000, betIndex: 3, spins: 0, freeSpins: 0, lastWin: 0, gameOver: false,
      communist: false, communistSpins: 0, communistSpinsLeft: 0, warningsSeen: [],
      god: false, admin: false, player: 'TestUser', avatarUrl: '', muted: true, musicEnabled: false,
      sfxVolume: 0.8, musicVolume: 0.35, animationsEnabled: true, particlesEnabled: false, reducedMotion: false,
      theme: 'premium-dark', compactUi: false, showXpRail: true, turbo: false, jonasEnabled: false,
      jonasIntroSeen: true, jonasChatHistory: [], totalWon: 0, totalLost: 0, biggestWin: 0, bonusHits: 0,
      jackpotHits: 0, xp: 0, level: 1, lastResult: 'Test', grid: null
    }));
    localStorage.setItem('gamblespass_head_admin_uid', 'test-head-admin');
  });

  await page.route('**/*supabase.co/**', async (route) => {
    const req = route.request();
    const url = req.url();
    const method = req.method();
    const json = (data, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(data) });
    if (url.includes('/auth/v1/')) {
      return json({ access_token: 'fake', token_type: 'bearer', expires_in: 3600, refresh_token: 'fake', user: { id: '00000000-0000-0000-0000-000000000001', email: null } });
    }
    if (url.includes('/rest/v1/')) {
      if (method === 'GET') return json([]);
      return json([]);
    }
    return json({});
  });

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(800);

  const login = page.locator('#loginName');
  if (await login.isVisible().catch(() => false)) {
    await login.fill('TestUser');
    await page.locator('#loginContinue').click();
    await page.waitForTimeout(300);
  }
  const backdrop = page.locator('#modalBackdrop.open');
  if (await backdrop.isVisible().catch(() => false)) {
    const close = page.locator('#modalXClose');
    if (await close.isVisible().catch(() => false)) await close.click();
    await page.waitForTimeout(200);
  }
}

async function collectLayoutIssues(page) {
  return await page.evaluate(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const docOverflow = Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const bodyOverflow = Math.max(0, document.body.scrollWidth - document.body.clientWidth);
    const issues = [];
    const add = (type, el, extra = {}) => {
      const r = el.getBoundingClientRect();
      issues.push({
        type,
        tag: el.tagName.toLowerCase(),
        id: el.id || null,
        classes: (el.className && typeof el.className === 'string') ? el.className.slice(0, 80) : null,
        text: (el.innerText || '').trim().slice(0, 40),
        rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
        ...extra,
      });
    };
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && parseFloat(s.opacity || '1') > 0;
    };
    const inViewportish = (r) => r.bottom > -50 && r.top < vh + 50 && r.right > -50 && r.left < vw + 50;

    document.querySelectorAll('body *').forEach((el) => {
      if (!visible(el)) return;
      const r = el.getBoundingClientRect();
      if (!inViewportish(r)) return;
      if (el.closest('.bg-fx')) return;
      if (r.right > vw + 2 || r.left < -2) add('overflow-viewport', el, { vw, vh });
    });

    document.querySelectorAll('.modal-backdrop.open .modal').forEach((modal) => {
      const r = modal.getBoundingClientRect();
      if (r.left < -1 || r.top < -1 || r.right > vw + 1 || r.bottom > vh + 1) add('modal-clipped', modal, { vw, vh });
      modal.querySelectorAll('input[type="range"], select, .settings-volume').forEach((ctrl) => {
        const card = ctrl.closest('.settings-card,.modal,.chat-compose,.admin-card,.admin-console,.admin-actions');
        if (!card) return;
        const cr = ctrl.getBoundingClientRect();
        const pr = card.getBoundingClientRect();
        if (cr.left < pr.left - 2 || cr.right > pr.right + 2 || cr.top < pr.top - 2 || cr.bottom > pr.bottom + 2) {
          add('control-outside-container', ctrl, { container: (card.className || '').toString().slice(0, 60) });
        }
      });
    });

    const clickables = [...document.querySelectorAll('button, [role="button"], a, input, select')].filter((el) => {
      if (!visible(el)) return false;
      const r = el.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return false;
      if (!inViewportish(r)) return false;
      if (el.closest('.bg-fx')) return false;
      const backdrop = el.closest('.modal-backdrop');
      if (backdrop && !backdrop.classList.contains('open')) return false;
      const drawer = el.closest('.admin-drawer');
      if (drawer && !drawer.classList.contains('open')) return false;
      return true;
    });

    for (let i = 0; i < clickables.length; i++) {
      for (let j = i + 1; j < clickables.length; j++) {
        const a = clickables[i];
        const b = clickables[j];
        if (a.contains(b) || b.contains(a)) continue;
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        const ix = Math.max(0, Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left));
        const iy = Math.max(0, Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top));
        const area = ix * iy;
        const minArea = Math.min(ra.width * ra.height, rb.width * rb.height);
        if (area > 20 && area / Math.max(1, minArea) > 0.25) {
          add('overlap-clickables', a, { with: { id: b.id || null, classes: (b.className || '').toString().slice(0, 60), text: (b.innerText || '').trim().slice(0, 30) } });
        }
      }
    }

    const blocked = [];
    for (const el of clickables) {
      const r = el.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      if (x < 0 || y < 0 || x > vw || y > vh) {
        blocked.push({ id: el.id || null, reason: 'outside-viewport', rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) } });
        continue;
      }
      const top = document.elementFromPoint(x, y);
      if (!top) continue;
      if (top === el || el.contains(top) || top.contains(el)) continue;
      const topBtn = top.closest('button,a,input,select,[role="button"]');
      if (topBtn && (topBtn === el || el.contains(topBtn))) continue;
      blocked.push({ id: el.id || null, text: (el.innerText || '').trim().slice(0, 30), coveredBy: { tag: top.tagName.toLowerCase(), id: top.id || null, classes: (top.className || '').toString().slice(0, 60) }, rect: { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) } });
    }

    return { vw, vh, docOverflow, bodyOverflow, issues, blocked: blocked.slice(0, 40), clickableCount: clickables.length };
  });
}

async function safeShot(page, name) {
  const file = path.join(outDir, name);
  await page.screenshot({ path: file, fullPage: true });
  return file;
}

test.describe('Visual regression (no productive CSS changes)', () => {
  for (const vp of viewports) {
    test(`layout + screenshots @ ${vp.name}`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
      const page = await context.newPage();
      const consoleErrors = [];
      page.on('pageerror', (err) => consoleErrors.push(String(err)));
      page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });

      await seedAndGoto(page);
      const mainShot = await safeShot(page, `${vp.name}-main.png`);
      const mainReport = await collectLayoutIssues(page);

      await page.locator('#settingsBtn').click({ timeout: 5000 });
      await page.waitForTimeout(400);
      const settingsShot = await safeShot(page, `${vp.name}-settings.png`);
      const settingsReport = await collectLayoutIssues(page);

      const sfxToggle = page.locator('#settingsSfx');
      if (await sfxToggle.isVisible().catch(() => false)) await sfxToggle.click({ timeout: 3000 }).catch(() => {});
      const range = page.locator('#sfxVolumeRange');
      if (await range.isVisible().catch(() => false)) {
        const box = await range.boundingBox();
        if (box) await page.mouse.click(box.x + box.width * 0.7, box.y + box.height / 2);
      }
      const theme = page.locator('#settingsTheme');
      if (await theme.isVisible().catch(() => false)) await theme.selectOption('classic-gold').catch(() => {});
      await page.waitForTimeout(200);
      const settingsAfterShot = await safeShot(page, `${vp.name}-settings-after-interaction.png`);

      await page.locator('#modalXClose').click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(200);

      await page.locator('#chatBtn').click({ timeout: 5000 });
      await page.waitForTimeout(400);
      const chatShot = await safeShot(page, `${vp.name}-chat.png`);
      const chatReport = await collectLayoutIssues(page);
      await page.locator('#modalXClose').click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(200);

      await page.locator('#leaderboardBtn').click({ timeout: 5000 });
      await page.waitForTimeout(500);
      const lbShot = await safeShot(page, `${vp.name}-leaderboard.png`);
      const lbReport = await collectLayoutIssues(page);
      await page.locator('#modalXClose').click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(200);

      await page.locator('#adminToggle').click({ timeout: 5000 });
      await page.waitForTimeout(500);
      const adminPass = page.locator('#adminPasswordInput');
      if (await adminPass.isVisible().catch(() => false)) {
        await safeShot(page, `${vp.name}-admin-login.png`);
        await page.locator('#modalXClose').click({ timeout: 3000 }).catch(() => {});
      } else {
        await safeShot(page, `${vp.name}-admin-drawer.png`);
      }
      const adminReport = await collectLayoutIssues(page);

      await page.locator('#closeAdmin').click({ timeout: 3000 }).catch(() => {});
      await page.locator('#betUp').click({ timeout: 3000 }).catch(() => {});
      await page.locator('#betDown').click({ timeout: 3000 }).catch(() => {});
      await page.locator('#turboBtn').click({ timeout: 3000 }).catch(() => {});
      await page.locator('#turboBtn').click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(200);

      const report = { viewport: vp, mainReport, settingsReport, chatReport, lbReport, adminReport, consoleErrors: consoleErrors.slice(0, 30), screenshots: { mainShot, settingsShot, settingsAfterShot, chatShot, lbShot } };
      fs.writeFileSync(path.join(outDir, `${vp.name}-report.json`), JSON.stringify(report, null, 2));

      expect(mainReport.docOverflow, 'main doc horizontal overflow').toBeLessThanOrEqual(2);
      expect(settingsReport.docOverflow, 'settings doc horizontal overflow').toBeLessThanOrEqual(2);
      expect(chatReport.docOverflow, 'chat doc horizontal overflow').toBeLessThanOrEqual(2);
      expect(lbReport.docOverflow, 'leaderboard doc horizontal overflow').toBeLessThanOrEqual(2);

      await context.close();
    });
  }
});
