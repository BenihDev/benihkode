import test from 'node:test';
import assert from 'node:assert/strict';
import { CHEAT_SHEET_CONCEPTS, CHEAT_SHEET_PROMPTS } from './cheat-sheet.ts';

test('cheat sheet covers the core LLM concepts', () => {
	const terms = CHEAT_SHEET_CONCEPTS.map((concept) => concept.term.toLowerCase());
	for (const term of ['tokens', 'context window', 'temperature', 'hallucinations', 'prompting basics', 'rag and tools']) {
		assert.ok(terms.includes(term), `missing concept: ${term}`);
	}
});

test('cheat sheet includes 10–12 practical prompts across the requested jobs', () => {
	assert.ok(CHEAT_SHEET_PROMPTS.length >= 10 && CHEAT_SHEET_PROMPTS.length <= 12);
	const labels = new Set(CHEAT_SHEET_PROMPTS.map((prompt) => prompt.label));
	for (const label of ['Learn', 'Code', 'Write', 'Summarize', 'Debug', 'Research']) {
		assert.ok(labels.has(label), `missing prompt category: ${label}`);
	}
	for (const prompt of CHEAT_SHEET_PROMPTS) {
		assert.ok(prompt.text.length > 40);
	}
});
