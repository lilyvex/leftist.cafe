/**
 * @typedef {{
 *   title: string;
 *   date: string;
 *   tags?: string[];
 *   description: string;
 *   author: string;
 *   draft?: boolean;
 *   draftVisible?: boolean;
 *   image?: string;
 *   imageAlt?: string;
 *   imageCredit?: string;
 *   imageCreditUrl?: string;
 * }} PostMetadata
 */

/** @typedef {{ default: import('svelte').Component; metadata: PostMetadata }} PostModule */

/** @type {Record<string, PostModule>} */
const allPosts = import.meta.glob('/src/posts/*.svx', { eager: true });

const monthNames = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
];

/** @param {string} date @param {string} slug */
function parsePostDate(date, slug) {
	if (typeof date !== 'string') {
		throw new Error(`Post "${slug}" is missing a date. Use "2 December, 2026" format.`);
	}

	const match = date.match(
		/^([1-9]|[12]\d|3[01]) (January|February|March|April|May|June|July|August|September|October|November|December), (\d{4})$/
	);

	if (!match) {
		throw new Error(`Post "${slug}" has an invalid date "${date}". Use "2 December, 2026" format.`);
	}

	const day = Number(match[1]);
	const month = monthNames.indexOf(match[2]);
	const year = Number(match[3]);
	const parsedDate = new Date(Date.UTC(year, month, day));

	if (
		year < 1000 ||
		parsedDate.getUTCFullYear() !== year ||
		parsedDate.getUTCMonth() !== month ||
		parsedDate.getUTCDate() !== day
	) {
		throw new Error(`Post "${slug}" has an invalid calendar date "${date}".`);
	}

	return `${match[3]}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

const posts = Object.entries(allPosts).map(([path, module]) => {
	const slug = path.slice(path.lastIndexOf('/') + 1).replace(/\.svx$/, '');
	const tags = module.metadata.tags ?? [];

	if (!Array.isArray(tags) || tags.some((tag) => typeof tag !== 'string' || !tag.trim())) {
		throw new Error(`Post "${slug}" has invalid tags. Use a list of non-empty strings.`);
	}

	return {
		...module.metadata,
		slug,
		component: module.default,
		dateISO: parsePostDate(module.metadata.date, slug),
		tags: [...new Set(tags.map((tag) => tag.trim()))]
	};
});

posts.sort((a, b) => b.dateISO.localeCompare(a.dateISO));

export function listPosts() {
    return posts
        .filter((post) => !post.draft || post.draftVisible)
        .map(({ component, draftVisible, ...metadata }) => metadata);
}

/** @param {string} slug */
export function getPost(slug) {
    return posts.find((post) => post.slug === slug && (!post.draft || post.draftVisible));
}