const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('http://127.0.0.1:4173/templates/sbti-result/template.html');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: '/tmp/ai-enemy-home.png', fullPage: true });
  await page.locator('#startBtn').click();

  for (let i = 0; i < 12; i += 1) {
    const options = page.locator('.options').last().locator('.option');
    await options.nth(i % 3).waitFor({ state: 'visible' });
    await options.nth(i % 3).click();
    if (i < 11) {
      await page.waitForFunction(expected => document.querySelectorAll('.options').length === expected, i + 2);
    }
  }

  await page.locator('#resultScreen:not(.hidden)').waitFor({ timeout: 8000 });
  const ranks = await page.locator('.rank-row').count();
  const persona = (await page.locator('#personaName').textContent()).trim();
  const best = (await page.locator('#bestName').textContent()).trim();
  const worst = (await page.locator('#worstName').textContent()).trim();
  const radar = await page.locator('#radar polygon').count();
  await page.screenshot({ path: '/tmp/ai-enemy-result.png', fullPage: true });
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#posterBtn').click();
  const download = await downloadPromise;
  const posterPath = await download.path();

  if (ranks !== 8) throw new Error(`Expected 8 model ranks, got ${ranks}`);
  if (!persona || !best || !worst) throw new Error('Result identity fields are empty');
  if (best === worst) throw new Error('Best and worst models must differ');
  if (radar < 4) throw new Error('Radar chart was not rendered');
  if (!posterPath || !download.suggestedFilename().endsWith('.png')) throw new Error('Poster PNG was not generated');
  if (errors.length) throw new Error(`Browser errors: ${errors.join(' | ')}`);

  const desktop = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await desktop.goto('http://127.0.0.1:4173/templates/sbti-result/template.html');
  await desktop.waitForLoadState('networkidle');
  const columns = await desktop.locator('#modelGrid').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  await desktop.screenshot({ path: '/tmp/ai-enemy-desktop.png', fullPage: true });
  if (columns !== 8) throw new Error(`Expected 8 desktop roster columns, got ${columns}`);

  console.log(JSON.stringify({ persona, best, worst, ranks, radar, poster: download.suggestedFilename(), screenshots: ['/tmp/ai-enemy-home.png', '/tmp/ai-enemy-result.png', '/tmp/ai-enemy-desktop.png'] }));
  await browser.close();
})().catch(error => {
  console.error(error);
  process.exit(1);
});
