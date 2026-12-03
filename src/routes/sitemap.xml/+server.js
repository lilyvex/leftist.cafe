import { listPosts } from '$lib/blog.js';
import { SITE_URL } from '$lib/site.js';

export const prerender = true;

/** @param {string} value */
function escapeXml(value) {
	/** @type {Record<string, string>} */
	const entities = {
		'&': '&amp;',
		'<': '&lt;',
		'>': '&gt;',
		'"': '&quot;',
		"'": '&apos;'
	};

	return value.replace(/[&<>"']/g, (character) => entities[character]);
}

/** @type {import('./$types').RequestHandler} */
export function GET() {
	const urls = [
		new URL('/', SITE_URL).href,
		new URL('/blog', SITE_URL).href,
		...listPosts()
			.filter((post) => !post.draft)
			.map((post) => new URL(`/blog/${encodeURIComponent(post.slug)}`, SITE_URL).href)
	];
	const entries = urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n');
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
}
