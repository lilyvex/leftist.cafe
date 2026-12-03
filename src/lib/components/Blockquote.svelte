<script lang="ts">
	import Icon from '@iconify/svelte';
	import cautionIcon from '@iconify-icons/at-icons/traffic-lights';
	import importantIcon from '@iconify-icons/at-icons/lightning-in-circle';
	import noteIcon from '@iconify-icons/at-icons/info';
	import tipIcon from '@iconify-icons/at-icons/lightbulb';
	import warningIcon from '@iconify-icons/at-icons/triangle';
	import type { Snippet } from 'svelte';

	type AlertType = 'note' | 'tip' | 'warning' | 'important' | 'caution';

	interface Props {
		children?: Snippet;
		attribution?: string | Snippet;
		type?: AlertType;
	}

	let { children, attribution, type }: Props = $props();

	const alertDetails = {
		note: { title: 'Note', icon: noteIcon },
		tip: { title: 'Tip', icon: tipIcon },
		warning: { title: 'Warning', icon: warningIcon },
		important: { title: 'Important', icon: importantIcon },
		caution: { title: 'Caution', icon: cautionIcon }
	};
</script>

<div class="my-5" class:mx-8={!type}>
	{#if type}
		<blockquote
			class="alert"
			class:note={type === 'note'}
			class:tip={type === 'tip'}
			class:warning={type === 'warning'}
			class:important={type === 'important'}
			class:caution={type === 'caution'}
		>
			<strong class="alert-title">
				<Icon icon={alertDetails[type].icon} aria-hidden="true" />
				<span>{alertDetails[type].title}</span>
			</strong>
			<div class="alert-content">{@render children?.()}</div>
		</blockquote>
	{:else}
		<blockquote>“{@render children?.()}„</blockquote>
	{/if}
	{#if typeof attribution === 'function'}
		<p class="mt-1">— {@render attribution()}</p>
	{:else if attribution}
		<p class="mt-1">— {attribution}</p>
	{/if}
</div>

<style>
	blockquote {
		margin: 0;
		border-inline-start: 0.1rem solid currentColor;
		padding-inline-start: 1rem;
		font-style: italic;
	}

	.alert {
		padding: 0.75rem 1rem;
		border-radius: 0.25rem;
		font-style: normal;
	}

	.alert.note {
		border-color: #60a5fa;
		background-color: rgb(59 130 246 / 0.1);
	}

	.alert.tip {
		border-color: #4ade80;
		background-color: rgb(34 197 94 / 0.1);
	}

	.alert.warning {
		border-color: #facc15;
		background-color: rgb(234 179 8 / 0.1);
	}

	.alert.important {
		border-color: #c084fc;
		background-color: rgb(168 85 247 / 0.1);
	}

	.alert.caution {
		border-color: #f87171;
		background-color: rgb(239 68 68 / 0.1);
	}

	.alert-title {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-block-end: 0.5rem;
		font-weight: 700;
	}

	.alert-title :global(svg) {
		flex: 0 0 auto;
		font-size: 1.15em;
	}

	.alert.note .alert-title {
		color: #93c5fd;
	}

	.alert.tip .alert-title {
		color: #86efac;
	}

	.alert.warning .alert-title {
		color: #facc15;
	}

	.alert.important .alert-title {
		color: #d8b4fe;
	}

	.alert.caution .alert-title {
		color: #fca5a5;
	}

	.alert-content :global(p:last-child) {
		margin-block-end: 0;
	}
</style>
