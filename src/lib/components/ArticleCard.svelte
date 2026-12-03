<script lang="ts">
	import { resolve } from '$app/paths';
	import { fade } from 'svelte/transition';
	import Header from '$lib/components/Header.svelte';
	import Icon from '@iconify/svelte';
	import bookOpenIcon from '@iconify-icons/at-icons/book-open';

	type Article = {
		slug: string;
		title: string;
		date: string;
		dateISO: string;
		tags: string[];
		author: string;
		description: string;
		image?: string;
		imageAlt?: string;
		draft?: boolean;
	};

	type Props = {
		post?: Article;
		skeleton?: boolean;
		loading?: boolean;
		staggerIndex?: number;
	};

	let { post, skeleton = false, loading = false, staggerIndex = 0 }: Props = $props();
	const prefersReducedMotion =
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
</script>

<li
	class="article-result-container article-result"
	class:has-image={!skeleton && !!post?.image}
	class:has-placeholder={skeleton || !post?.image}
	class:skeleton-card={skeleton}
	class:loading={skeleton && loading}
	aria-hidden={skeleton}
	transition:fade={{
		duration: skeleton || prefersReducedMotion ? 0 : 180,
		delay: skeleton || prefersReducedMotion ? 0 : Math.min(staggerIndex, 5) * 35
	}}
>
	{#if skeleton}
		<div class="skeleton-content">
			<span class="skeleton-line skeleton-title"></span>
			<span class="skeleton-line skeleton-meta"></span>
			<span class="skeleton-line"></span>
			<span class="skeleton-line skeleton-description-short"></span>
		</div>
		<div class="skeleton-media"></div>
	{:else if post}
		<a class="article-card-link" href={resolve('/blog/[slug]', { slug: post.slug })}>
			{#if post.image}
				<img class="article-thumbnail" src={post.image} alt="" loading="lazy" />
			{:else}
				<div class="article-placeholder" aria-hidden="true">
					<Icon icon={bookOpenIcon} class="text-4xl text-gray-400" />
				</div>
			{/if}
			<div class="article-card-content">
				<div class="article-card-heading">
					<Header size={4}>
						{post.title}
						{#if post.draft}
							<span class="draft-label">Draft</span>
						{/if}
					</Header>
				</div>
				<p class="article-card-meta">
					<time datetime={post.dateISO}>{post.date}</time> · {post.author}
				</p>
				<p class="article-description">{post.description}</p>
				<div class="article-card-tags">
					{#if post.tags.length}
						<ul class="article-tags" aria-label="Article tags">
							{#each post.tags as tag}
								<li class="article-tag">{tag}</li>
							{/each}
						</ul>
					{/if}
				</div>
			</div>
		</a>
	{/if}
</li>

<style>
	.article-result-container {
		position: relative;
		display: grid;
		border: 1px solid rgb(255 255 255 / 0.2);
		border-radius: 0.5rem;
		background-color: rgb(255 255 255 / 0.08);
		padding: 0;
		transition:
			transform 160ms ease,
			background-color 150ms ease,
			border-color 150ms ease,
			box-shadow 160ms ease;
	}

	.article-result-container:not(.skeleton-card):hover,
	.article-result-container:not(.skeleton-card):focus-within {
		transform: translateY(-2px);
		border-color: rgb(255 255 255 / 0.4);
		background-color: rgb(255 255 255 / 0.12);
		box-shadow: 0 0.5rem 1.25rem rgb(0 0 0 / 0.2);
	}

	.article-result-container:not(.skeleton-card):active {
		transform: translateY(0) scale(0.99);
	}

	.article-result-container.has-image,
	.article-result-container.has-placeholder {
		overflow: hidden;
	}

	.article-result.skeleton-card.has-placeholder {
		padding-right: 9rem;
	}

	.article-result-container.skeleton-card {
		display: block;
		padding: 0.75rem;
	}

	.article-card-link {
		position: relative;
		grid-area: 1 / 1;
		display: block;
		padding: 0.25rem 0.75rem;
		color: inherit;
		text-decoration: none;
	}

	.article-result.has-image .article-card-link,
	.article-result.has-placeholder .article-card-link {
		padding-right: 9rem;
	}

	.article-card-link:hover {
		color: inherit;
		text-decoration: none;
	}

	.article-card-link:focus-visible {
		outline-offset: -3px;
	}

	.article-card-content {
		display: grid;
		height: 100%;
		grid-template-rows: auto auto auto 1fr;
		row-gap: 0.25rem;
		align-content: start;
		padding-block-end: 0.25rem;
	}

	.article-card-heading :global(h4) {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		line-clamp: 2;
		-webkit-line-clamp: 2;
	}

	.article-card-meta {
		overflow: hidden;
		color: rgb(255 255 255 / 0.65);
		font-size: 0.8rem;
		line-height: 1.25rem;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.article-description {
		display: -webkit-box;
		overflow: hidden;
		min-height: 1.25rem;
		font-size: 0.875rem;
		line-height: 1.25rem;
		-webkit-box-orient: vertical;
		line-clamp: 1;
		-webkit-line-clamp: 1;
	}

	.article-card-tags {
		min-height: 1.35rem;
		align-self: end;
		overflow: hidden;
	}

	.article-tags {
		display: flex;
		overflow: hidden;
		flex-wrap: nowrap;
		gap: 0.3rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.article-tag {
		border: 1px solid rgb(255 255 255 / 0.25);
		border-radius: 9999px;
		background-color: rgb(255 255 255 / 0.08);
		padding: 0.05rem 0.45rem;
		font-size: 0.7rem;
		line-height: 1.4;
	}

	.article-thumbnail {
		position: absolute;
		inset: 0 0 0 auto;
		display: block;
		width: 8rem;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}

	.article-placeholder,
	.skeleton-media {
		position: absolute;
		inset: 0 0 0 auto;
		display: grid;
		width: 8rem;
		place-items: center;
		border-left: 1px solid rgb(255 255 255 / 0.2);
	}

	.article-placeholder {
		color: rgb(255 255 255 / 0.7);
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

	.skeleton-content {
		display: grid;
		gap: 0.5rem;
	}

	.skeleton-line {
		height: 0.75rem;
		border-radius: 0.25rem;
		background-color: rgb(255 255 255 / 0.14);
	}

	.skeleton-title {
		width: 60%;
		height: 1.25rem;
	}

	.skeleton-meta {
		width: 35%;
	}

	.skeleton-description-short {
		width: 70%;
	}

	.skeleton-media {
		background-color: rgb(255 255 255 / 0.08);
	}

	.skeleton-card.loading .skeleton-line,
	.skeleton-card.loading .skeleton-media {
		animation: skeleton-pulse 1.6s ease-in-out infinite;
	}

	@keyframes skeleton-pulse {
		50% {
			opacity: 0.45;
		}
	}

	@media (max-width: 480px) {
		.article-result.skeleton-card.has-placeholder {
			padding-right: 5.75rem;
		}

		.article-result.has-image .article-card-link,
		.article-result.has-placeholder .article-card-link {
			padding-right: 5.75rem;
		}

		.article-thumbnail,
		.article-placeholder,
		.skeleton-media {
			width: 5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.article-result-container {
			transition: none;
		}

		.article-result-container:not(.skeleton-card):hover,
		.article-result-container:not(.skeleton-card):focus-within,
		.article-result-container:not(.skeleton-card):active {
			transform: none;
			box-shadow: none;
		}

		.skeleton-line,
		.skeleton-media {
			animation: none;
		}
	}
</style>
