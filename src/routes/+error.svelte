<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Header from '$lib/components/Header.svelte';

	let title = $derived(page.status === 404 ? 'Page not found' : 'Something went wrong');
	let message = $derived(
		page.error?.message ??
			(page.status === 404
				? 'The page you requested could not be found.'
				: 'Please try again later.')
	);
</script>

<svelte:head>
	<title>leftist.cafe | {page.status} {title}</title>
</svelte:head>

<main class="flex min-h-dvh items-center justify-center px-4 py-4">
	<div class="mx-auto max-w-[90%] pt-5 pb-5 text-center">
		<Header size={3}>{title}</Header>
		<p class="mt-2">{message}</p>
		<p class="mt-4"><a href={resolve('/')}>Return home</a></p>
	</div>
</main>
