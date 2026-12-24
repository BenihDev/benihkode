export interface AiTool {
	slug: string;
	name: string;
	tagline: string;
	category: string;
	/** Destination URL. Swap in an affiliate URL later and set `affiliate: true`. */
	url: string;
	affiliate: boolean;
}

/**
 * Curated starter list for /links. Official product URLs today so affiliate
 * destinations can replace `url` without changing cards or /go/<slug>/ routes.
 */
export const AI_TOOLS: AiTool[] = [
	{
		slug: 'chatgpt',
		name: 'ChatGPT',
		tagline: 'Everyday assistant for drafting, explaining, and iterating on ideas.',
		category: 'Assistant',
		url: 'https://chatgpt.com/',
		affiliate: false,
	},
	{
		slug: 'claude',
		name: 'Claude',
		tagline: 'Careful long-form reasoning, writing, and document analysis.',
		category: 'Assistant',
		url: 'https://claude.ai/',
		affiliate: false,
	},
	{
		slug: 'perplexity',
		name: 'Perplexity',
		tagline: 'Answer engine that cites sources while you research.',
		category: 'Research',
		url: 'https://www.perplexity.ai/',
		affiliate: false,
	},
	{
		slug: 'cursor',
		name: 'Cursor',
		tagline: 'AI-native code editor for shipping software faster.',
		category: 'Coding',
		url: 'https://cursor.com/',
		affiliate: false,
	},
	{
		slug: 'elevenlabs',
		name: 'ElevenLabs',
		tagline: 'Realistic AI voice generation for narration and Shorts.',
		category: 'Voice',
		url: 'https://elevenlabs.io/',
		affiliate: false,
	},
	{
		slug: 'gemini',
		name: 'Gemini',
		tagline: 'Google’s multimodal assistant for search, docs, and images.',
		category: 'Assistant',
		url: 'https://gemini.google.com/',
		affiliate: false,
	},
];

export function goHref(slug: string): string {
	return `/go/${slug}/`;
}

export function getAiTool(slug: string): AiTool | undefined {
	return AI_TOOLS.find((tool) => tool.slug === slug);
}
