<script lang="ts">
  import { onMount } from 'svelte';
  import scheduleDesktop from '$lib/assets/sportcare/schedule-desktop.webp';
  import { onScrollFrame } from '$lib/actions/scroll';
  import { magnet } from '$lib/actions/pointer';
  import { PRODUCTS } from '$lib/data/products';
  import { reducedMotion } from '$lib/motion';
  import DotGrid from '../ui/DotGrid.svelte';
  import Icon from '../ui/Icon.svelte';
  import SpaScreens from '../ui/SpaScreens.svelte';

  const CYCLE = 4500;
  let cur = $state(0);
  let word = $state(PRODUCTS[0].word);
  let phase = $state<'' | 'out' | 'in'>('');
  let auto = $state(false);
  let runKey = $state(0);
  let tabs: HTMLButtonElement[] = [];
  let timer: ReturnType<typeof setTimeout> | undefined;

  // Flip words (Aceternity): the industry in the headline follows the selected product.
  function select(i: number) {
    if (i === cur) return;
    cur = i;
    runKey++;
    if (reducedMotion()) {
      word = PRODUCTS[i].word;
      return;
    }
    phase = 'out';
    setTimeout(() => {
      word = PRODUCTS[i].word;
      phase = 'in';
      requestAnimationFrame(() => requestAnimationFrame(() => (phase = '')));
    }, 350);
  }
  function loop() {
    clearTimeout(timer);
    if (auto)
      timer = setTimeout(() => {
        select((cur + 1) % PRODUCTS.length);
        loop();
      }, CYCLE);
  }
  function pick(i: number) {
    auto = false;
    clearTimeout(timer);
    select(i);
    tabs[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }
  function onKey(e: KeyboardEvent) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (cur + (e.key === 'ArrowRight' ? 1 : PRODUCTS.length - 1)) % PRODUCTS.length;
    pick(n);
    tabs[n]?.focus();
  }

  // Container scroll (Aceternity): the device tilts back and straightens as it scrolls in.
  let rot = $state(20);
  let scale = $state(0.92);
  const tiltDevice = (node: HTMLElement) =>
    onScrollFrame(node, (r, vh) => {
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.9)));
      rot = 20 * (1 - p);
      scale = 0.92 + 0.08 * p;
    });

  onMount(() => {
    auto = !reducedMotion();
    const start = setTimeout(loop, 1600);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
    };
  });
</script>

