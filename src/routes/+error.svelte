<script lang="ts">
	import { page } from '$app/state';
	import { m } from '#lib/paraglide/messages.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';

	const notFound = $derived(page.status === 404);
	const title = $derived(notFound ? m.error_not_found_title() : m.error_generic_title());
</script>

<svelte:head>
	<title>{title} — Semberija.app</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="error">
	<p class="status">{page.status}</p>
	<h1>{title}</h1>
	<p class="lead">{notFound ? m.error_not_found_text() : m.error_generic_text()}</p>
	<a class="home" href={localizeHref('/')}>{m.error_back_home()}</a>
</section>

<style>
	.error {
		max-width: var(--max-w);
		margin-inline: auto;
		/* The nav is fixed, so the content starts below it */
		padding: calc(var(--nav-h) + 4rem) var(--section-px) 6rem;
		text-align: center;
	}

	.status {
		font-family: var(--font-heading);
		color: var(--cta);
		font-size: clamp(4rem, 2rem + 8vw, 7rem);
		font-weight: 800;
		line-height: 1;
		letter-spacing: -0.04em;
	}

	h1 {
		font-family: var(--font-heading);
		font-size: clamp(1.5rem, 1rem + 2vw, 2.25rem);
		margin-block: 1rem 0.75rem;
	}

	.lead {
		color: var(--muted);
		max-width: 40ch;
		margin-inline: auto;
		margin-bottom: 2rem;
	}

	.home {
		display: inline-block;
		background: var(--cta);
		color: var(--cta-text);
		font-weight: 700;
		text-decoration: none;
		padding: 0.75rem 1.5rem;
		border-radius: 50px;
		transition: background-color 0.2s ease;
	}

	.home:hover {
		background: var(--cta-hover);
	}
</style>
