import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require(
  '/home/mykhailo-zhuk/.local/share/mise/installs/npm-playwright/latest/node_modules/playwright',
);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, '..');
const PORT = 4103;
const BASE_URL = `http://localhost:${PORT}`;

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server not ready yet
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function run() {
  const server = spawn(path.join(WEB_DIR, 'node_modules/.bin/next'), ['start', '-p', String(PORT)], {
    cwd: WEB_DIR,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  let browser;
  try {
    await waitForServer(BASE_URL);

    browser = await chromium.launch({
      executablePath: '/usr/bin/chromium',
      args: ['--no-sandbox'],
    });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();

    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(`console.error: ${msg.text()}`);
      }
    });
    page.on('pageerror', (err) => {
      errors.push(`pageerror: ${err.message}`);
    });

    // 1. Home page loads in English by default
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    const defaultH1 = await page.locator('#hero-h').textContent();
    assert.equal(defaultH1?.trim(), 'Find your gym training partner');
    const defaultLang = await page.evaluate(() => document.documentElement.lang);
    assert.equal(defaultLang, 'en');

    // 2. Switch language via <select class="lang-select"> to Ukrainian and back to English
    const langSelect = page.locator('select.lang-select');
    await langSelect.selectOption('uk');
    await page.waitForFunction(() => document.documentElement.lang === 'uk');
    const ukH1 = await page.locator('#hero-h').textContent();
    assert.equal(ukH1?.trim(), 'Пошук партнера у спортзал');

    await langSelect.selectOption('en');
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    const enH1 = await page.locator('#hero-h').textContent();
    assert.equal(enH1?.trim(), 'Find your gym training partner');

    // 3. Navigate to /register and fill registration form -> redirects to /onboarding
    await page.goto(`${BASE_URL}/register`, { waitUntil: 'networkidle' });
    await page.fill('#reg-name', 'Taras Shevchenko');
    await page.fill('#reg-email', 'taras.e2e@gymbros.dev');
    await page.fill('#reg-password', 'password123');
    await page.selectOption('#reg-gym', 'podil');
    await Promise.all([
      page.waitForURL('**/onboarding'),
      page.click('button[type="submit"]'),
    ]);

    // 4. Complete 4-step onboarding -> navigate to /matches
    await page.locator('.app-choice').first().click(); // Step 1: Goal
    await page.getByRole('button', { name: 'Next' }).click();
    await page.locator('.app-choice').nth(1).click(); // Step 2: Level
    await page.getByRole('button', { name: 'Next' }).click();
    await page.locator('.app-choice').nth(2).click(); // Step 3: Schedule
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Show partners' }).click(); // Step 4: Gym pre-filled

    await Promise.all([
      page.waitForURL('**/matches'),
      page.locator('main a[href="/matches"]').first().click(),
    ]);

    // 5. Verify /matches
    const matchesH1 = await page.locator('main h1').textContent();
    assert.equal(matchesH1?.trim(), 'Training partners');
    const partnerCardsCount = await page.locator('.app-cards > *').count();
    assert.ok(partnerCardsCount > 0, 'Expected partner cards on /matches');

    // 6. Verify /pairs
    await page.goto(`${BASE_URL}/pairs`, { waitUntil: 'networkidle' });
    const pairsH1 = await page.locator('main h1').textContent();
    assert.equal(pairsH1?.trim(), 'My pairs');

    // 7. Verify /chat
    await page.goto(`${BASE_URL}/chat`, { waitUntil: 'networkidle' });
    const chatH1 = await page.locator('main h1').textContent();
    assert.equal(chatH1?.trim(), 'Chats');

    assert.deepEqual(errors, [], `Expected 0 console/page errors, got: ${errors.join('; ')}`);
    console.log('E2E PASS: 7/7 checks passed with 0 console/page errors');
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error('E2E FAIL:', err);
  process.exit(1);
});
