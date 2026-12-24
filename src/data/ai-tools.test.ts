import test from 'node:test';
import assert from 'node:assert/strict';
import { AI_TOOLS, getAiTool, goHref } from './ai-tools.ts';

test('curated AI tools have unique slugs, official https URLs, and affiliate disabled', () => {
	assert.ok(AI_TOOLS.length >= 5 && AI_TOOLS.length <= 6, 'expected 5–6 starter tools');

	const slugs = AI_TOOLS.map((tool) => tool.slug);
	assert.equal(new Set(slugs).size, slugs.length);

	for (const tool of AI_TOOLS) {
		assert.match(tool.slug, /^[a-z0-9-]+$/);
		assert.ok(tool.name.length > 0);
		assert.ok(tool.tagline.length > 0);
		assert.ok(tool.category.length > 0);
		assert.equal(tool.affiliate, false);
		assert.match(tool.url, /^https:\/\//);
		assert.equal(goHref(tool.slug), `/go/${tool.slug}/`);
		assert.equal(getAiTool(tool.slug)?.name, tool.name);
	}
});

test('starter list includes the core tools named for the links page', () => {
	for (const slug of ['chatgpt', 'claude', 'perplexity', 'cursor', 'elevenlabs']) {
		assert.ok(getAiTool(slug), `missing ${slug}`);
	}
});
