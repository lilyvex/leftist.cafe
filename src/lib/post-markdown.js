/**
 * @typedef {{
 *   type: string;
 *   depth?: number;
 *   value?: string;
 *   data?: { hName?: string; hProperties?: Record<string, string | number> };
 *   children?: PostMarkdownNode[];
 * }} PostMarkdownNode
 */

export default function postMarkdown() {
	/** @param {{ children: PostMarkdownNode[] }} tree */
	return (tree) => {
		let hasHeadings = false;
		let hasBlockquotes = false;
		const pending = [...tree.children];

		while (pending.length) {
			const node = pending.pop();
			if (!node) {
				continue;
			}

			if (node.type === 'heading' && node.depth) {
				hasHeadings = true;
				node.data = {
					...node.data,
					hName: 'Header',
					hProperties: {
						...node.data?.hProperties,
						size: node.depth
					}
				};
			}

			if (node.type === 'blockquote') {
				hasBlockquotes = true;
				node.data = {
					...node.data,
					hName: 'Blockquote'
				};
			}

			if (node.type === 'html' && node.value) {
				hasHeadings ||= /<Header\b/.test(node.value);
				hasBlockquotes ||= /<Blockquote\b/.test(node.value);
			}

			if (node.children) {
				pending.push(...node.children);
			}
		}

		const imports = [];
		if (hasHeadings) {
			imports.push("import Header from '$lib/components/Header.svelte';");
		}
		if (hasBlockquotes) {
			imports.push("import Blockquote from '$lib/components/Blockquote.svelte';");
		}

		if (imports.length) {
			tree.children.unshift({
				type: 'html',
				children: [],
				value: `<script>${imports.join(' ')}</script>`
			});
		}
	};
}
