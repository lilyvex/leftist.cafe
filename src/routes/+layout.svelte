<script lang="ts">
	import SkyBackground from '../lib/components/SkyBackground.svelte';
	import './layout.css';
	import '@fortawesome/fontawesome-svg-core/styles.css';
	import favicon from '../lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="fediverse:creator" content="lilyv@transfem.social" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link href="https://fonts.googleapis.com/css2?family=Huninn&display=swap" rel="stylesheet" />
</svelte:head>

<SkyBackground />

{@render children()}
