<script>
	import { resolve } from '$app/paths';
	import Header from '$lib/components/Header.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import PrimaryWindow from '$lib/components/PrimaryWindow.svelte';

	let { data } = $props();
	let searchQuery = $state('');

	let filteredPosts = $derived.by(() => {
		const query = searchQuery.trim().toLocaleLowerCase();
		if (!query) return data.posts;

		return data.posts.filter((post) =>
			[post.title, post.description, post.author, post.date].some((value) =>
				value.toLocaleLowerCase().includes(query)
			)
		);
	});
</script>

<svelte:head>
	<title>leftist.cafe | Blog</title>
	<meta name="description" content="Articles from leftist.cafe, newest first." />
</svelte:head>

<div class="flex min-h-dvh items-center justify-center px-4 py-4">
	<PrimaryWindow title="Blog">
		<Navbar />
		<div class="mx-auto max-w-[90%]">
			<Header size={3}>Articles</Header>

			{#if data.posts.length === 0}
				<p role="status">No articles have been published yet.</p>
				<br/>
			{:else}
				<div class="mt-3">
					<label for="article-search">Search articles</label>
					<input
						id="article-search"
						class="w-full"
						type="search"
						placeholder="Search titles, descriptions, authors, or dates"
						bind:value={searchQuery}
					/>
				</div>

				{#if filteredPosts.length}
					<ul class="mt-2 space-y-2">
						{#each filteredPosts as post (post.slug)}
							<fieldset class="article-result-container" class:has-image={!!post.image}>
								<li class="article-result pb-3" class:has-image={!!post.image}>
									{#if post.image}
										<a
											class="article-thumbnail-link"
											href={resolve('/blog/[slug]', { slug: post.slug })}
										>
											<img
												class="article-thumbnail"
												src={post.image}
												alt={post.imageAlt ?? post.title}
												loading="lazy"
											/>
										</a>
									{/if}
									<div>
										<Header size={4}>
											<a href={resolve('/blog/[slug]', { slug: post.slug })}>{post.title}</a>
											{#if post.draft}
												<span class="draft-label">Draft</span>
											{/if}
										</Header>
										<p class="mt-1">
											<time datetime={post.date}>{post.date}</time> · {post.author}
										</p>
										<p class="mt-1">{post.description}</p>
									</div>
								</li>
							</fieldset>
						{/each}
					</ul>
				{:else}
					<p class="mt-4" role="status">No articles match “{searchQuery}”.</p>
					<br />
				{/if}
			{/if}
		</div>
	</PrimaryWindow>
</div>

<style>
	.article-result-container {
		position: relative;
	}

	.article-result-container.has-image {
		overflow: hidden;
	}

	.article-result.has-image {
		padding-right: 9rem;
	}

	.article-thumbnail-link {
		display: block;
		position: absolute;
		inset: 0 0 0 auto;
		width: 8rem;
		overflow: hidden;
	}

	.article-thumbnail {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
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

	@media (max-width: 480px) {
		.article-result.has-image {
			padding-right: 5.75rem;
		}

		.article-thumbnail-link {
			width: 5rem;
		}
	}
</style>
