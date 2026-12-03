<script>
	import { getPost } from '$lib/blog.js';
	import Header from '$lib/components/Header.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import { SITE_URL } from '$lib/site.js';

	let { data } = $props();

	let PostComponent = $derived.by(() => {
		const post = getPost(data.post.slug);

		if (!post) {
			throw new Error(`Post "${data.post.slug}" was not found`);
		}

		return post.component;
	});

	let canonicalUrl = $derived(
		new URL(`/blog/${encodeURIComponent(data.post.slug)}`, SITE_URL).href
	);
	let imageUrl = $derived(data.post.image ? new URL(data.post.image, SITE_URL).href : undefined);
	let articleMetadata = $derived.by(() => {
		const image = imageUrl
			? {
					'@type': 'ImageObject',
					url: imageUrl,
					contentUrl: imageUrl,
					caption: data.post.imageAlt ?? data.post.title,
					...(data.post.imageCredit
						? {
								creditText: data.post.imageCredit,
								...(data.post.imageCreditUrl
									? {
											creator: {
												'@type': 'Thing',
												name: data.post.imageCredit,
												url: new URL(data.post.imageCreditUrl, SITE_URL).href
											}
										}
									: {})
							}
						: {})
				}
			: undefined;

		const jsonLd = JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BlogPosting',
			mainEntityOfPage: {
				'@type': 'WebPage',
				'@id': canonicalUrl
			},
			url: canonicalUrl,
			headline: data.post.title,
			description: data.post.description,
			datePublished: data.post.dateISO,
			author: {
				'@type': 'Person',
				name: data.post.author
			},
			publisher: {
				'@type': 'Organization',
				name: 'leftist.cafe',
				url: SITE_URL
			},
			inLanguage: 'en',
			isAccessibleForFree: true,
			license: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
			...(data.post.tags.length ? { keywords: data.post.tags } : {}),
			...(image ? { image } : {})
		}).replace(/</g, '\\u003c');

		return `<scr` + `ipt type="application/ld+json">${jsonLd}</scr` + `ipt>`;
	});
</script>

