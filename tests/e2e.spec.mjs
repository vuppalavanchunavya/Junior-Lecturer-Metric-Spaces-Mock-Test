// End-to-end tests (Playwright). Local: npx playwright test   Live site: BASE_URL=https://... npx playwright test
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('../js/questions.js', import.meta.url), 'utf8'), ctx);
const KEYS = ctx.window.QUESTIONS.map((q) => q.a);

let consoleErrors;
test.beforeEach(async ({ page }) => {
  consoleErrors = [];
  page.on('pageerror', (e) => consoleErrors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  await page.goto('./');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
});
test.afterEach(() => expect(consoleErrors, consoleErrors.join('\n')).toEqual([]));

const start = async (page) => {
  await expect(page.getByTestId('start')).toBeDisabled();
  await page.getByTestId('agree').check();
  await page.getByTestId('start').click();
  await expect(page.locator('#exam')).toBeVisible();
};
const openPaletteIfNeeded = async (page) => {
  const open = await page.locator('#palette.open').count();
  if (!open && await page.getByTestId('palette-toggle').isVisible()) await page.getByTestId('palette-toggle').click();
};
const status = (page, n) => page.getByTestId(`pal-${n}`).getAttribute('data-status');

test('full exam flow: answer, mark, navigate, refresh, submit, score and explanations', async ({ page }) => {
  await start(page);
  await expect(page.getByTestId('timer')).toHaveText(/^(60:00|59:5\d)$/);
  await expect(page.getByTestId('qno')).toHaveText('Question 1 of 50');
  // answers must NOT be in the DOM before submission
  expect(await page.locator('#results').innerText()).not.toContain('Correct answer');

  // Q1 correct (key), Q2 wrong, Q3 skipped, Q4 answered+marked, Q5 marked only, rest of 6..20 correct
  await page.getByTestId(`opt-${KEYS[0]}`).click();
  await page.getByTestId('next').click();
  await page.getByTestId(`opt-${(KEYS[1] + 1) % 4}`).click();
  await page.getByTestId('next').click();
  await page.getByTestId('next').click(); // Q3 visited, not answered
  await page.getByTestId(`opt-${KEYS[3]}`).click();
  await page.getByTestId('mark').click(); // Q4 answered & marked -> moves to Q5
  await expect(page.getByTestId('qno')).toHaveText('Question 5 of 50');
  await page.getByTestId('mark').click(); // Q5 marked only -> Q6
  for (let i = 5; i < 20; i++) { await page.getByTestId(`opt-${KEYS[i]}`).click(); await page.getByTestId('next').click(); }

  await openPaletteIfNeeded(page);
  expect(await status(page, 1)).toBe('ans');
  expect(await status(page, 3)).toBe('na');
  expect(await status(page, 4)).toBe('amr');
  expect(await status(page, 5)).toBe('mr');
  expect(await status(page, 30)).toBe('nv');
  await expect(page.getByTestId('count-ans')).toContainText('17');
  await expect(page.getByTestId('count-amr')).toContainText('1');
  await expect(page.getByTestId('count-mr')).toContainText('1');
  await expect(page.getByTestId('count-na')).toContainText('2'); // Q3 and current Q21

  // palette navigation + previous + single selection + clear response
  await page.getByTestId('pal-2').click();
  await expect(page.getByTestId('qno')).toHaveText('Question 2 of 50');
  await expect(page.locator('input[name="opt"]:checked')).toHaveCount(1);
  await page.getByTestId('prev').click();
  await expect(page.getByTestId('qno')).toHaveText('Question 1 of 50');
  await openPaletteIfNeeded(page);
  await page.getByTestId('pal-21').click();
  await page.getByTestId('opt-0').click();
  await page.getByTestId('clear').click();
  await expect(page.locator('input[name="opt"]:checked')).toHaveCount(0);

  // refresh keeps answers and the running timer
  const before = await page.getByTestId('timer').innerText();
  await page.reload();
  await expect(page.locator('#exam')).toBeVisible();
  await openPaletteIfNeeded(page);
  expect(await status(page, 4)).toBe('amr');
  expect(await status(page, 2)).toBe('ans');
  const after = await page.getByTestId('timer').innerText();
  expect(after <= before).toBeTruthy();
  if (await page.locator('#scrim').isVisible()) { await page.locator('#scrim').click({ position: { x: 10, y: 300 } }); await expect(page.locator('#palette.open')).toHaveCount(0); }

  // submit with confirmation (cancel first)
  await openPaletteIfNeeded(page);
  await page.getByTestId('submit').click();
  await expect(page.getByTestId('confirm-modal')).toBeVisible();
  await page.getByTestId('cancel-submit').click();
  await expect(page.getByTestId('confirm-modal')).toBeHidden();
  await openPaletteIfNeeded(page);
  await page.getByTestId('submit').click();
  await page.getByTestId('confirm-submit').click();

  // expected: correct = Q1, Q4, Q6..Q20 = 17; wrong = Q2 = 1; unanswered = 32
  await expect(page.getByTestId('results')).toBeVisible();
  await expect(page.getByTestId('sc-correct')).toContainText('17');
  await expect(page.getByTestId('sc-wrong')).toContainText('1');
  await expect(page.getByTestId('sc-unanswered')).toContainText('32');
  await expect(page.getByTestId('sc-score')).toContainText('16.67 / 50');
  await expect(page.getByTestId('sc-raw')).toContainText('17 / 50');
  await expect(page.locator('#review .rq')).toHaveCount(50);
  await expect(page.locator('#review .rq .ex')).toHaveCount(50);
  await expect(page.getByTestId('rq-2')).toHaveClass(/wrong/);
  await expect(page.getByTestId('wrong-list')).toContainText('Q2');
  await expect(page.locator('#topicTable tbody tr')).toHaveCount(7);
  await expect(page.locator('#plan li')).toHaveCount(10);
  await expect(page.getByTestId('revision')).toContainText('Heine–Borel');
  await expect(page.getByTestId('pyq')).not.toBeEmpty();

  // filters
  await page.locator('#filters [data-f="wrong"]').click();
  await expect(page.locator('#review .rq:visible')).toHaveCount(1);
  await page.locator('#filters [data-f="unanswered"]').click();
  await expect(page.locator('#review .rq:visible')).toHaveCount(32);
  await page.locator('#filters [data-f="marked"]').click();
  await expect(page.locator('#review .rq:visible')).toHaveCount(2);

  // print layout shows every explanation and hides the controls
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('#review .rq:visible')).toHaveCount(50);
  await expect(page.getByTestId('retake')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });

  // result survives a refresh; retake goes back to a clean intro
  await page.reload();
  await expect(page.getByTestId('sc-correct')).toContainText('17');
  page.once('dialog', (d) => d.accept());
  await page.getByTestId('retake').click();
  await expect(page.locator('#intro')).toBeVisible();
  await start(page);
  await openPaletteIfNeeded(page);
  expect(await status(page, 2)).toBe('nv');
});

test('perfect paper scores 50/50', async ({ page }) => {
  await start(page);
  for (let i = 0; i < 50; i++) { await page.getByTestId(`opt-${KEYS[i]}`).click(); await page.getByTestId('next').click(); }
  if (await page.locator('#palette.open').count() === 0) await openPaletteIfNeeded(page);
  await page.getByTestId('submit').click();
  await page.getByTestId('confirm-submit').click();
  await expect(page.getByTestId('sc-score')).toContainText('50 / 50');
  await expect(page.getByTestId('weak-topics')).toContainText('No weak topic');
});

test('auto-submits when the stored deadline has passed (also after a refresh)', async ({ page }) => {
  await start(page);
  await page.getByTestId(`opt-${KEYS[0]}`).click();
  await page.evaluate(() => {
    const k = 'jl-metric-spaces-mock-v1';
    const s = JSON.parse(localStorage.getItem(k));
    s.deadline = Date.now() + 1500; // 1.5 s left
    localStorage.setItem(k, JSON.stringify(s));
  });
  await page.reload();
  await expect(page.getByTestId('results')).toBeVisible({ timeout: 8000 });
  await expect(page.locator('#autoNotice')).toBeVisible();
  await expect(page.getByTestId('sc-correct')).toContainText('1');
});
