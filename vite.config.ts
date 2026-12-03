import tailwindcss from '@tailwindcss/vite';
import adapter from './adapter-static.js';
import hljs from 'highlight.js/lib/common';
import { mdsvex } from 'mdsvex';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import footnotes from './src/lib/footnotes.js';
import postMarkdown from './src/lib/post-markdown.js';

const escapeHtml = (code: string) =>
	code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const escapeSvelte = (code: string) =>
	code
		.replace(/{/g, '&#123;')
		.replace(/}/g, '&#125;')
		.replace(/`/g, '&#96;')
		.replace(/\\([trn])/g, '&#92;$1');

function highlightCode(code: string, language?: string | null) {
	const lang = language?.toLowerCase();
	const safeLang = lang && /^[a-z0-9_+-]+$/.test(lang) ? lang : undefined;
	const languageClass = safeLang ? ` language-${safeLang}` : '';
	const highlighted =
		safeLang && hljs.getLanguage(safeLang)
			? hljs.highlight(code, { language: safeLang }).value
			: escapeHtml(code);

	return `<pre${safeLang ? ` class="language-${safeLang}"` : ''}><code class="hljs${languageClass}">${escapeSvelte(highlighted)}</code></pre>`;
}

export default defineConfig({
	build: {
		cssMinify: false
	},
	resolve: {
		alias: {
			$lib: fileURLToPath(new URL('./src/lib', import.meta.url))
		}
	},
	plugins: [
		tailwindcss(),
		sveltekit({
			prerender: {
				handleUnseenRoutes: 'ignore'
			},
			preprocess: [
				mdsvex({
					extensions: ['.svx', '.md'],
					remarkPlugins: [footnotes, postMarkdown],
					highlight: { highlighter: highlightCode }
				})
			],
			extensions: ['.svelte', '.svx', '.md'],
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	]
});
