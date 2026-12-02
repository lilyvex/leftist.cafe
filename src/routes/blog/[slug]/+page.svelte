<script>
	import { getPost } from '$lib/blog.js';
	import Header from '$lib/components/Header.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import PrimaryWindow from '$lib/components/PrimaryWindow.svelte';

	let { data } = $props();

	let PostComponent = $derived.by(() => {
		const post = getPost(data.post.slug);

		if (!post) {
			throw new Error(`Post "${data.post.slug}" was not found`);
		}

		return post.component;
	});

	let imageMetadata = $derived.by(() => {
		if (!data.post.image) return undefined;

		return JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'ImageObject',
			contentUrl: data.post.image,
			caption: data.post.imageAlt ?? data.post.title,
			...(data.post.imageCredit
				? {
						creditText: data.post.imageCredit,
						...(data.post.imageCreditUrl
							? {
									creator: {
										'@type': 'Thing',
										name: data.post.imageCredit,
										url: data.post.imageCreditUrl
									}
								}
							: {})
					}
				: {})
		}).replace(/</g, '\\u003c');
	});
</script>

<svelte:head>
	<title>leftist.cafe | {data.post.title}</title>
	<meta name="description" content={data.post.description} />
	<meta property="og:title" content={data.post.title} />
	<meta property="og:description" content={data.post.description} />
	<meta property="og:type" content="article" />
	<meta name="twitter:title" content={data.post.title} />
	<meta name="twitter:description" content={data.post.description} />
	{#if data.post.image}
		<meta property="og:image" content={data.post.image} />
		<meta property="og:image:alt" content={data.post.imageAlt ?? data.post.title} />
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:image" content={data.post.image} />
		<meta name="twitter:image:alt" content={data.post.imageAlt ?? data.post.title} />
	{:else}
		<meta name="twitter:card" content="summary" />
	{/if}
	{#if data.post.imageCredit}
		<meta name="image:credit" content={data.post.imageCredit} />
		{#if data.post.imageCreditUrl}
			<meta name="image:credit:url" content={data.post.imageCreditUrl} />
		{/if}
	{/if}
	{#if imageMetadata}
		<script type="application/ld+json">{imageMetadata}</script>
	{/if}
</svelte:head>

<div class="flex min-h-dvh items-center justify-center px-4 py-4">
	<PrimaryWindow title={data.post.title}>
		<Navbar />
		<div class="post-content mx-auto max-w-[90%] text-justify">
			<Header size={3}>
				{data.post.title}
				{#if data.post.draft}
					<span class="draft-label">Draft</span>
				{/if}
			</Header>
			<p class="post-byline">{data.post.date} · {data.post.author}</p>
			{#if data.post.image}
				<figure class="article-figure">
					<img
						class="article-image"
						src={data.post.image}
						alt={data.post.imageAlt ?? data.post.title}
					/>
					{#if data.post.imageCredit}
						<figcaption class="article-image-credit">
							{#if data.post.imageCreditUrl}
								<a href={data.post.imageCreditUrl}>{data.post.imageCredit}</a>
							{:else}
								{data.post.imageCredit}
							{/if}
						</figcaption>
					{/if}
				</figure>
			{:else}
				<br/>
			{/if}
			<PostComponent />
		</div>
	</PrimaryWindow>
</div>

<style>
	.post-content :global(ol) {
		list-style: decimal;
		padding-inline-start: 1.5rem;
	}

	.post-content :global(img) {
		display: block;
		max-width: 100%;
		height: auto;
		margin: 1rem auto;
	}

	.article-image-credit {
		text-align: left;
		font-size: 0.7rem;
		margin: 0;
		margin-block-start: 4pt;
	}

	.post-byline {
		margin-block-end: 4pt;
	}

	.draft-label {
		display: inline-block;
		margin-inline-start: 0.5rem;
		padding: 0.1rem 0.35rem;
		border: 1px solid #7c2d12;
		border-radius: 0.25rem;
		background: #ffedd5;
		color: #7c2d12;
		font-size: 0.75rem;
		vertical-align: middle;
	}

	.article-figure {
		margin: 0 0 1em;
	}

	.article-figure :global(img) {
		margin: 0 auto;
		margin-top: 8pt;
		border-radius: 0.25rem;
	}

</style>
