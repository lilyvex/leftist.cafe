/**
 * @typedef {{
 *   type: string;
 *   value?: string;
 *   identifier?: string;
 *   url?: string;
 *   depth?: number;
 *   ordered?: boolean;
 *   start?: number;
 *   spread?: boolean;
 *   data?: { hProperties?: Record<string, string | string[]> };
 *   children?: FootnoteNode[];
 * }} FootnoteNode
 */

export default function footnotes() {
	/** @param {FootnoteNode & { children: FootnoteNode[] }} tree */
	return (tree) => {
		/** @type {Map<string, FootnoteNode[]>} */
		const definitions = new Map();

		tree.children = tree.children.filter((node) => {
			if (node.type === 'definition' && node.identifier?.startsWith('^')) {
				definitions.set(node.identifier.slice(1), [{ type: 'text', value: node.url ?? '' }]);
				return false;
			}

			const children = node.children;
			const first = children?.[0];
			const rest = children?.[1];

			if (
				node.type !== 'paragraph' ||
				!children ||
				first?.type !== 'linkReference' ||
				!first.identifier?.startsWith('^') ||
				rest?.type !== 'text' ||
				!rest.value?.startsWith(':')
			) {
				return true;
			}

			/** @type {FootnoteNode[]} */
			const content = children.slice(2);
			const remainingText = rest.value.replace(/^:\s*/, '');

			if (remainingText) {
				content.unshift({ type: 'text', value: remainingText });
			}

			definitions.set(first.identifier.slice(1), content);
			return false;
		});

		/** @type {Map<string, { number: number; references: string[] }>} */
		const references = new Map();

		/** @param {FootnoteNode} parent */
		function replaceReferences(parent) {
			if (!parent.children) {
				return;
			}

			/** @type {FootnoteNode[]} */
			const children = [];

			for (const node of parent.children) {
				const identifier = node.identifier?.startsWith('^')
					? node.identifier.slice(1)
					: undefined;

				if (node.type === 'linkReference' && identifier && definitions.has(identifier)) {
					let reference = references.get(identifier);

					if (!reference) {
						reference = { number: references.size + 1, references: [] };
						references.set(identifier, reference);
					}

					const referenceId = `fnref-${reference.number}-${reference.references.length + 1}`;
					reference.references.push(referenceId);
					children.push({
						type: 'link',
						url: `#fn-${reference.number}`,
						data: {
							hProperties: {
								id: referenceId,
								'aria-label': `Footnote ${reference.number}`
							}
						},
						children: [{ type: 'html', value: `<sup>${reference.number}</sup>` }]
					});
					continue;
				}

				if (node.children) {
					replaceReferences(node);
				}

				children.push(node);
			}

			parent.children = children;
		}

		replaceReferences(tree);

		if (references.size === 0) {
			return;
		}

		tree.children.push({
			type: 'thematicBreak',
			data: { hProperties: { className: ['mt-6', 'mb-4'] } }
		});
		tree.children.push({
			type: 'heading',
			depth: 5,
			children: [{ type: 'text', value: 'Footnotes' }]
		});
		tree.children.push({
			type: 'list',
			ordered: true,
			start: 1,
			spread: false,
			data: { hProperties: { className: ['mb-3'] } },
			children: [...references.entries()].map(([identifier, reference]) => ({
				type: 'listItem',
				spread: false,
				data: { hProperties: { id: `fn-${reference.number}` } },
				children: [
					{
						type: 'paragraph',
						children: [
							...(definitions.get(identifier) ?? []),
							{ type: 'text', value: ' ' },
							...reference.references.map((referenceId) => ({
								type: 'link',
								url: `#${referenceId}`,
								data: { hProperties: { 'aria-label': 'Back to footnote reference' } },
								children: [{ type: 'text', value: '\u21a9\uFE0e' }]
							}))
						]
					}
				]
			}))
		});
	};
}
