<script lang="ts">
  import { page } from '$app/state';
  import { SITE } from '$lib/data/site';

  let {
    title,
    description = SITE.description,
    jsonLd = [],
    noindex = false,
  }: { title?: string; description?: string; jsonLd?: object[]; noindex?: boolean } = $props();

  const full = $derived(
    title
      ? `${title} · ${SITE.name}`
      : `${SITE.name}: kelola bisnis lebih mudah dalam satu platform`,
  );
  const canonical = $derived(new URL(page.url.pathname, SITE.url).href);
  const og = new URL('/og-image.png', SITE.url).href;
  // Escape "<" so a value can never close the script tag early.
  const ld = (o: object) =>
    `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}<\/script>`;
</script>

<svelte:head>
  <title>{full}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />
  {#if noindex}<meta name="robots" content="noindex" />{/if}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE.name} />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:title" content={full} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:image" content={og} />
  <meta name="twitter:card" content="summary_large_image" />
  {#each jsonLd as o, i (i)}{@html ld(o)}{/each}
</svelte:head>
