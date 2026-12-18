<script lang="ts">
	import '../app.css';
	import { page, updated } from '$app/state';
	import { beforeNavigate } from '$app/navigation';
	import Nav from '#lib/components/Nav.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { alternates } from '#lib/seo.js';

	let { children } = $props();

	// After a deploy, an open tab still runs the old build. Once SvelteKit has seen the new
	// version (poll in vite.config.ts, tab refocus, or a server response), load the next page
	// in full instead of fetching the old build's files, which no longer exist.
	beforeNavigate(({ willUnload, to }) => {
		if (updated.current && !willUnload && to?.url) {
			location.href = to.url.href;
		}
	});
</script>

<svelte:head>
	<!-- Favicon set generated from static/Semberija fav.svg -->
	<link rel="icon" href="/favicon.ico" sizes="48x48" />
	<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
	<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />

	<!-- Tells search engines which URL is this page in each language. Skipped on error pages. -->
	{#if page.status < 400}
		{#each alternates(page.url) as alternate (alternate.hreflang)}
			<link rel="alternate" hreflang={alternate.hreflang} href={alternate.href} />
		{/each}
	{/if}
</svelte:head>

<Nav />
<main>
	{@render children()}
</main>
<Footer />

<style>
	main {
		min-height: 100vh;
	}
</style>
