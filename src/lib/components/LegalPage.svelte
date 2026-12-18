<script lang="ts">
	import { page } from '$app/state';
	import { deLocalizeHref, localizeHref } from '#lib/paraglide/runtime.js';
	import { company } from '#lib/company.js';
	import { legalPages, legalTexts, formatDate, LEGAL_UPDATED, type LegalPageKey } from '#lib/legal/index.js';
	import { reveal } from '#lib/actions/reveal.js';

	let { doc }: { doc: LegalPageKey } = $props();

	// The language only changes with a full page load (the switchers use data-sveltekit-reload),
	// so the texts for it are read once.
	const t = legalTexts();
	const content = $derived(t[doc]);
	const current = $derived(deLocalizeHref(page.url.pathname));
</script>

<svelte:head>
	<title>{content.title} — Semberija.app</title>
	<meta name="description" content={content.description} />
</svelte:head>

{#snippet companyDetails()}
	<section class="company" aria-labelledby="company-details">
		<h2 id="company-details">{t.ui.companyHeading}</h2>
		<dl>
			<div><dt>{t.ui.name}</dt><dd>{company.name}</dd></div>
			<div><dt>{t.ui.office}</dt><dd>{t.officeAddress}</dd></div>
			<div><dt>{t.ui.register}</dt><dd>{t.registerName}</dd></div>
			<div><dt>{t.ui.regNumber}</dt><dd>{company.registrationNumber}</dd></div>
			<div><dt>{t.ui.taxId}</dt><dd>{company.taxId}</dd></div>
			<div>
				<dt>{t.ui.established}</dt>
				<dd><time datetime={company.established}>{formatDate(company.established)}</time></dd>
			</div>
			<div><dt>{t.ui.email}</dt><dd><a href="mailto:{company.email}">{company.email}</a></dd></div>
			<div>
				<dt>{t.ui.privacyEmail}</dt>
				<dd><a href="mailto:{company.privacyEmail}">{company.privacyEmail}</a></dd>
			</div>
		</dl>
	</section>
{/snippet}

<div class="page-wrap">
	<header class="legal-top reveal-card" use:reveal>
		<div class="container">
			<p class="breadcrumb"><a href={localizeHref('/')}>Semberija.app</a> / {content.title}</p>
			<h1>{content.title}</h1>
			<p class="updated">
				{t.ui.lastUpdated} <time datetime={LEGAL_UPDATED}>{formatDate(LEGAL_UPDATED)}</time>
			</p>
		</div>
	</header>

	<div class="legal-body reveal-card" use:reveal>
		<div class="container">
			<article class="legal-content">
				<p class="lead">{content.intro}</p>

				<!-- On /legal the company details are the content, so they come first -->
				{#if doc === 'legal'}
					{@render companyDetails()}
				{/if}

				{#each content.sections as section (section.heading)}
					<section>
						<h2>{section.heading}</h2>
						{#each section.body as block, i (i)}
							{#if typeof block === 'string'}
								<p>{block}</p>
							{:else}
								<ul>
									{#each block.list as item (item)}
										<li>{item}</li>
									{/each}
								</ul>
							{/if}
						{/each}
					</section>
				{/each}

				{#if doc !== 'legal'}
					{@render companyDetails()}
				{/if}
			</article>

			<nav class="legal-nav" aria-labelledby="legal-nav-label">
				<p id="legal-nav-label" class="nav-label">{t.ui.navLabel}</p>
				{#each legalPages as key (key)}
					<a href={localizeHref(`/${key}`)} aria-current={current === `/${key}` ? 'page' : undefined}>
						{t[key].title}
					</a>
				{/each}
			</nav>
		</div>
	</div>
</div>

<style>
	.page-wrap {
		max-width: 1440px;
		margin: 0 auto;
		padding: calc(var(--nav-h) + 1.25rem) clamp(1rem, 3vw, 2rem) 3rem;
		display: flex;
		flex-direction: column;
		gap: clamp(1rem, 2.5vw, 1.5rem);
	}

	/* ─── HERO ─── */
	.legal-top {
		position: relative;
		overflow: hidden;
		isolation: isolate;
		background: var(--surface-dark);
		color: #FAF9F6;
		padding: clamp(2.75rem, 6vw, 4.5rem) var(--section-px);
		border-radius: var(--radius-bento);
		box-shadow: var(--shadow-dark-raised);
	}
	/* Glow */
	.legal-top::before {
		content: '';
		position: absolute;
		z-index: -1;
		inset: -30% -10% auto;
		height: 130%;
		background:
			radial-gradient(40% 50% at 15% 30%, rgba(120,170,240,0.35), transparent 70%),
			radial-gradient(35% 45% at 82% 50%, rgba(196,42,56,0.25), transparent 70%);
		filter: blur(30px);
		pointer-events: none;
	}
	/* Grid lines */
	.legal-top::after {
		content: '';
		position: absolute;
		z-index: -1;
		inset: 0;
		background:
			linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px) 0 0 / 56px 56px,
			linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px) 0 0 / 56px 56px;
		-webkit-mask-image: radial-gradient(ellipse 60% 80% at 78% 50%, #000 10%, transparent 75%);
		mask-image: radial-gradient(ellipse 60% 80% at 78% 50%, #000 10%, transparent 75%);
		pointer-events: none;
	}
	.legal-top .container { position: relative; max-width: var(--max-w); margin: 0 auto; }
	.breadcrumb {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		width: fit-content;
		margin-bottom: 1.5rem;
		padding: 0.4rem 1rem;
		border-radius: 50px;
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: rgba(250,249,246,0.65);
		background: rgba(255,255,255,0.08);
		box-shadow: inset 0 0 0 1px rgba(255,255,255,0.18);
	}
	.breadcrumb::before {
		content: '';
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: #f06a75;
		box-shadow: 0 0 0 4px rgba(240,106,117,0.2);
	}
	.breadcrumb a { color: #FAF9F6; text-decoration: none; transition: color 0.25s ease; }
	.breadcrumb a:hover { color: #f6a3aa; }
	h1 {
		font-family: var(--font-heading);
		font-size: clamp(2.4rem, 1.6rem + 3.5vw, 4.2rem);
		font-weight: 800;
		letter-spacing: -0.045em;
		/* Room for descenders: gradient text is clipped to the line box */
		line-height: 1.12;
		padding-bottom: 0.08em;
		text-wrap: balance;
		/* Long German and Russian words mustn't overflow on phones */
		overflow-wrap: break-word;
		hyphens: auto;
		margin-bottom: 1.1rem;
		background: linear-gradient(180deg, #ffffff 30%, #c9d4e4 100%);
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
	}
	.updated {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.45rem 0.95rem;
		border-radius: 50px;
		font-size: 0.8rem;
		font-weight: 600;
		color: rgba(250,249,246,0.8);
		background: rgba(255,255,255,0.05);
		box-shadow: inset 0 0 0 1px rgba(255,255,255,0.14);
	}
	.updated::before {
		content: '';
		width: 14px;
		height: 14px;
		background: currentColor;
		-webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7v5l3 2'/%3E%3C/svg%3E") center / contain no-repeat;
		mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7v5l3 2'/%3E%3C/svg%3E") center / contain no-repeat;
	}

	/* ─── BODY ─── */
	.legal-body {
		position: relative;
		overflow: clip;
		isolation: isolate;
		background: var(--surface-light);
		padding: clamp(2rem, 5vw, 4rem) var(--section-px);
		border-radius: var(--radius-bento);
		box-shadow: var(--shadow-light-raised);
	}
	/* Dotted backdrop */
	.legal-body::before {
		content: '';
		position: absolute;
		z-index: -1;
		inset: 0;
		background: radial-gradient(circle at 1px 1px, rgba(11,52,102,0.07) 1px, transparent 0) 0 0 / 22px 22px;
		-webkit-mask-image: linear-gradient(180deg, #000 0%, transparent 40%);
		mask-image: linear-gradient(180deg, #000 0%, transparent 40%);
		pointer-events: none;
	}
	.legal-body .container {
		max-width: var(--max-w);
		margin: 0 auto;
		display: grid;
		grid-template-columns: 1fr;
		gap: 1.5rem;
		align-items: start;
	}

	/* Document card */
	.legal-content {
		counter-reset: legal-h2;
		min-width: 0;
		padding: clamp(1.5rem, 4vw, 3.25rem);
		border-radius: 26px;
		background: #ffffff;
		box-shadow: 0 1px 2px rgba(15,23,42,0.04), 0 40px 80px -48px rgba(15,23,42,0.35), inset 0 0 0 1px rgba(15,23,42,0.06);
	}
	.lead {
		position: relative;
		margin-bottom: 2.25rem;
		padding: 0 0 2rem 1.25rem;
		font-size: 1.12rem;
		line-height: 1.7;
		color: var(--navy);
		border-bottom: 1px solid rgba(15,23,42,0.08);
	}
	.lead::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.3rem;
		bottom: 2.3rem;
		width: 3px;
		border-radius: 3px;
		background: var(--accent-line);
	}
	section + section,
	section + .company,
	.company + section {
		margin-top: 2.75rem;
		padding-top: 2rem;
		border-top: 1px solid rgba(15,23,42,0.07);
	}
	h2 {
		display: flex;
		align-items: baseline;
		gap: 0.85rem;
		margin-bottom: 0.9rem;
		font-family: var(--font-heading);
		font-size: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);
		font-weight: 800;
		letter-spacing: -0.025em;
		line-height: 1.25;
		color: var(--navy);
		overflow-wrap: break-word;
		hyphens: auto;
	}
	/* Numbered sections; the company details box isn't numbered */
	section:not(.company) h2 { counter-increment: legal-h2; }
	section:not(.company) h2::before {
		content: counter(legal-h2, decimal-leading-zero);
		flex-shrink: 0;
		font-size: 0.75rem;
		font-weight: 800;
		letter-spacing: 0.14em;
		color: var(--cta);
		transform: translateY(-0.15em);
	}
	p { margin-bottom: 0.9rem; font-size: 0.98rem; line-height: 1.8; color: #3d4450; }
	ul { margin: 0.5rem 0 1.2rem; padding: 0; list-style: none; }
	li {
		position: relative;
		margin-bottom: 0.45rem;
		padding-left: 1.6rem;
		font-size: 0.98rem;
		line-height: 1.7;
		color: #3d4450;
	}
	li::before {
		content: '';
		position: absolute;
		left: 0.25rem;
		top: 0.65em;
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: linear-gradient(150deg, #1c5aa8, #0b3466);
		box-shadow: 0 0 0 3px rgba(28,90,168,0.12);
	}
	.legal-content a {
		color: var(--navy);
		font-weight: 600;
		text-decoration: underline;
		text-decoration-color: rgba(155,17,30,0.35);
		text-underline-offset: 3px;
		transition: color 0.2s ease, text-decoration-color 0.2s ease;
	}
	.legal-content a:hover { color: var(--cta); text-decoration-color: var(--cta); }

	/* Company details */
	.company {
		padding: 1.25rem 1.5rem;
		border-radius: 18px;
		color: var(--navy);
		background: linear-gradient(160deg, #f7f6f2, #ffffff);
		box-shadow: inset 0 0 0 1px rgba(15,23,42,0.07), inset 3px 0 0 #1c5aa8;
	}
	.company h2 { font-size: 1.1rem; }
	dl > div {
		display: grid;
		grid-template-columns: minmax(0, 14rem) 1fr;
		gap: 1rem;
		padding-block: 0.5rem;
		font-size: 0.95rem;
	}
	dl > div + div { border-top: 1px solid rgba(15,23,42,0.07); }
	dt { font-weight: 700; }
	/* Long email addresses mustn't overflow on narrow screens */
	dd { overflow-wrap: anywhere; color: #3d4450; }

	/* Document navigation */
	.legal-nav {
		order: -1;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		padding: 1rem;
		border-radius: 22px;
		background: #ffffff;
		box-shadow: 0 1px 2px rgba(15,23,42,0.04), 0 14px 30px -22px rgba(15,23,42,0.3), inset 0 0 0 1px rgba(15,23,42,0.06);
	}
	.nav-label {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		width: 100%;
		margin: 0.2rem 0.3rem 0.5rem;
		font-family: var(--font-sans);
		font-size: 0.72rem;
		font-weight: 700;
		line-height: 1.4;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: #6b7380;
	}
	.nav-label::before { content: ''; width: 18px; height: 2px; border-radius: 2px; background: var(--accent-line); }
	.legal-nav a {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.55rem 0.85rem;
		border-radius: 12px;
		font-size: 0.88rem;
		font-weight: 600;
		color: #4a525e;
		text-decoration: none;
		background: #f4f3ef;
		transition: color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
	}
	.legal-nav a:hover { color: var(--navy); background: #ecebe6; }
	.legal-nav a[aria-current='page'] {
		color: #FAF9F6;
		background: linear-gradient(150deg, #1c5aa8 0%, #0b3466 100%);
		box-shadow: 0 10px 22px -12px rgba(11,52,102,0.7);
	}
	.legal-nav a:focus-visible,
	.legal-content a:focus-visible,
	.breadcrumb a:focus-visible { outline: 2px solid var(--cta); outline-offset: 2px; }

	/* em, not px, so the layout also switches when visitors scale up text */
	@media (max-width: 40em) {
		dl > div { grid-template-columns: 1fr; gap: 0; }
	}

	@media (min-width: 56.25em) {
		.legal-body .container {
			grid-template-columns: minmax(0, 1fr) 16.25rem;
			gap: 2.5rem;
		}
		.legal-nav {
			position: sticky;
			top: calc(var(--nav-h) + 1.5rem);
			order: 0;
			flex-direction: column;
			flex-wrap: nowrap;
			gap: 0.3rem;
			padding: 1.1rem;
		}
		.nav-label { margin: 0.2rem 0.4rem 0.7rem; }
		.legal-nav a { background: transparent; }
		.legal-nav a:hover { background: #f4f3ef; }
		.legal-nav a[aria-current='page'] { background: linear-gradient(150deg, #1c5aa8 0%, #0b3466 100%); }
		.legal-nav a::after {
			content: '';
			margin-left: auto;
			width: 6px;
			height: 6px;
			border-radius: 50%;
			background: transparent;
			transition: background 0.25s ease;
		}
		.legal-nav a[aria-current='page']::after { background: #f06a75; box-shadow: 0 0 0 3px rgba(240,106,117,0.25); }
	}

	@media (prefers-reduced-motion: reduce) {
		.legal-nav a, .legal-nav a::after, .legal-content a, .breadcrumb a { transition: none; }
	}
</style>
