import { test, expect } from '@playwright/test';
import { AI_TOOLS } from '../src/data/ai-tools';
import { SITE_EMAIL, SOCIAL_LINKS } from '../src/consts';

test('links page shows the Shorts profile, freebie form, and curated tools', async ({ page }) => {
  await page.goto('/links/');

  await expect(page).toHaveTitle(/Links — Benih Kode/);
  await expect(page.getByRole('heading', { name: 'Benih Kode — AI Explained in 30 Seconds', level: 1 })).toBeVisible();

  const subscribe = page.getByRole('link', { name: 'Subscribe on YouTube' });
  await expect(subscribe).toHaveAttribute('href', SOCIAL_LINKS.youtube);

  await expect(page.getByRole('heading', { name: 'Free: 1-Page AI Cheat Sheet + Practical Prompts' })).toBeVisible();
  const form = page.locator('form[data-nitro-form]');
  await expect(form).toHaveAttribute('data-list-id', '15241');
  await expect(form.locator('input[name="email"]')).toBeVisible();
  await expect(form.locator('input[name="first_name"]')).toBeVisible();
  await expect(form.locator('input[name="company"]')).toHaveAttribute('aria-hidden', 'true');
  await expect(page.locator('script[src="https://api.nitrosend.com/nitrosend-forms.js"]')).toHaveAttribute(
    'data-public-key',
    /^wpkey_live_/,
  );
  await expect(page.getByRole('link', { name: 'privacy policy' }).first()).toHaveAttribute('href', '/privacy/');

  await expect(page.getByRole('heading', { name: 'AI Tools I Use & Recommend' })).toBeVisible();
  for (const tool of AI_TOOLS) {
    const card = page.locator('.ai-tool-card', { hasText: tool.name });
    await expect(card.getByRole('heading', { name: tool.name })).toBeVisible();
    const cta = card.getByRole('link', { name: `Open ${tool.name}` });
    await expect(cta).toHaveAttribute('href', `/go/${tool.slug}/`);
    await expect(cta).toHaveAttribute('rel', 'sponsored nofollow noopener');
    await expect(cta).toHaveAttribute('target', '_blank');
  }
});

test('signup does not put contact details in the URL when Nitrosend is unavailable', async ({ page }) => {
  await page.route('https://api.nitrosend.com/nitrosend-forms.js', (route) => route.abort());
  await page.goto('/links/');

  const form = page.locator('form[data-nitro-form]');
  await expect(form).toHaveAttribute('method', 'post');
  await form.locator('input[name="email"]').fill('reader@example.com');
  await form.locator('button[type="submit"]').click({ force: true });

  await expect(page).toHaveURL(/\/links\/?$/);
  await expect(page.locator('[data-signup-unavailable]')).toBeVisible();
});

test('thanks page is noindex and offers cheat sheet access', async ({ page }) => {
  await page.goto('/links/thanks/');

  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.getByRole('heading', { name: /Thanks/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View the cheat sheet' })).toHaveAttribute('href', '/links/ai-cheat-sheet/');
  await expect(page.getByRole('link', { name: 'Download the PDF' })).toHaveAttribute(
    'href',
    '/downloads/ai-explained-cheat-sheet.pdf',
  );
});

test('cheat sheet page lists concepts, prompts, and the PDF download', async ({ page }) => {
  await page.goto('/links/ai-cheat-sheet/');

  await expect(page.getByRole('heading', { name: 'AI Explained in 30 Seconds', level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Tokens' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'RAG and tools' })).toBeVisible();
  await expect(page.locator('.prompt-list li')).toHaveCount(12);
  await expect(page.getByRole('link', { name: 'Download the 1-page PDF' })).toHaveAttribute(
    'href',
    '/downloads/ai-explained-cheat-sheet.pdf',
  );
});

test('site privacy page covers email, analytics, affiliates, and contact', async ({ page }) => {
  await page.goto('/privacy/');

  await expect(page).toHaveTitle(/Privacy Policy — BenihKode/);
  await expect(page.getByRole('heading', { name: 'Privacy Policy', level: 1 })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Email signups' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Analytics' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Affiliate links' })).toBeVisible();
  const contact = page.locator('#main-content').getByRole('link', { name: SITE_EMAIL });
  await expect(contact).toHaveAttribute('href', `mailto:${SITE_EMAIL}`);
});

test('go stubs refresh to the official tool URL', async ({ request }) => {
  const response = await request.get('/go/chatgpt/');
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  expect(html).toContain('noindex');
  expect(html).toContain('https://chatgpt.com/');
  expect(html).toContain('http-equiv="refresh"');
});

test('cheat sheet PDF is published as a static download', async ({ request }) => {
  const response = await request.get('/downloads/ai-explained-cheat-sheet.pdf');
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toMatch(/pdf/);
});
