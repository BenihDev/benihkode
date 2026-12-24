export interface CheatSheetConcept {
	term: string;
	blurb: string;
}

export interface CheatSheetPrompt {
	label: string;
	use: string;
	text: string;
}

export const CHEAT_SHEET_TITLE = 'AI Explained in 30 Seconds';
export const CHEAT_SHEET_SUBTITLE = 'A 1-page cheat sheet from Benih Kode';

export const CHEAT_SHEET_CONCEPTS: CheatSheetConcept[] = [
	{
		term: 'Tokens',
		blurb:
			'Models read text as tokens — word pieces, not whole words. “unbelievable” may be 3 tokens. Shorter, clearer prompts leave more room for the answer.',
	},
	{
		term: 'Context window',
		blurb:
			'The model only “sees” a fixed window of tokens: your prompt, pasted notes, and its reply. Overflow gets dropped, so put the goal and the key facts first.',
	},
	{
		term: 'Temperature',
		blurb:
			'Low temperature stays focused and repeatable (code, facts). Higher temperature wanders more (brainstorming, names, variations). Start low when accuracy matters.',
	},
	{
		term: 'Hallucinations',
		blurb:
			'A fluent answer can still be wrong. Models predict likely text; they do not look things up unless you give them sources or tools. Ask for uncertainty and citations.',
	},
	{
		term: 'Prompting basics',
		blurb:
			'Name the role, the task, the constraints, and the output format. One job per prompt beats a vague paragraph. Show an example when the shape of the answer matters.',
	},
	{
		term: 'RAG and tools',
		blurb:
			'RAG retrieves your documents, then the model writes from those snippets. Tools let it search, calculate, or run code. Both beat hoping the model memorized the truth.',
	},
];

export const CHEAT_SHEET_PROMPTS: CheatSheetPrompt[] = [
	{
		label: 'Learn',
		use: '30-second explainer',
		text: 'Explain [concept] in 30 seconds for a curious beginner. Use one analogy, then one concrete example. End with the one mistake beginners make.',
	},
	{
		label: 'Learn',
		use: 'Quiz me',
		text: 'Teach me [topic] in 5 short bullets. Then quiz me with 3 questions, wait for my answers, and correct anything I miss.',
	},
	{
		label: 'Code',
		use: 'Write a function',
		text: 'Write a [language] function that [does X]. Include types, a short comment on the approach, and 2 example calls. Prefer readable code over clever code.',
	},
	{
		label: 'Code',
		use: 'Review this code',
		text: 'Review this code for bugs, edge cases, and readability. List issues by severity, then show a minimal patch. Do not rewrite unrelated parts.\n\n[paste code]',
	},
	{
		label: 'Debug',
		use: 'Fix this error',
		text: 'I hit this error:\n[paste error]\n\nHere is the relevant code and what I already tried:\n[paste context]\n\nGive the most likely cause, how to confirm it, and the smallest fix.',
	},
	{
		label: 'Write',
		use: 'Clear first draft',
		text: 'Write a [email / post / script] about [topic] for [audience]. Tone: [plain / warm / direct]. Length: [N] words. Start with the point, then the ask.',
	},
	{
		label: 'Write',
		use: 'Tighten my draft',
		text: 'Edit this draft for clarity. Keep my meaning and voice. Cut filler, shorten sentences, and flag any claim that needs a source.\n\n[paste draft]',
	},
	{
		label: 'Summarize',
		use: 'Five bullets',
		text: 'Summarize the text below in 5 bullets: the claim, the evidence, the caveat, what to do next, and one open question.\n\n[paste text]',
	},
	{
		label: 'Summarize',
		use: 'Action items',
		text: 'Extract action items from these notes. For each item: owner, next step, and deadline if mentioned. Skip discussion that is not a task.\n\n[paste notes]',
	},
	{
		label: 'Research',
		use: 'Brief with uncertainty',
		text: 'Give me a research brief on [question]. Separate confirmed facts, reasonable inferences, and unknowns. Cite sources. If evidence is thin, say so.',
	},
	{
		label: 'Research',
		use: 'Compare options',
		text: 'Compare [A] vs [B] for [goal]. Use a table: strengths, weaknesses, cost, and when I should pick each. End with a recommendation and the main tradeoff.',
	},
	{
		label: 'Plan',
		use: 'Messy idea to spec',
		text: 'Turn this messy idea into a one-page spec: problem, audience, must-have features, out of scope, and a 5-step first version.\n\n[paste idea]',
	},
];
