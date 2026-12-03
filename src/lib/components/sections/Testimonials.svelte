<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { TESTIMONIALS } from '$lib/data/testimonials';

  // Infinite moving cards (Aceternity), shown only when real testimonials exist.
  const rows =
    TESTIMONIALS.length > 3
      ? [TESTIMONIALS.filter((_, i) => i % 2 === 0), TESTIMONIALS.filter((_, i) => i % 2 === 1)]
      : [TESTIMONIALS];
  const initials = (n: string) =>
    n
      .split(' ')
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
</script>

{#if TESTIMONIALS.length}
  <section class="sec" aria-labelledby="h-proof" style="padding-top:0">
    <div class="wrap">
      <div class="in head">
        <h2 id="h-proof" class="h2 grad" use:reveal>Kata pemilik usaha</h2>
      </div>
    </div>
    {#each rows as row, r (r)}
      <div class="marquee" class:rev={r === 1}>
        <div class="track">
          {#each [0, 1] as copy (copy)}
            {#each row as t (t.name + t.quote)}
              <figure class="card" aria-hidden={copy === 1 ? 'true' : undefined}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  {#if t.photo}<img src={t.photo} alt="" width="40" height="40" />{:else}<span
                      class="av">{initials(t.name)}</span
                    >{/if}
                  <span
                    ><span class="t3">{t.name}</span><br /><span class="b6 muted"
                      >{t.role} · {t.product}</span
                    ></span
                  >
                </figcaption>
              </figure>
            {/each}
          {/each}
        </div>
      </div>
    {/each}
  </section>
{/if}

<style>
  .marquee {
    margin-top: 32px;
    overflow: hidden;
    -webkit-mask: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
    mask: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
  }
  .marquee:first-of-type {
    margin-top: 48px;
  }
  .track {
    display: flex;
    gap: 16px;
    width: max-content;
    animation: slide 60s linear infinite;
  }
  .rev .track {
    animation-direction: reverse;
  }
  .marquee:hover .track {
    animation-play-state: paused;
  }
  @keyframes slide {
    to {
      transform: translateX(-50%);
    }
  }
  .card {
    margin: 0;
    width: 380px;
    padding: 24px;
    border-radius: 16px;
    background: #fff;
    box-shadow:
      0 0 0 1px var(--line),
      0 1px 2px rgba(0, 0, 0, 0.04);
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  blockquote {
    margin: 0;
    font-size: 16px;
    line-height: 24px;
  }
  figcaption {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .av,
  img {
    width: 40px;
    height: 40px;
    border-radius: 999px;
    flex: none;
  }
  .av {
    display: grid;
    place-items: center;
    background: var(--soft);
    font-size: 14px;
    font-weight: 600;
  }
  @media (max-width: 640px) {
    .card {
      width: 300px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .track {
      animation: none;
      overflow-x: auto;
    }
  }
</style>
