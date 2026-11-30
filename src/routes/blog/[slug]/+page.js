import { error } from '@sveltejs/kit';
import { getPost, listPosts } from '$lib/blog.js';

export const prerender = true;

/** @type {import('./$types').EntryGenerator} */
export function entries() {
	return listPosts().map(({ slug }) => ({ slug }));
}

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const post = getPost(params.slug);

	if (!post) {
		error(404, 'Post not found');
	}

	const { component, ...metadata } = post;
	return { post: metadata };
}
