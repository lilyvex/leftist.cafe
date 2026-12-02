/**
 * @typedef {{
 *   title: string;
 *   date: string;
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

const posts = Object.entries(allPosts).map(([path, module]) => {
    const slug = path.slice(path.lastIndexOf('/') + 1).replace(/\.svx$/, '');
    return {
        slug,
        component: module.default,
        ...module.metadata
    };
});

// Sort posts by date (newest first)
posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export function listPosts() {
    return posts
        .filter((post) => !post.draft || post.draftVisible)
        .map(({ component, draftVisible, ...metadata }) => metadata);
}

/** @param {string} slug */
export function getPost(slug) {
    return posts.find((post) => post.slug === slug && (!post.draft || post.draftVisible));
}