<section class="hero wrap" id="top" aria-labelledby="hero-title">
  <DotGrid />
  <div class="glow" aria-hidden="true"></div>
  <div class="in">
    <a class="pill c5 up" style="--d:0ms" href="#produk">
      <span class="new">Baru</span><span class="shiny">FoodCare dan PharmaCare segera hadir</span
      ><Icon name="arrow-right" size={14} />
    </a>
    <h1 id="hero-title" class="h1">
      <span class="grad bw" style="--d:0">Kelola</span>
      <span class="flip {phase}" aria-live="polite"
        ><span class="bw" style="--d:1.5">{word}</span></span
      ><br /><span class="grad bw" style="--d:3">tanpa dibuat rumit</span>
    </h1>
    <p class="lead up" style="--d:500ms">
      Satu platform dengan aplikasi khusus untuk tiap industri. Kasir, pelanggan, QRIS, dan laporan
      dalam satu alur, langsung dari HP.
    </p>
    <div class="acts up" style="--d:650ms">
      <a class="btn btn-dark" href="#produk" use:magnet
        >Temukan solusi untuk bisnis Anda<Icon name="arrow-right" size={18} /></a
      >
      <a class="btn btn-light" href="#mulai">Cara mulai</a>
    </div>
    <div class="proof b6 up" style="--d:800ms">
      <span><Icon name="check-circle" size={16} />SpaCare dan SportCare sudah bisa dipakai</span>
      <span><Icon name="check-circle" size={16} />Coba gratis, tanpa kartu kredit</span>
    </div>

    <!-- svelte-ignore a11y_interactive_supports_focus -->
    <div
      class="tabs up"
      style="--d:900ms"
      role="tablist"
      aria-label="Produk PosCare"
      tabindex="-1"
      onkeydown={onKey}
    >
      {#each PRODUCTS as p, i (p.id)}
        <button
          bind:this={tabs[i]}
          class="tab"
          role="tab"
          id="tab-{p.id}"
          aria-selected={i === cur}
          aria-controls="stage"
          tabindex={i === cur ? 0 : -1}
          onclick={() => pick(i)}
        >
          <img src={p.mark} alt="" width="28" height="28" />{p.name}
          {#if i === cur && auto}{#key runKey}<span class="bar run" style="--t:{CYCLE}ms"
              ></span>{/key}{/if}
        </button>
      {/each}
    </div>

    <div class="scene up" style="--d:1000ms">
      <div class="device" use:tiltDevice style="--r:{rot}deg;--s:{scale}">
        <div class="screen" id="stage" role="tabpanel" aria-labelledby="tab-{PRODUCTS[cur].id}">
          {#each PRODUCTS as p, i (p.id)}
            <div class="view" class:on={i === cur} aria-hidden={i !== cur}>
              {#if p.id === 'spa'}
                <SpaScreens />
              {:else if p.id === 'sport'}
                <img
                  class="shot"
                  src={scheduleDesktop}
                  alt="Jadwal SportCare dengan empat lapangan."
                  width="1440"
                  height="967"
                />
              {:else}
                <div class="soon" style="--tint:{p.tint}">
                  <div>
                    <img src={p.mark} alt="" width="88" height="88" />
                    <p class="h3 name">{p.name}</p>
                    <p>{p.summary} Segera hadir.</p>
                    <a
                      class="btn btn-dark"
                      href={p.href}
                      rel="noopener"
                      tabindex={i === cur ? 0 : -1}
                      >Kabari saya lewat WhatsApp<Icon name="whatsapp-logo" size={18} /></a
                    >
                  </div>
                </div>
              {/if}
            </div>
          {/each}
        </div>
      </div>
      <p class="cap b6">Tampilan SpaCare dan SportCare dengan data contoh.</p>
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    padding-top: 160px;
    overflow: hidden;
  }
  .glow {
    position: absolute;
    left: 50%;
    top: -240px;
    width: 960px;
    height: 560px;
    transform: translateX(-50%);
    background: radial-gradient(closest-side, rgba(254, 73, 9, 0.16), transparent);
    pointer-events: none;
  }
  .in {
    position: relative;
    text-align: center;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 12px 4px 4px;
    border-radius: 999px;
    background: #fff;
    color: var(--muted);
    box-shadow:
      0 0 0 1px var(--line),
      0 1px 2px rgba(0, 0, 0, 0.04);
    transition: box-shadow 0.3s var(--ease);
  }
  .pill:hover {
    box-shadow:
      0 0 0 1px rgba(254, 73, 9, 0.35),
      0 1px 2px rgba(0, 0, 0, 0.04);
  }
  .new {
    padding: 2px 8px;
    border-radius: 999px;
    background: var(--ink);
    color: #fff;
  }
  /* Shiny text (ReactBits) */
  .shiny {
    background: linear-gradient(110deg, #71717a 35%, #0a0a0a 50%, #71717a 65%);
    background-size: 200% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: shine 3.5s linear infinite;
  }
  @keyframes shine {
    from {
      background-position: 120% 0;
    }
    to {
      background-position: -80% 0;
    }
  }
  h1 {
    margin: 24px auto 0;
    max-width: 880px;
  }
  .flip {
    display: inline-block;
    color: var(--orange);
    white-space: nowrap;
  }
  .flip > span {
    display: inline-block;
    transition:
      opacity 0.5s var(--ease),
      filter 0.5s var(--ease),
      transform 0.5s var(--ease);
  }
  .flip.out > span {
    opacity: 0;
    filter: blur(8px);
    transform: translateY(-12px);
  }
  .flip.in > span {
    opacity: 0;
    filter: blur(8px);
    transform: translateY(12px);
    transition: none;
  }
  /* Blur text (ReactBits) on load */
  .bw {
    display: inline-block;
    opacity: 0;
    filter: blur(10px);
    transform: translateY(12px);
    animation: bw 0.9s var(--ease) forwards;
    animation-delay: calc(var(--d) * 70ms);
  }
  .up {
    opacity: 0;
    transform: translateY(16px);
    animation: bw 0.9s var(--ease) forwards;
    animation-delay: var(--d);
  }
  @keyframes bw {
    to {
      opacity: 1;
      filter: none;
      transform: none;
    }
  }
  .lead {
    max-width: 600px;
    margin: 24px auto 0;
  }
  .acts {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin-top: 32px;
  }
  .proof {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px 24px;
    margin-top: 24px;
    color: var(--muted);
  }
  .proof span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .proof :global(.ic) {
    color: var(--ok);
  }
  .tabs {
    display: flex;
    gap: 8px;
    justify-content: center;
    margin-top: 64px;
    overflow-x: auto;
    padding: 4px;
    scrollbar-width: none;
  }
  .tabs::-webkit-scrollbar {
    display: none;
  }
  .tab {
    flex: none;
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 14px 6px 6px;
    border-radius: 999px;
    border: 0;
    background: #fff;
    cursor: pointer;
    box-shadow: 0 0 0 1px var(--line);
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    overflow: hidden;
    transition:
      background-color 0.3s var(--ease),
      color 0.3s var(--ease),
      box-shadow 0.3s var(--ease);
  }
  .tab:hover {
    box-shadow: 0 0 0 1px rgba(10, 10, 10, 0.18);
  }
  .tab img {
    width: 28px;
    height: 28px;
    border-radius: 999px;
    background: #fff;
    object-fit: contain;
    padding: 3px;
  }
  .tab[aria-selected='true'] {
    background: var(--ink);
    color: #fff;
    box-shadow: none;
  }
  .bar {
    position: absolute;
    left: 14px;
    right: 14px;
    bottom: 2px;
    height: 2px;
    border-radius: 2px;
    background: var(--orange);
    transform: scaleX(0);
    transform-origin: left;
    animation: fill var(--t) linear forwards;
  }
  @keyframes fill {
    to {
      transform: scaleX(1);
    }
  }
  .scene {
    perspective: 1200px;
    margin-top: 32px;
    padding-bottom: 96px;
  }
  .device {
    transform: rotateX(var(--r)) scale(var(--s));
    transform-origin: center top;
    border-radius: 32px;
    background: #1c1c1e;
    padding: 10px;
    box-shadow:
      0 0 0 1px rgba(0, 0, 0, 0.1),
      0 2px 4px rgba(0, 0, 0, 0.08),
      0 24px 48px rgba(0, 0, 0, 0.12),
      0 80px 120px rgba(0, 0, 0, 0.08);
    will-change: transform;
  }
  .screen {
    position: relative;
    border-radius: 22px;
    overflow: hidden;
    height: 600px;
    background: #fff;
  }
  .view {
    position: absolute;
    inset: 0;
    opacity: 0;
    transform: scale(1.02);
    filter: blur(6px);
    transition:
      opacity 0.6s var(--ease),
      transform 0.6s var(--ease),
      filter 0.6s var(--ease);
    pointer-events: none;
  }
  .view.on {
    opacity: 1;
    transform: none;
    filter: none;
    pointer-events: auto;
  }
  .shot {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
    background: #0b1426;
  }
  .soon {
    height: 100%;
    display: grid;
    place-items: center;
    padding: 48px;
    background: var(--tint);
  }
  .soon img {
    width: 88px;
    height: 88px;
    margin-inline: auto;
  }
  .soon .name {
    margin-top: 24px;
    font-weight: 600;
  }
  .soon p {
    margin: 12px auto 0;
    max-width: 420px;
    color: #52525b;
  }
  .soon .btn {
    margin-top: 24px;
  }
  .cap {
    margin-top: 16px;
    color: var(--muted);
  }
  @media (max-width: 960px) {
    .screen {
      height: 520px;
    }
  }
  @media (max-width: 640px) {
    .hero {
      padding-top: 128px;
    }
    .tabs {
      justify-content: flex-start;
      margin-top: 48px;
    }
    .device {
      border-radius: 24px;
      padding: 6px;
    }
    .screen {
      height: 440px;
      border-radius: 18px;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .bw,
    .up {
      animation: none;
      opacity: 1;
      filter: none;
      transform: none;
    }
    .shiny {
      animation: none;
    }
    .device {
      transform: none;
    }
    .view,
    .flip > span {
      transition: opacity 0.3s;
    }
  }
</style>
