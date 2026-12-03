<script lang="ts">
  import { onScrollFrame } from '$lib/actions/scroll';

  // Scroll reveal (ReactBits): each word sharpens and brightens as it crosses 72% of the screen.
  const TEXT =
    'Software seharusnya mengikuti cara bisnis Anda bekerja, bukan bisnis yang dipaksa mengikuti software.';
  const words = TEXT.split(' ');
  let tops: HTMLSpanElement[] = [];
  let on = $state(words.map(() => false));
  const watch = (node: HTMLElement) =>
    onScrollFrame(node, (_r, vh) => {
      on = tops.map((w) => !w || w.getBoundingClientRect().top < vh * 0.72);
    });
</script>

<section class="tag wrap" aria-labelledby="h-tag">
  <div class="in">
    <h2 id="h-tag" class="t4 k">Prinsip kami</h2>
    <p class="big" use:watch>
      <span class="sr-only">{TEXT}</span>
      {#each words as w, i (i)}<span
          class="w"
          class:on={on[i]}
          bind:this={tops[i]}
          aria-hidden="true">{w}</span
        >{' '}{/each}
    </p>
    <p class="sub">
      Karena itu PosCare membuat aplikasi terpisah untuk spa, sport center, kuliner, apotek,
      laundry, dan retail, di atas fondasi yang sama.
    </p>
  </div>
</section>

<style>
  .tag {
    background: var(--dark);
    color: #fff;
    padding-block: 160px;
  }
  .k {
    color: #71717a;
  }
  .big {
    margin-top: 24px;
    max-width: 960px;
    font-size: 60px;
    line-height: 64px;
    font-weight: 600;
    letter-spacing: -0.04em;
  }
  .w {
    display: inline-block;
    opacity: 0.15;
    filter: blur(4px);
    transition:
      opacity 0.6s var(--ease),
      filter 0.6s var(--ease);
  }
  .w.on {
    opacity: 1;
    filter: none;
  }
  .sub {
    margin-top: 32px;
    max-width: 560px;
    color: #a1a1aa;
    font-size: 18px;
    line-height: 28px;
  }
  @media (max-width: 640px) {
    .tag {
      padding-block: 96px;
    }
    .big {
      font-size: 36px;
      line-height: 40px;
    }
  }
</style>
