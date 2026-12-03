<script lang="ts">
  import { PRODUCTS } from '$lib/data/products';
  // Logo loop (ReactBits): the family scrolls past; four copies keep the track seamless.
  const copies = [0, 1, 2, 3];
</script>

<div class="wrap">
  <p class="label b6">Satu keluarga, enam industri</p>
  <div class="loop">
    <div class="track">
      {#each copies as c (c)}
        {#each PRODUCTS as p (p.id)}
          <span style="--c:{p.color}" aria-hidden={c > 0 ? 'true' : undefined}
            ><img src={p.mark} alt="" width="32" height="32" />{p.short}<b>Care</b></span
          >
        {/each}
      {/each}
    </div>
  </div>
</div>

<style>
  .label {
    text-align: center;
    color: var(--muted);
  }
  .loop {
    padding-block: 32px 48px;
    overflow: hidden;
    -webkit-mask: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
    mask: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  }
  .track {
    display: flex;
    gap: 64px;
    width: max-content;
    animation: loop 32s linear infinite;
  }
  .loop:hover .track {
    animation-play-state: paused;
  }
  @keyframes loop {
    to {
      transform: translateX(-50%);
    }
  }
  span {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 20px;
    line-height: 28px;
    font-weight: 600;
    letter-spacing: -0.01em;
    white-space: nowrap;
    color: #3f3f46;
  }
  img {
    width: 32px;
    height: 32px;
    object-fit: contain;
  }
  b {
    font-weight: 600;
    color: var(--c);
  }
  @media (prefers-reduced-motion: reduce) {
    .track {
      animation: none;
      flex-wrap: wrap;
      justify-content: center;
      width: auto;
    }
  }
</style>
