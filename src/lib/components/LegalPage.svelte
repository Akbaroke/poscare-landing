<script lang="ts">
  import { onMount } from 'svelte';
  import { LEGAL_EFFECTIVE_DATE, type LegalSection } from '$lib/data/legal';
  import { SITE, whatsapp } from '$lib/data/site';
  import Seo from './Seo.svelte';
  import Icon from './ui/Icon.svelte';

  let {
    kind,
    title,
    description,
    intro,
    summary,
    sections,
  }: {
    kind: 'privacy' | 'terms';
    title: string;
    description: string;
    intro: string;
    summary: string[];
    sections: LegalSection[];
  } = $props();

  const DOCS = [
    { kind: 'privacy', href: '/privasi', label: 'Kebijakan Privasi' },
    { kind: 'terms', href: '/syarat', label: 'Syarat dan Ketentuan' },
  ] as const;
  const effective = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(`${LEGAL_EFFECTIVE_DATE}T00:00:00+07:00`));
  const num = (i: number) => String(i + 1).padStart(2, '0');

  let active = $state('');
  onMount(() => {
    let ticking = false;
    const run = () => {
      ticking = false;
      let cur = sections[0]?.id ?? '';
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < 220) cur = s.id;
      }
      active = cur;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(run);
      }
    };
    run();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  });
</script>

<Seo {title} {description} />

