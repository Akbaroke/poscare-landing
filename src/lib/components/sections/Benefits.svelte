<script lang="ts">
  import { onMount } from 'svelte';
  import { reveal } from '$lib/actions/reveal';
  import { spotlight } from '$lib/actions/pointer';
  import { onScrollFrame } from '$lib/actions/scroll';
  import { PRODUCTS } from '$lib/data/products';
  import { reducedMotion } from '$lib/motion';
  import Icon from '../ui/Icon.svelte';

  const FLOW = ['Pelanggan', 'Produk dan layanan', 'Transaksi', 'Pembayaran', 'Laporan'];
  const BARS = [0.42, 0.58, 0.37, 0.71, 0.63, 0.93];
  let lit = $state(0);
  let paid = $state(false);
  let chartOn = $state(false);
  // Final values in the prerendered HTML; the count up restarts them from zero on screen.
  let revenue = $state(1274500);
  let count = $state(17);
  const rp = (n: number) => 'Rp' + n.toLocaleString('id-ID');

  const lightFlow = (node: HTMLElement) =>
    onScrollFrame(node, (r, vh) => (lit = Math.max(0, Math.floor((vh * 0.9 - r.top) / 50))));

  // Count up (ReactBits) once the card is on screen.
  function countUp() {
    if (reducedMotion()) {
      revenue = 1274500;
      count = 17;
      return;
    }
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      const e = 1 - Math.pow(1 - k, 4);
      revenue = Math.round(1274500 * e);
      count = Math.round(17 * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  onMount(() => {
    const id = setInterval(() => (paid = !paid), 2600);
    return () => clearInterval(id);
  });
</script>

<section class="sec wrap" id="manfaat" aria-labelledby="h-ben" style="padding-top:0">
  <div class="in">
    <div class="head">
      <h2 id="h-ben" class="h2 grad" use:reveal>Lengkap secukupnya, sederhana setiap hari</h2>
      <p class="lead" use:reveal={{ delay: 70 }}>
        Fitur yang memang dipakai owner, bukan daftar fitur yang panjang.
      </p>
    </div>
    <div class="bento">
      <div class="spot b b1" use:spotlight use:reveal>
        <span class="tile"><Icon name="stack" /></span>
        <h3 class="h6">Satu alur dari pelanggan sampai laporan</h3>
        <p class="muted">Yang dicatat di kasir langsung dipakai di pembayaran dan laporan.</p>
        <div class="viz flow t4" use:lightFlow>
          {#each FLOW as f, i (f)}<span class:lit={i < lit}>{f}</span>{/each}
        </div>
      </div>
      <div class="spot b b2" use:spotlight use:reveal={{ delay: 70 }}>
        <span class="tile"><Icon name="qr-code" /></span>
        <h3 class="h6">QRIS langsung tercatat</h3>
        <p class="muted">Status pembayaran berubah sendiri.</p>
        <div class="viz">
          <div class="pay" class:done={paid}>
            <span class="t4 num">Rp185.000</span><span class="st c5"
              ><i></i>{paid ? 'Lunas' : 'Menunggu'}</span
            >
          </div>
        </div>
      </div>
      <div class="spot b" use:spotlight use:reveal={{ onShow: countUp }}>
        <span class="tile"><Icon name="device-mobile" /></span>
        <h3 class="h6">Jalan penuh dari HP</h3>
        <p class="muted">Laptop dan tablet tetap bisa.</p>
        <div class="viz mini b6">
          <div>
            <span class="muted">Pendapatan hari ini</span><span class="num">{rp(revenue)}</span>
          </div>
          <div><span class="muted">Transaksi</span><span class="num">{count}</span></div>
        </div>
      </div>
      <div class="spot b" use:spotlight use:reveal={{ delay: 70, onShow: () => (chartOn = true) }}>
        <span class="tile"><Icon name="chart-line-up" /></span>
        <h3 class="h6">Laporan tersusun sendiri</h3>
        <p class="muted">Harian sampai bulanan.</p>
        <div class="viz chart" class:on={chartOn} aria-hidden="true">
          {#each BARS as h, i (i)}<i style="--h:{h}"></i>{/each}
        </div>
      </div>
      <div class="spot b" use:spotlight use:reveal={{ delay: 140 }}>
        <span class="tile"><Icon name="storefront" /></span>
        <h3 class="h6">Dibuat per industri</h3>
        <p class="muted">Alurnya ikut cara usaha Anda.</p>
        <div class="viz marks">
          {#each PRODUCTS as p (p.id)}<span title={p.name}
              ><img src={p.mark} alt={p.name} width="26" height="26" /></span
            >{/each}
        </div>
      </div>
    </div>
    <p class="note b6 muted">Angka pada kartu adalah contoh tampilan.</p>
  </div>
</section>

<style>
  .bento {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 16px;
    margin-top: 48px;
  }
  .b {
    padding: 32px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    grid-column: span 2;
  }
  .b1 {
    grid-column: span 4;
  }
  .tile {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: var(--soft);
    display: grid;
    place-items: center;
  }
  .viz {
    margin-top: auto;
    padding-top: 24px;
  }
  .flow {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .flow span {
    border-radius: 999px;
    padding: 8px 16px;
    background: var(--soft);
    color: #a1a1aa;
    transition:
      background-color 0.5s var(--ease),
      color 0.5s var(--ease);
  }
  .flow span.lit {
    background: var(--ink);
    color: #fff;
  }
  .pay {
    background: var(--soft);
    border-radius: 12px;
    padding: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .st {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    border-radius: 999px;
    background: #fef3c7;
    color: #92400e;
    transition:
      background-color 0.5s var(--ease),
      color 0.5s var(--ease);
  }
  .st i {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: currentColor;
  }
  .done .st {
    background: #dcfce7;
    color: #166534;
  }
  .mini {
    background: var(--soft);
    border-radius: 12px;
    padding: 16px;
    display: grid;
    gap: 8px;
  }
  .mini div {
    display: flex;
    justify-content: space-between;
  }
  .num {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
  .chart {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    height: 96px;
  }
  .chart i {
    flex: 1;
    height: 100%;
    background: #e4e4e7;
    border-radius: 6px 6px 0 0;
    transform: scaleY(0.06);
    transform-origin: bottom;
    transition: transform 1s var(--ease);
  }
  .chart i:last-child {
    background: var(--orange);
  }
  .chart.on i {
    transform: scaleY(var(--h));
  }
  .marks {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }
  .marks span {
    background: var(--soft);
    border-radius: 12px;
    height: 48px;
    display: grid;
    place-items: center;
    transition: transform 0.5s var(--ease);
  }
  .marks span:hover {
    transform: translateY(-3px);
  }
  .marks img {
    width: 26px;
    height: 26px;
    object-fit: contain;
  }
  .note {
    margin-top: 16px;
  }
  @media (max-width: 960px) {
    .bento {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .b {
      grid-column: span 1;
    }
    .b1 {
      grid-column: span 2;
    }
  }
  @media (max-width: 640px) {
    .bento {
      grid-template-columns: minmax(0, 1fr);
    }
    .b,
    .b1 {
      grid-column: span 1;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .chart i {
      transform: scaleY(var(--h));
    }
  }
</style>
