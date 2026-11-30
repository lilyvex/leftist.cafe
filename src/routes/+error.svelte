<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Header from '$lib/components/Header.svelte';
	import PrimaryWindow from '$lib/components/PrimaryWindow.svelte';

	let title = $derived(page.status === 404 ? 'Page not found' : 'Something went wrong');
	let message = $derived(
		page.error?.message ?? (page.status === 404 ? 'The page you requested could not be found.' : 'Please try again later.')
	);
</script>

<svelte:head>
	<title>leftist.cafe | {page.status} {title}</title>
</svelte:head>

<div class="flex min-h-dvh items-center justify-center px-4 py-4">
	<PrimaryWindow title={`${page.status} ${title}`}>
		<div class="mx-auto max-w-[90%] text-center pt-5 pb-5">
			<Header size={3}>{title}</Header>
			<p>{message}</p><br/>
			<p><a href={resolve('/')}>Return home</a></p>
		</div>
	</PrimaryWindow>
</div>
