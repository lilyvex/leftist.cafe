<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
		attribution?: string | Snippet;
	}

	let { children, attribution }: Props = $props();
</script>

<div class="mt-5 mb-5 ml-10 mr-10">
	<blockquote style="margin: 0;">
		“{@render children?.()}„
	</blockquote>
	{#if typeof attribution === 'function'}
		<p class="mt-1">— {@render attribution()}</p>
	{:else if attribution}
		<p class="mt-1">— {attribution}</p>
	{/if}
</div>

<style>
	blockquote {
		margin-block: 1rem;
		border-inline-start: 0.1rem solid currentColor;
		padding-inline-start: 1rem;
		font-style: italic;
	}
</style>
