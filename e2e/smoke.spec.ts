/**
 * TLM Smoke Tests — Playwright E2E
 * Flow: landing → demo modal → auth modal → leaderboard
 * Full authenticated flow is gated behind TEST_USER_EMAIL / TEST_USER_PASSWORD env vars.
 */
import { test, expect } from '../playwright-fixture';

// ─── Landing page ────────────────────────────────────────────────────────────

test.describe('Landing page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('renders headline and primary CTAs', async ({ page }) => {
    // Headline words are split across elements — check at least one block
    await expect(page.getByText('LEADERSHIP', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: /BEGIN SIMULATION/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /View Demo/i })).toBeVisible();
  });

  test('system-online badge is visible', async ({ page }) => {
    await expect(page.getByText(/SYSTEM ONLINE/i)).toBeVisible();
  });

  test('Leaderboard button opens leaderboard dialog', async ({ page }) => {
    // There may be multiple Leaderboard buttons; click the first visible one
    await page.getByRole('button', { name: /Leaderboard/i }).first().click();
    await expect(page.locator('[role="dialog"]')).toBeVisible({ timeout: 8_000 });
    await page.keyboard.press('Escape');
    await expect(page.locator('[role="dialog"]')).not.toBeVisible({ timeout: 5_000 });
  });
});

// ─── Demo modal ──────────────────────────────────────────────────────────────

test.describe('Demo modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('opens on "View Demo" click and can be closed', async ({ page }) => {
    await page.getByRole('button', { name: /View Demo/i }).click();
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible({ timeout: 8_000 });
    // Dismiss with Escape
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible({ timeout: 5_000 });
  });
});

// ─── Auth modal ──────────────────────────────────────────────────────────────

test.describe('Auth modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('opens on "BEGIN SIMULATION" click', async ({ page }) => {
    await page.getByRole('button', { name: /BEGIN SIMULATION/i }).click();
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible({ timeout: 8_000 });
    await expect(dialog.locator('input[type="email"]').first()).toBeVisible({ timeout: 5_000 });
  });

  test('"Operator Access" nav button also opens auth modal', async ({ page }) => {
    await page.getByRole('button', { name: /Operator Access/i }).click();
    await expect(page.locator('[role="dialog"]')).toBeVisible({ timeout: 8_000 });
  });
});

// ─── Full authenticated smoke (needs TEST_USER_EMAIL + TEST_USER_PASSWORD) ───

test.describe('Authenticated smoke', () => {
  test('login → start new session → submit one decision', async ({ page }) => {
    const email    = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    if (!email || !password) {
      console.log('Skipping authenticated smoke: TEST_USER_EMAIL / TEST_USER_PASSWORD not set');
      test.skip();
    }

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Open auth modal
    await page.getByRole('button', { name: /BEGIN SIMULATION/i }).click();
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible({ timeout: 8_000 });

    // Fill credentials
    await dialog.locator('input[type="email"]').fill(email!);
    await dialog.locator('input[type="password"]').fill(password!);
    await dialog.getByRole('button', { name: /sign in/i }).click();

    // Welcome / session-choice screen
    await expect(page.getByText(/welcome back/i)).toBeVisible({ timeout: 15_000 });

    // Start a new simulation (clears any existing session)
    await page.getByText(/new simulation/i).click();

    // Initialization wizard — assert it rendered
    await expect(page.getByText(/simulation/i)).toBeVisible({ timeout: 8_000 });

    // ── Wizard: step through minimal fields ──────────────────────────────
    // Country input (first text input or combobox visible)
    const countryInput = page.locator('input[placeholder*="country" i], input[placeholder*="search" i]').first();
    if (await countryInput.isVisible({ timeout: 3_000 }).catch(() => false)) {
      await countryInput.fill('United States');
      await page.getByText('United States').first().click().catch(() => {});
    }

    // Advance through wizard steps until dashboard is visible or we hit "Play"
    for (let step = 0; step < 6; step++) {
      const next = page
        .getByRole('button', { name: /next|continue|proceed|launch|begin|start/i })
        .first();
      if (await next.isVisible({ timeout: 2_000 }).catch(() => false)) {
        await next.click();
      } else {
        break;
      }
    }

    // Dashboard — wait for challenge card / loading indicator
    await expect(
      page.getByText(/GENERATING AI CHALLENGE/i).or(page.getByText(/DAY 1/i))
    ).toBeVisible({ timeout: 20_000 });

    // Wait for challenge to fully load (loading spinner gone)
    await expect(page.getByText(/GENERATING AI CHALLENGE/i)).not.toBeVisible({ timeout: 30_000 });

    // Submit first decision (click the first available decision button)
    const decisionButton = page.locator('[data-testid="option-button"], button').filter({
      hasText: /^[A-E]$/,
    }).first();

    if (await decisionButton.isVisible({ timeout: 5_000 }).catch(() => false)) {
      await decisionButton.click();
      // Confirm button if present
      const confirm = page.getByRole('button', { name: /confirm|submit|execute/i }).first();
      if (await confirm.isVisible({ timeout: 3_000 }).catch(() => false)) {
        await confirm.click();
      }
    } else {
      // Fallback: click any visible option-like button in the challenge card
      await page.locator('button').filter({ hasText: /Take|Proceed|Hold|Restructure|Form/i }).first().click();
    }

    // After-Action Report (feedback modal)
    await expect(page.getByText(/After Action Report/i)).toBeVisible({ timeout: 15_000 });

    // Verify no critical console errors
    const errors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    // Short wait to capture any late errors
    await page.waitForTimeout(1_000);
    const criticalErrors = errors.filter(e =>
      !e.includes('favicon') && !e.includes('net::ERR') && !e.includes('ResizeObserver')
    );
    expect(criticalErrors).toHaveLength(0);
  });
});