<header class="wrap top">
  <div class="in">
    <nav aria-label="Breadcrumb" class="b6 crumb">
      <a href="/">Beranda</a><span aria-hidden="true">/</span><span>Legal</span><span
        aria-hidden="true">/</span
      ><span aria-current="page">{title}</span>
    </nav>
    <h1 class="h2 grad">{title}</h1>
    <div class="prose intro">{@html intro}</div>
    <dl class="b6">
      <div>
        <dt>Berlaku sejak</dt>
        <dd><time datetime={LEGAL_EFFECTIVE_DATE}>{effective}</time></dd>
      </div>
      <div>
        <dt>Dikelola oleh</dt>
        <dd>{SITE.company}</dd>
      </div>
      <div>
        <dt>Berlaku untuk</dt>
        <dd>poscare.id dan produk PosCare</dd>
      </div>
    </dl>
    <nav class="docs t4" aria-label="Dokumen legal">
      {#each DOCS as d (d.kind)}
        <a href={d.href} aria-current={d.kind === kind ? 'page' : undefined}>{d.label}</a>
      {/each}
    </nav>
  </div>
</header>

<div class="wrap">
  <div class="in body">
    <aside>
      <details class="toc-m">
        <summary class="t4">Daftar isi</summary>
        <ol class="b6">
          {#each sections as s, i (s.id)}<li>
              <a href="#{s.id}"><span>{num(i)}</span>{s.title}</a>
            </li>{/each}
        </ol>
      </details>
      <nav class="toc" aria-labelledby="toc-t">
        <p id="toc-t" class="c5 muted">Di halaman ini</p>
        <ol class="b6">
          {#each sections as s, i (s.id)}
            <li><a href="#{s.id}" class:on={active === s.id}><span>{num(i)}</span>{s.title}</a></li>
          {/each}
        </ol>
      </nav>
    </aside>

    <div class="doc">
      <section class="spot summary" aria-labelledby="sum-t">
        <h2 id="sum-t" class="t3">Ringkasnya</h2>
        <ul>
          {#each summary as s (s)}<li><Icon name="check-circle" size={18} />{s}</li>{/each}
        </ul>
        <p class="c5 muted">
          Ringkasan ini untuk memudahkan. Yang berlaku adalah isi lengkap di bawah.
        </p>
      </section>

      {#each sections as s, i (s.id)}
        <section id={s.id} class="part" aria-labelledby="{s.id}-t">
          <p class="n c5">{num(i)}</p>
          <h2 id="{s.id}-t" class="h5">{s.title}</h2>
          <div class="prose">{@html s.html}</div>
        </section>
      {/each}

      <section class="contact" aria-labelledby="ct-t">
        <h2 id="ct-t" class="h6">Ada pertanyaan tentang dokumen ini?</h2>
        <p class="b6">Permintaan terkait data pribadi kami tanggapi paling lambat 3 x 24 jam.</p>
        <div class="acts">
          <a
            class="btn btn-light"
            href={whatsapp(`Halo PosCare, saya ingin bertanya tentang ${title}: `)}
            rel="noopener"><Icon name="whatsapp-logo" size={18} />WhatsApp {SITE.whatsappDisplay}</a
          >
          <a class="btn ghost" href="mailto:{SITE.email}"
            ><Icon name="envelope-simple" size={18} />{SITE.email}</a
          >
        </div>
      </section>
    </div>
  </div>
</div>

<style>
  .top {
    padding-top: 144px;
  }
  .crumb {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    color: var(--muted);
  }
  .crumb a:hover {
    color: var(--ink);
  }
  .crumb [aria-current] {
    color: var(--ink);
  }
  h1 {
    margin-top: 16px;
  }
  .intro {
    margin-top: 16px;
    max-width: 680px;
  }
  dl {
    display: flex;
    flex-wrap: wrap;
    gap: 12px 32px;
    margin: 24px 0 0;
  }
  dt {
    color: var(--muted);
  }
  dd {
    margin: 2px 0 0;
    font-weight: 500;
  }
  .docs {
    display: flex;
    gap: 8px;
    margin-top: 32px;
  }
  .docs a {
    padding: 8px 16px;
    border-radius: 999px;
    box-shadow: 0 0 0 1px var(--line);
    background: #fff;
    color: var(--muted);
  }
  .docs a[aria-current='page'] {
    background: var(--ink);
    color: #fff;
    box-shadow: none;
  }
  .body {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 64px;
    padding-block: 48px 96px;
  }
  aside {
    position: sticky;
    top: 96px;
    align-self: start;
    max-height: calc(100vh - 120px);
    overflow-y: auto;
  }
  .toc ol,
  .toc-m ol {
    list-style: none;
    margin: 12px 0 0;
    padding: 0;
  }
  .toc a,
  .toc-m a {
    display: flex;
    gap: 12px;
    padding: 6px 0 6px 12px;
    color: var(--muted);
    box-shadow: inset 2px 0 0 var(--line);
    transition:
      color 0.3s var(--ease),
      box-shadow 0.3s var(--ease);
  }
  .toc a:hover {
    color: var(--ink);
  }
  .toc a.on {
    color: var(--ink);
    font-weight: 500;
    box-shadow: inset 2px 0 0 var(--orange);
  }
  .toc span,
  .toc-m span {
    width: 20px;
    flex: none;
    color: #a1a1aa;
    font-variant-numeric: tabular-nums;
  }
  .toc-m {
    display: none;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 0 0 1px var(--line);
    padding: 12px 16px;
  }
  .toc-m summary {
    cursor: pointer;
  }
  .doc {
    max-width: 760px;
  }
  .summary {
    padding: 24px;
  }
  .summary ul {
    list-style: none;
    margin: 16px 0;
    padding: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 24px;
  }
  .summary li {
    display: flex;
    gap: 8px;
    font-size: 14px;
    line-height: 20px;
  }
  .summary li :global(.ic) {
    color: var(--ok);
    margin-top: 1px;
  }
  .part {
    padding-block: 40px;
    box-shadow: inset 0 -1px 0 var(--line);
    scroll-margin-top: 96px;
  }
  .n {
    color: var(--orange-ink);
  }
  .part h2 {
    margin-top: 4px;
  }
  .prose {
    margin-top: 12px;
  }
  .prose :global(p),
  .prose :global(li) {
    color: #52525b;
    line-height: 28px;
  }
  .prose :global(p + p),
  .prose :global(p + ul),
  .prose :global(ul + p) {
    margin-top: 12px;
  }
  .prose :global(ul) {
    padding-left: 20px;
    margin: 0;
  }
  .prose :global(li + li) {
    margin-top: 6px;
  }
  .prose :global(strong) {
    color: var(--ink);
    font-weight: 500;
  }
  .prose :global(a) {
    color: var(--ink);
    font-weight: 500;
    text-decoration: underline;
    text-decoration-color: var(--orange);
    text-underline-offset: 3px;
  }
  .contact {
    margin-top: 48px;
    padding: 32px;
    border-radius: 24px;
    background: var(--dark2);
    color: #fff;
  }
  .contact p {
    margin-top: 8px;
    color: #a1a1aa;
  }
  .acts {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 24px;
  }
  .ghost {
    color: #fff;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.2);
  }
  .ghost:hover {
    background: rgba(255, 255, 255, 0.06);
  }
  @media (max-width: 960px) {
    .body {
      grid-template-columns: minmax(0, 1fr);
      gap: 24px;
    }
    aside {
      position: static;
      max-height: none;
    }
    .toc {
      display: none;
    }
    .toc-m {
      display: block;
    }
    .summary ul {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (max-width: 640px) {
    .top {
      padding-top: 112px;
    }
    .contact {
      padding: 24px;
    }
  }
</style>
