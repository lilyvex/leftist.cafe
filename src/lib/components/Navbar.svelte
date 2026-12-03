<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '@iconify/svelte';
	import catIcon from '@iconify-icons/at-icons/cat';
</script>

<nav class="text-center" aria-label="Main navigation">
	<Icon icon={catIcon} class="inline-block text-6xl text-gray-400" aria-hidden="true" />
	<div class="mt-4">
		<ul class="mx-auto grid w-[90%] grid-cols-3 gap-2">
			<li><a class="navbar-link w-full" href={resolve('/')}>Home</a></li>
			<li><a class="navbar-link w-full" href={resolve('/blog')}>Blog</a></li>
			<li><button class="navbar-link w-full" disabled>Projects</button></li>
		</ul>
	</div>
	<hr class="mx-auto my-4 w-[90%]" />
</nav>

<style>
	.navbar-link {
		display: flex;
		min-height: 2.75rem;
		align-items: center;
		justify-content: center;
		border: 1px solid rgb(255 255 255 / 0.65);
		border-radius: 0.5rem;
		background-color: rgb(255 255 255 / 0.08);
		color: inherit;
		padding: 0.375rem 0.75rem;
		text-decoration: none;
		transition:
			background-color 150ms ease,
			border-color 150ms ease;
	}

	.navbar-link:hover:not(:disabled) {
		border-color: white;
		background-color: rgb(255 255 255 / 0.2);
		color: inherit;
		text-decoration: none;
	}

	.navbar-link:focus-visible {
		outline: 2px solid white;
		outline-offset: 2px;
	}
</style>
