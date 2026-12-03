/**
 * @typedef {{
 *   type: string;
 *   depth?: number;
 *   value?: string;
 *   alt?: string;
 *   label?: string;
 *   referenceType?: string;
 *   data?: { hName?: string; hProperties?: Record<string, string | number> };
 *   children?: PostMarkdownNode[];
 * }} PostMarkdownNode
 */

/** @param {PostMarkdownNode} node
 * @returns {string}
 */
function getHeadingText(node) {
	const ownText = typeof node.value === 'string' ? node.value : (node.alt ?? '');
	return ownText + (node.children?.map(getHeadingText).join('') ?? '');
}

/** @param {string} text */
function slugifyHeading(text) {
	return (
		text
			.normalize('NFKD')
			.toLowerCase()
			.replace(/\p{M}/gu, '')
			.replace(/[^\p{L}\p{N}\s-]/gu, ' ')
			.trim()
			.replace(/\s+/g, '-')
			.replace(/-+/g, '-') || 'section'
	);
}

export default function postMarkdown() {
	/** @param {{ children: PostMarkdownNode[] }} tree */
	return (tree) => {
		let hasHeadings = false;
		let hasBlockquotes = false;
		/** @type {Map<string, number>} */
		const headingIds = new Map();
		const pending = [...tree.children].reverse();

		while (pending.length) {
			const node = pending.pop();
			if (!node) {
				continue;
			}

			if (node.type === 'heading' && node.depth) {
				hasHeadings = true;
				const explicitId = node.data?.hProperties?.id;
				const baseId =
					typeof explicitId === 'string' && explicitId.trim()
						? explicitId.trim()
						: slugifyHeading(getHeadingText(node));
				const duplicateCount = headingIds.get(baseId) ?? 0;
				headingIds.set(baseId, duplicateCount + 1);
				const id = duplicateCount === 0 ? baseId : `${baseId}-${duplicateCount}`;
				node.data = {
					...node.data,
					hName: 'Header',
					hProperties: {
						...node.data?.hProperties,
						size: node.depth,
						id
					}
				};
			}

			if (node.type === 'blockquote') {
				hasBlockquotes = true;
				const firstParagraph = node.children?.[0];
				const marker = firstParagraph?.children?.[0];
				let alertType;

				if (firstParagraph?.type === 'paragraph' && firstParagraph.children && marker) {
					const alertMatch =
						marker.type === 'linkReference' &&
						marker.referenceType === 'shortcut' &&
						typeof marker.label === 'string'
							? marker.label.match(/^!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)$/i)
							: marker.type === 'text' && typeof marker.value === 'string'
								? marker.value.match(/^\[!(NOTE|TIP|WARNING|IMPORTANT|CAUTION)\](?:[ \t]*\r?\n|$)/i)
								: null;

					if (alertMatch) {
						alertType = alertMatch[1].toLowerCase();
						if (marker.type === 'text' && typeof marker.value === 'string') {
							const remainder = marker.value.slice(alertMatch[0].length);
							if (remainder) {
								marker.value = remainder;
							} else {
								firstParagraph.children.shift();
							}
						} else {
							firstParagraph.children.shift();
						}

						if (firstParagraph.children[0]?.type === 'break') {
							firstParagraph.children.shift();
						}
						const next = firstParagraph.children[0];
						if (next?.type === 'text' && typeof next.value === 'string') {
							next.value = next.value.replace(/^\r?\n/, '');
						}

						if (firstParagraph.children.length === 0 && node.children) {
							node.children.shift();
						}
					}
				}

				node.data = {
					...node.data,
					hName: 'Blockquote',
					hProperties: {
						...node.data?.hProperties,
						...(alertType ? { type: alertType } : {})
					}
				};
			}

			if (node.type === 'html' && node.value) {
				hasHeadings ||= /<Header\b/.test(node.value);
				hasBlockquotes ||= /<Blockquote\b/.test(node.value);
			}

			if (node.children) {
				pending.push(...node.children.slice().reverse());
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
