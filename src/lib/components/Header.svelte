<script lang="ts">
	import type { Snippet } from 'svelte';
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import { faLink } from '@fortawesome/free-solid-svg-icons';

	type HeaderSize = 1 | 2 | 3 | 4 | 5 | 6;
	type HeaderSizeAttribute = HeaderSize | `${HeaderSize}`;

	interface Props {
		size?: HeaderSizeAttribute;
		id?: string;
		children?: Snippet;
	}

	let { size = 1, id, children }: Props = $props();
	const headingSize = $derived(Number(size) as HeaderSize);

	const headingClasses: Record<HeaderSize, string> = {
		1: 'text-3xl font-bold md:text-4xl',
		2: 'text-2xl font-bold md:text-3xl',
		3: 'text-xl font-bold md:text-2xl',
		4: 'text-lg font-bold md:text-xl',
		5: 'text-base font-bold md:text-lg',
		6: 'text-sm font-bold md:text-base'
	};
</script>

<svelte:element this={`h${headingSize}`} class={`${headingClasses[headingSize]} header-title`} {id}>
	{@render children?.()}
	{#if id}
		<a class="heading-anchor" href={`#${id}`} aria-label="Link to this heading">
			<span aria-hidden="true"><FontAwesomeIcon icon={faLink} /></span>
		</a>
	{/if}
</svelte:element>

<style>
	.heading-anchor {
		position: absolute;
		inset-inline-end: 100%;
		inset-block-start: 50%;
		margin-inline-end: 0.5em;
		transform: translateY(-50%);
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.2em;
		color: #9ca3af;
		font-size: 0.5em;
		line-height: 1;
		opacity: 0;
		pointer-events: none;
		text-decoration: none;
		transition: opacity 150ms ease;
	}

	.heading-anchor::after {
		position: absolute;
		inset-block: 0;
		inset-inline-start: 100%;
		width: 0.5em;
		content: '';
	}

	.header-title {
		position: relative;
	}

	.header-title:hover .heading-anchor,
	.heading-anchor:focus-visible {
		color: #9ca3af;
		opacity: 1;
		pointer-events: auto;
	}

	@media (prefers-reduced-motion: reduce) {
		.heading-anchor {
			transition: none;
		}
	}
</style>
