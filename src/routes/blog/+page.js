import { listPosts } from '$lib/blog.js';

export const prerender = true;

/** @type {import('./$types').PageLoad} */
export function load() {
	return { posts: listPosts() };
}