<svelte:head>
	<title>leftist.cafe | {data.post.title}</title>
	<meta name="description" content={data.post.description} />
	<meta name="author" content={data.post.author} />
	<meta name="robots" content={data.post.draft ? 'noindex,follow' : 'index,follow'} />
	<link rel="canonical" href={canonicalUrl} />
	<meta property="og:title" content={data.post.title} />
	<meta property="og:description" content={data.post.description} />
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="leftist.cafe" />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:locale" content="en_US" />
	<meta property="article:published_time" content={data.post.dateISO} />
	{#each data.post.tags as tag (tag)}
		<meta property="article:tag" content={tag} />
	{/each}
	<meta name="twitter:title" content={data.post.title} />
	<meta name="twitter:description" content={data.post.description} />
	{#if imageUrl}
		<meta property="og:image" content={imageUrl} />
		<meta property="og:image:alt" content={data.post.imageAlt ?? data.post.title} />
		<meta name="twitter:card" content="summary_large_image" />
		<meta name="twitter:image" content={imageUrl} />
		<meta name="twitter:image:alt" content={data.post.imageAlt ?? data.post.title} />
	{:else}
		<meta name="twitter:card" content="summary" />
	{/if}
	{#if articleMetadata}
		<!-- JSON-LD is serialized and escapes "<" before raw head insertion. -->
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html articleMetadata}
	{/if}
</svelte:head>

<main class="mx-auto min-h-dvh w-full max-w-3xl px-4 py-4">
	<Navbar />
	<div class="post-content mx-auto max-w-[90%] text-justify">
		<div class="post-header" class:post-header-with-image={!!data.post.image}>
			<Header size={3}>
				{data.post.title}
				{#if data.post.draft}
					<span class="draft-label">Draft</span>
				{/if}
			</Header>
			<p class="post-byline" class:post-byline-no-image={!data.post.image}>
				<time datetime={data.post.dateISO}>{data.post.date}</time> · {data.post.author}
			</p>
			{#if data.post.tags.length}
				<ul class="post-tags p-2" aria-label="Article tags">
					{#each data.post.tags as tag (tag)}
						<li class="post-tag">{tag}</li>
					{/each}
				</ul>
			{/if}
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
			{/if}
		</div>
		<PostComponent />
		<hr class="post-license-divider" />
		<footer class="post-license">
			Unless otherwise noted, articles on this blog are licensed under the
			<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>.
		</footer>
	</div>
</main>

<style>
	.post-content :global(p) {
		margin-block-end: 1em;
	}

	.post-header {
		display: contents;
	}

	.post-header-with-image {
		display: grid;
		gap: 0.5rem;
		margin-block-end: 1.5rem;
	}

	.post-header-with-image :global(h3),
	.post-header-with-image .post-byline,
	.post-header-with-image .post-tags,
	.post-header-with-image .article-figure {
		margin: 0;
	}

	.post-content :global(a[href^='http://'])::after,
	.post-content :global(a[href^='https://'])::after {
		display: inline-block;
		width: 0.8em;
		height: 0.8em;
		margin-inline-start: 0.25em;
		vertical-align: -0.08em;
		background-color: currentColor;
		-webkit-mask: url('/img/external-link.svg') center / contain no-repeat;
		mask: url('/img/external-link.svg') center / contain no-repeat;
		content: '';
	}

	.post-content :global(pre) {
		max-width: 100%;
		overflow-x: auto;
		margin-block: 1.25rem;
		padding: 1rem;
		border: 1px solid rgb(255 255 255 / 0.2);
		border-radius: 0.5rem;
		background-color: rgb(0 0 0 / 0.65);
		color: #e2e8f0;
		text-align: left;
		tab-size: 4;
		filter: drop-shadow(0 4px 8px rgb(0 0 0 / 0.35));
	}

	.post-content :global(code) {
		border-radius: 0.25rem;
		background-color: rgb(0 0 0 / 0.65);
		color: #e2e8f0;
		padding: 0.1em 0.3em;
		font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
		font-size: 0.9em;
	}

	.post-content :global(pre code) {
		display: block;
		padding: 0;
		border-radius: 0;
		background: transparent;
		color: inherit;
		font-size: 0.875rem;
		white-space: pre;
	}

	.post-content :global(.hljs-comment),
	.post-content :global(.hljs-quote) {
		color: #94a3b8;
		font-style: italic;
	}

	.post-content :global(.hljs-keyword),
	.post-content :global(.hljs-selector-tag),
	.post-content :global(.hljs-literal) {
		color: #c4b5fd;
	}

	.post-content :global(.hljs-string),
	.post-content :global(.hljs-doctag),
	.post-content :global(.hljs-regexp) {
		color: #86efac;
	}

	.post-content :global(.hljs-number),
	.post-content :global(.hljs-attr),
	.post-content :global(.hljs-variable) {
		color: #fdba74;
	}

	.post-content :global(.hljs-title),
	.post-content :global(.hljs-title.function_),
	.post-content :global(.hljs-title.class_) {
		color: #7dd3fc;
	}

	.post-content :global(.hljs-built_in),
	.post-content :global(.hljs-type) {
		color: #f9a8d4;
	}

	.post-content :global(.hljs-meta) {
		color: #fcd34d;
	}

	.post-content :global(ul),
	.post-content :global(ol) {
		padding-inline-start: 2rem;
	}

	.post-content :global(ul) {
		list-style-type: disc;
	}

	.post-content :global(ol) {
		list-style-type: decimal;
	}

	.post-content :global(img) {
		display: block;
		max-width: 100%;
		height: auto;
		margin: 1rem auto;
		filter: drop-shadow(0 4px 8px rgb(0 0 0 / 0.35));
	}

	.post-content :global(figure:not(.article-figure)) {
		display: grid;
		justify-items: center;
		gap: 0.5rem;
		margin-block: 1.5rem;
		margin-inline: 0;
	}

	.post-content :global(figure:not(.article-figure) img) {
		margin-block: 0;
	}

	.post-content :global(figure:not(.article-figure) figcaption) {
		width: fit-content;
		max-width: 100%;
		margin-inline: auto;
		padding: 0.4rem 0.75rem;
		border-inline-start: 2px solid rgb(147 197 253 / 0.7);
		border-radius: 0.25rem;
		background-color: rgb(255 255 255 / 0.08);
		color: rgb(255 255 255 / 0.7);
		font-size: 0.8rem;
		font-style: italic;
		text-align: center;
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

	.post-byline-no-image {
		margin-block-start: 0.5rem;
		margin-block-end: 1.5rem;
	}

	.post-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-block: 0.5rem 1rem;
	}

	.post-content :global(ul.post-tags) {
		padding-inline-start: 0;
		list-style: none;
	}

	.post-tag {
		border: 1px solid rgb(255 255 255 / 0.25);
		border-radius: 9999px;
		background-color: rgb(255 255 255 / 0.08);
		padding: 0.1rem 0.55rem;
		font-size: 0.75rem;
	}

	.post-license-divider {
		margin-block: 1.5rem 0.75rem;
	}

	.post-license {
		text-align: center;
		font-size: 0.8rem;
	}

	.draft-label {
		display: inline-block;
		margin-inline-start: 0.5rem;
		padding: 0.1rem 0.35rem;
		border: 1px solid rgb(255 255 255 / 0.4);
		border-radius: 0.25rem;
		background: rgb(255 255 255 / 0.12);
		color: inherit;
		font-size: 0.75rem;
		font-weight: 600;
		vertical-align: middle;
	}

	.article-figure {
		margin: 0;
	}

	.article-figure :global(img) {
		margin: 0 auto;
		border-radius: 0.25rem;
	}
</style>
