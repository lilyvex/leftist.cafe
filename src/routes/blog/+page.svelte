<script>
	import Header from '$lib/components/Header.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import ArticleCard from '$lib/components/ArticleCard.svelte';
	import Icon from '@iconify/svelte';
	import frowningFaceIcon from '@iconify-icons/at-icons/frowning-face';
	import bookOpenIcon from '@iconify-icons/at-icons/book-open';
	import chevronDownIcon from '@iconify-icons/mdi/chevron-down';
	import { FontAwesomeIcon } from '@fortawesome/svelte-fontawesome';
	import { faFilter, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

	let { data } = $props();
	let searchQuery = $state('');
	let tagSearchQuery = $state('');
	let filtersOpen = $state(false);
	let filterDateFrom = $state('');
	let filterDateTo = $state('');
	let filterAuthor = $state('');
	/** @type {string[]} */
	let selectedTags = $state([]);
	/** @type {'newest' | 'oldest'} */
	let sortOrder = $state('newest');

	let availableTags = $derived(
		[...new Set(data.posts.flatMap((post) => post.tags))].sort((a, b) => a.localeCompare(b))
	);
	let filteredTags = $derived.by(() => {
		const query = tagSearchQuery.trim().toLocaleLowerCase();
		return availableTags.filter((tag) => tag.toLocaleLowerCase().includes(query));
	});
	let availableAuthors = $derived(
		[...new Set(data.posts.map((post) => post.author))].sort((a, b) => a.localeCompare(b))
	);

	let filteredPosts = $derived.by(() => {
		const query = searchQuery.trim().toLocaleLowerCase();
		const filtered = data.posts.filter((post) => {
			const matchesQuery =
				!query ||
				[post.title, post.description, post.author, post.date, post.dateISO, ...post.tags].some(
					(value) => value.toLocaleLowerCase().includes(query)
				);
			const matchesDateFrom = !filterDateFrom || post.dateISO >= filterDateFrom;
			const matchesDateTo = !filterDateTo || post.dateISO <= filterDateTo;
			const matchesAuthor = !filterAuthor || post.author === filterAuthor;
			const matchesTags =
				selectedTags.length === 0 || selectedTags.some((tag) => post.tags.includes(tag));

			return matchesQuery && matchesDateFrom && matchesDateTo && matchesAuthor && matchesTags;
		});

		return filtered.sort((a, b) =>
			sortOrder === 'oldest'
				? a.dateISO.localeCompare(b.dateISO)
				: b.dateISO.localeCompare(a.dateISO)
		);
	});

	function clearFilters() {
		filterDateFrom = '';
		filterDateTo = '';
		filterAuthor = '';
		tagSearchQuery = '';
		selectedTags = [];
		sortOrder = 'newest';
	}
</script>

<svelte:head>
	<title>leftist.cafe | Blog</title>
	<meta name="description" content="Articles from leftist.cafe, newest first." />
</svelte:head>

<main class="blog-page mx-auto min-h-dvh w-full max-w-3xl px-4 py-4">
	<Navbar />
	<div class="blog-page-content mx-auto max-w-[90%]">
		<Header size={3}>Articles</Header>

		{#if data.posts.length === 0}
			<p class="mb-4" role="status">No articles have been published yet.</p>
		{:else}
			<div class="mt-3">
				<label for="article-search">Search articles</label>
				<div class="article-search mt-1">
					<span class="article-search-icon" aria-hidden="true">
						<FontAwesomeIcon icon={faMagnifyingGlass} />
					</span>
					<input
						id="article-search"
						class="article-search-input"
						type="search"
						placeholder="Search titles, descriptions, authors, dates, or tags"
						bind:value={searchQuery}
					/>
					<button
						class="article-filter-button"
						type="button"
						aria-expanded={filtersOpen}
						aria-controls="article-filters"
						onclick={() => (filtersOpen = !filtersOpen)}
					>
						<span aria-hidden="true"><FontAwesomeIcon icon={faFilter} /></span>
						Filters
					</button>
				</div>
				{#if filtersOpen}
					<section
						id="article-filters"
						class="article-filters"
						aria-label="Advanced article filters"
					>
						<div class="article-filter-grid">
							<label class="article-filter-field" for="filter-date-from">
								Published from
								<input id="filter-date-from" type="date" bind:value={filterDateFrom} />
							</label>
							<label class="article-filter-field" for="filter-date-to">
								Published through
								<input id="filter-date-to" type="date" bind:value={filterDateTo} />
							</label>
							<label class="article-filter-field" for="filter-author">
								Author
								<span class="article-filter-select">
									<select id="filter-author" bind:value={filterAuthor}>
										<option value="">All authors</option>
										{#each availableAuthors as author (author)}
											<option value={author}>{author}</option>
										{/each}
									</select>
									<span class="article-filter-select-icon" aria-hidden="true">
										<Icon icon={chevronDownIcon} />
									</span>
								</span>
							</label>
							<label class="article-filter-field" for="filter-sort">
								Sort by date
								<span class="article-filter-select">
									<select id="filter-sort" bind:value={sortOrder}>
										<option value="newest">Newest first</option>
										<option value="oldest">Oldest first</option>
									</select>
									<span class="article-filter-select-icon" aria-hidden="true">
										<Icon icon={chevronDownIcon} />
									</span>
								</span>
							</label>
						</div>
						{#if availableTags.length}
							<fieldset class="article-filter-tags">
								<legend>Tags (match any)</legend>
								<label class="article-filter-tag-search-label" for="filter-tag-search">
									Search tags
								</label>
								<div class="article-search article-filter-tag-search">
									<span class="article-search-icon" aria-hidden="true">
										<FontAwesomeIcon icon={faMagnifyingGlass} />
									</span>
									<input
										id="filter-tag-search"
										class="article-search-input article-filter-tag-search-input"
										type="search"
										placeholder="Search tags"
										bind:value={tagSearchQuery}
									/>
								</div>
								<div class="article-filter-tag-options">
									{#if filteredTags.length}
										{#each filteredTags as tag (tag)}
											<label class="article-filter-tag">
												<input type="checkbox" value={tag} bind:group={selectedTags} />
												<span>{tag}</span>
											</label>
										{/each}
									{:else}
										<p class="article-filter-no-tags" role="status">No tags match that search.</p>
									{/if}
								</div>
							</fieldset>
						{/if}
						<div class="article-filter-actions">
							<button type="button" onclick={clearFilters}>Clear filters</button>
						</div>
					</section>
				{/if}
			</div>

			{#if filteredPosts.length}
				<ul class="article-results mt-2">
					{#each filteredPosts as post, index (post.slug)}
						<ArticleCard {post} staggerIndex={index} />
					{/each}
				</ul>
				<ul class="article-results skeleton-results mt-2" aria-hidden="true">
					<ArticleCard skeleton />
				</ul>
				<p class="more-coming">
					<Icon icon={bookOpenIcon} aria-hidden="true" />
					<span>There's more to come!</span>
				</p>
			{:else}
				<div class="search-empty-state mt-24 mb-4" role="status">
					<Icon icon={frowningFaceIcon} class="text-6xl text-gray-400" aria-hidden="true" />
					<p class="mt-2 text-gray-400">Uh oh! Looks like we don't have that yet</p>
				</div>
			{/if}
		{/if}
	</div>
</main>

<style>
	.article-results {
		display: grid;
		grid-auto-rows: 9rem;
		gap: 0.5rem;
	}

	.skeleton-results {
		-webkit-mask-image: linear-gradient(
			to bottom,
			#000 0%,
			#000 10%,
			rgb(0 0 0 / 0.6) 30%,
			transparent 55%
		);
		mask-image: linear-gradient(
			to bottom,
			#000 0%,
			#000 10%,
			rgb(0 0 0 / 0.6) 30%,
			transparent 55%
		);
	}

	.more-coming {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		margin-block: 1.5rem 1rem;
		color: rgb(255 255 255 / 0.7);
		font-size: 0.875rem;
	}

	.article-search {
		position: relative;
	}

	.search-empty-state {
		display: grid;
		justify-items: center;
		text-align: center;
	}

	.article-search-icon {
		position: absolute;
		top: 50%;
		inset-inline-start: 0.75rem;
		transform: translateY(-50%);
		color: rgb(255 255 255 / 0.7);
		pointer-events: none;
	}

	.article-search-input {
		width: 100%;
		padding: 0.5rem 6.25rem 0.5rem 2.5rem;
		border: 1px solid rgb(255 255 255 / 0.4);
		border-radius: 0.5rem;
		background-color: rgb(255 255 255 / 0.08);
		color: inherit;
	}

	.article-search-input::placeholder {
		color: rgb(255 255 255 / 0.6);
	}

	.article-search-input:focus-visible {
		outline: 2px solid rgb(255 255 255 / 0.8);
		outline-offset: 2px;
	}

	.article-filter-button {
		position: absolute;
		top: 50%;
		inset-inline-end: 0.35rem;
		display: flex;
		align-items: center;
		gap: 0.35rem;
		transform: translateY(-50%);
		padding: 0.3rem 0.5rem;
		border: 1px solid rgb(255 255 255 / 0.4);
		color: inherit;
		font-size: 0.875rem;
	}

	.article-filter-button[aria-expanded='true'] {
		background-color: rgb(255 255 255 / 0.2);
	}

	.article-filters {
		display: grid;
		width: 100%;
		gap: 0.75rem;
		margin-block-start: 0.5rem;
		padding: 0.75rem;
		border: 1px solid rgb(255 255 255 / 0.2);
		border-radius: 0.5rem;
		background-color: rgb(255 255 255 / 0.08);
	}

	.article-filter-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	.article-filter-field {
		display: grid;
		gap: 0.25rem;
		font-size: 0.875rem;
	}

	.article-filter-field input,
	.article-filter-field select {
		width: 100%;
		height: 2.5rem;
		box-sizing: border-box;
		padding: 0.4rem 0.5rem;
		border: 1px solid rgb(255 255 255 / 0.35);
		border-radius: 0.375rem;
		background-color: rgb(0 0 0 / 0.2);
		color: inherit;
		color-scheme: dark;
		font: inherit;
	}

	.article-filter-select {
		position: relative;
		display: block;
	}

	.article-filter-field select {
		appearance: none;
		padding-inline-end: 2rem;
	}

	.article-filter-select-icon {
		position: absolute;
		inset-block-start: 50%;
		inset-inline-end: 0.65rem;
		display: grid;
		place-items: center;
		transform: translateY(-50%);
		color: rgb(255 255 255 / 0.7);
		font-size: 1rem;
		pointer-events: none;
	}

	.article-filter-tags {
		display: grid;
		gap: 0.25rem;
		margin: 0;
		padding: 0;
		border: 0;
	}

	.article-filter-tag-options {
		display: flex;
		max-height: 8rem;
		flex-wrap: wrap;
		gap: 0.4rem;
		overflow-y: auto;
		overscroll-behavior: contain;
		padding: 0.25rem;
		border: 1px solid rgb(255 255 255 / 0.2);
		border-radius: 0.375rem;
	}

	.article-filter-tag-search-label {
		font-size: 0.875rem;
	}

	.article-filter-tag-search-input {
		padding-inline-end: 0.75rem;
	}

	.article-filter-no-tags {
		color: rgb(255 255 255 / 0.7);
		font-size: 0.875rem;
	}

	.article-filter-tag {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.25rem 0.5rem;
		border: 1px solid rgb(255 255 255 / 0.25);
		border-radius: 9999px;
		background-color: rgb(255 255 255 / 0.08);
		font-size: 0.875rem;
		cursor: pointer;
		transition:
			background-color 150ms ease,
			border-color 150ms ease,
			transform 150ms ease;
	}

	.article-filter-tag:hover {
		transform: translateY(-1px);
		border-color: rgb(255 255 255 / 0.55);
		background-color: rgb(255 255 255 / 0.16);
	}

	.article-filter-actions {
		display: flex;
		justify-content: flex-end;
	}

	@media (prefers-reduced-motion: reduce) {
		.article-filter-tag {
			transition: none;
		}

		.article-filter-tag:hover {
			transform: none;
		}
	}

	@media (max-width: 480px) {
		.article-filter-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
