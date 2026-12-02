import tailwindcss from '@tailwindcss/vite';
import adapter from './adapter-static.js';
import { mdsvex } from 'mdsvex';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import footnotes from './src/lib/footnotes.js';
import postMarkdown from './src/lib/post-markdown.js';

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
					remarkPlugins: [footnotes, postMarkdown]
				})
			],
			extensions: ['.svelte', '.svx', '.md'],
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) => filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	]
});
