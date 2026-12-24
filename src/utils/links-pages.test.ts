import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { NITROSEND_CHEAT_SHEET_LIST_ID, NITROSEND_WEBSITE_KEY_FALLBACK, SITE_EMAIL, SOCIAL_LINKS } from '../consts.ts';

test('YouTube is listed in SOCIAL_LINKS for the Shorts channel', () => {
	assert.equal(SOCIAL_LINKS.youtube, 'https://www.youtube.com/@benihkode');
});

test('Nitrosend signup uses the public website key fallback, never a secret key', async () => {
	const source = await readFile('src/components/EmailSignup.astro', 'utf8');
	assert.match(source, /data-nitro-form/);
	assert.match(source, /data-list-id=\{NITROSEND_CHEAT_SHEET_LIST_ID\}/);
	assert.equal(NITROSEND_CHEAT_SHEET_LIST_ID, '15241');
	assert.match(source, /name="email"/);
	assert.match(source, /name="first_name"/);
	assert.match(source, /data-nitro-message/);
	assert.match(
		source,
		/<input type="text" name="company" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"\s*\/?>/,
	);
	assert.match(source, /https:\/\/api\.nitrosend\.com\/nitrosend-forms\.js/);
	assert.match(source, /PUBLIC_NITROSEND_WEBSITE_KEY \|\| NITROSEND_WEBSITE_KEY_FALLBACK/);
	assert.equal(NITROSEND_WEBSITE_KEY_FALLBACK.startsWith('wpkey_live_'), true);
	assert.equal(source.includes('nskey_live_'), false);
	assert.match(source, /nitro:success/);
	assert.match(source, /\/links\/thanks\//);
	assert.match(source, /method="post"/);
	assert.match(source, /data-signup-unavailable/);
	assert.match(source, /event\.preventDefault\(\)/);
});

test('site privacy page reads the contact address from SITE_EMAIL', async () => {
	const source = await readFile('src/pages/privacy.astro', 'utf8');
	assert.match(source, /SITE_EMAIL/);
	assert.equal(source.includes(SITE_EMAIL), false);
	assert.match(source, /Nitrosend/);
	assert.match(source, /Vercel Analytics/);
	assert.match(source, /affiliate/i);
});

test('thanks page is marked noindex and links to the cheat sheet assets', async () => {
	const source = await readFile('src/pages/links/thanks.astro', 'utf8');
	assert.match(source, /noindex=\{true\}/);
	assert.match(source, /\/links\/ai-cheat-sheet\//);
	assert.match(source, /CHEAT_SHEET_PDF_HREF/);
});

test('go stubs stay noindex and refresh to the tool URL', async () => {
	const source = await readFile('src/pages/go/[slug].astro', 'utf8');
	assert.match(source, /getStaticPaths/);
	assert.match(source, /noindex/);
	assert.match(source, /http-equiv="refresh"/);
	assert.match(source, /AI_TOOLS/);
});
