<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { magnet, spotlight } from '$lib/actions/pointer';
  import Icon from '../ui/Icon.svelte';

  const POINTS = [
    'Coba gratis tanpa bayar di awal',
    'Langganan tidak diperpanjang otomatis',
    'Bayar langganan lewat QRIS',
  ];
</script>

<section class="sec wrap" aria-labelledby="h-final" style="padding-top:0">
  <div class="in final" use:spotlight use:reveal>
    <div class="head">
      <h2 id="h-final" class="h2 light">Coba dulu, putuskan kemudian</h2>
      <p class="lead">Pilih solusi untuk usaha Anda dan mulai dengan masa coba gratis.</p>
    </div>
    <ul class="b6">
      {#each POINTS as p (p)}<li><Icon name="check-circle" size={16} />{p}</li>{/each}
    </ul>
    <!-- Moving border (Aceternity) around the one primary action. -->
    <span class="mb" data-magnet-box
      ><a class="btn" href="#produk" use:magnet
        >Temukan solusi untuk bisnis Anda<Icon name="arrow-right" size={18} /></a
      ></span
    >
  </div>
</section>

<style>
  @property --a {
    syntax: '<angle>';
    initial-value: 0deg;
    inherits: false;
  }
  .final {
    position: relative;
    border-radius: 32px;
    background: var(--dark2);
    color: #fff;
    padding: 96px 32px;
    text-align: center;
    overflow: hidden;
    isolation: isolate;
  }
  .final::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      520px circle at var(--x, 50%) var(--y, 0%),
      rgba(254, 73, 9, 0.22),
      transparent 60%
    );
    z-index: -1;
  }
  .head {
    margin-inline: auto;
  }
  .light {
    background: linear-gradient(90deg, #fff, #9b9b9b);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .lead {
    color: #a1a1aa;
  }
  ul {
    list-style: none;
    margin: 32px 0 0;
    padding: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px 24px;
    color: #d4d4d8;
  }
  li {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  li :global(.ic) {
    color: #4ade80;
  }
  .mb {
    display: inline-block;
    margin-top: 40px;
    padding: 1.5px;
    border-radius: 999px;
    background: conic-gradient(from var(--a), transparent 70%, var(--orange), #ffa800, transparent);
    animation: spin 3s linear infinite;
  }
  @keyframes spin {
    to {
      --a: 360deg;
    }
  }
  .mb .btn {
    background: #0a0a0a;
    color: #fff;
  }
  .mb .btn:hover {
    background: #18181b;
  }
  @media (max-width: 640px) {
    .final {
      padding: 64px 24px;
      border-radius: 24px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .mb {
      animation: none;
      background: var(--orange);
    }
  }
</style>
