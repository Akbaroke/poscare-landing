<script lang="ts">
  import scheduleDesktop from '$lib/assets/sportcare/schedule-desktop.webp';
  import { reveal } from '$lib/actions/reveal';
  import { spotlight, tilt } from '$lib/actions/pointer';
  import { LIVE, UPCOMING } from '$lib/data/products';
  import Icon from '../ui/Icon.svelte';
</script>

<section class="sec wrap" id="produk" aria-labelledby="h-prod">
  <div class="in">
    <div class="head">
      <h2 id="h-prod" class="h2 grad" use:reveal>Pilih solusi untuk bisnis Anda</h2>
      <p class="lead" use:reveal={{ delay: 70 }}>
        Dua solusi sudah bisa dipakai hari ini. Empat lainnya segera hadir.
      </p>
    </div>

    <div class="live">
      {#each LIVE as p, i (p.id)}
        <div class="tilt" use:tilt use:reveal={{ delay: i * 70 }}>
          <a class="pc" href={p.href} rel="noopener" style="--tint:{p.tint}">
            <div class="top">
              <span class="name"
                ><img src={p.mark} alt="" width="44" height="44" /><span class="h5">{p.name}</span
                ></span
              >
              <span class="badge c5"><i></i>Tersedia</span>
            </div>
            <p>{p.summary}</p>
            <ul class="b6">
              {#each p.features ?? [] as f (f)}<li>
                  <Icon name="check-circle" size={18} />{f}
                </li>{/each}
            </ul>
            <div class="meta">
              <span class="t4">{p.offer}</span>
              <span class="go t4">Buka {p.name}<Icon name="arrow-up-right" size={16} /></span>
            </div>
            <div class="shot">
              {#if p.id === 'sport'}
                <img
                  src={scheduleDesktop}
                  alt="Jadwal lapangan di SportCare."
                  width="1440"
                  height="967"
                  loading="lazy"
                />
              {:else}
                <div class="mini">
                  <div class="col">
                    <div class="bar">Catatan treatment</div>
                    <div class="c">
                      <b class="t">S</b> <span class="k">Subjective</span>
                      <div>Rewel saat tidur malam.</div>
                    </div>
                    <div class="c">
                      <b class="t">A</b> <span class="k">Assessment</span>
                      <div>Cocok pijat relaksasi.</div>
                    </div>
                  </div>
                  <div class="col">
                    <div class="bar">Laporan</div>
                    <div class="c">
                      <div class="k">Minggu ini</div>
                      <div class="big">Rp4.863.500</div>
                      <div class="bars">
                        {#each [42, 58, 71, 93, 76] as h, k (k)}<i
                            class:on={k === 3}
                            style="height:{h}%"
                          ></i>{/each}
                      </div>
                    </div>
                  </div>
                </div>
              {/if}
            </div>
            <span class="glare" aria-hidden="true"></span>
          </a>
        </div>
      {/each}
    </div>

    <div class="soon">
      {#each UPCOMING as p, i (p.id)}
        <a
          class="spot sc"
          href={p.href}
          rel="noopener"
          use:spotlight
          use:reveal={{ delay: i * 70 }}
        >
          <img src={p.mark} alt="" width="40" height="40" />
          <h3 class="h6">{p.name}</h3>
          <p class="b6 muted">{p.summary}</p>
          <span class="tg c5"
            ><span class="muted">Segera hadir</span><span class="kabari"
              >Kabari saya<Icon name="arrow-right" size={16} /></span
            ></span
          >
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  .live {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 16px;
    margin-top: 48px;
    perspective: 1000px;
  }
  .tilt {
    transform-style: preserve-3d;
    transition: transform 0.5s var(--ease);
    border-radius: 24px;
  }
  .pc {
    position: relative;
    border-radius: 24px;
    padding: 32px 32px 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 100%;
    background: var(--tint);
  }
  .top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .name {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .name img {
    width: 44px;
    height: 44px;
    object-fit: contain;
    background: #fff;
    border-radius: 12px;
    padding: 4px;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #fff;
    border-radius: 999px;
    padding: 4px 12px;
  }
  .badge i {
    width: 6px;
    height: 6px;
    border-radius: 999px;
    background: var(--ok);
    box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.18);
    animation: pulse 2s var(--ease) infinite;
  }
  @keyframes pulse {
    50% {
      box-shadow: 0 0 0 6px rgba(22, 163, 74, 0);
    }
  }
  .pc > p {
    margin-top: 16px;
  }
  ul {
    list-style: none;
    margin: 16px 0 0;
    padding: 0;
    display: grid;
    gap: 8px;
  }
  li {
    display: flex;
    gap: 8px;
  }
  li :global(.ic) {
    color: var(--ok);
    margin-top: 1px;
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-top: 24px;
  }
  .go {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #fff;
    border-radius: 999px;
    padding: 8px 16px;
    transition:
      background-color 0.3s var(--ease),
      color 0.3s var(--ease);
  }
  .pc:hover .go {
    background: var(--ink);
    color: #fff;
  }
  .shot {
    margin-top: 32px;
    border-radius: 16px 16px 0 0;
    overflow: hidden;
    box-shadow:
      0 0 0 1px var(--line),
      0 -8px 24px rgba(0, 0, 0, 0.06);
    transform: translateZ(40px);
    height: 220px;
    background: #f7f9f8;
  }
  .shot img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
  }
  .mini {
    display: grid;
    grid-template-columns: 1fr 1fr;
    font-size: 12px;
    line-height: 16px;
    color: #1b231e;
  }
  .mini .bar {
    background: #fff;
    padding: 16px 12px 12px;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
  }
  .mini .c {
    background: #fff;
    margin: 8px;
    padding: 12px;
    border-radius: 14px;
  }
  .mini .t {
    display: inline-block;
    width: 18px;
    height: 18px;
    line-height: 18px;
    text-align: center;
    background: #12372a;
    color: #fff;
    border-radius: 4px;
  }
  .mini .k {
    color: #656b66;
  }
  .mini .big {
    font-size: 20px;
    line-height: 28px;
    font-weight: 600;
    color: #12372a;
  }
  .mini .bars {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 56px;
    margin-top: 8px;
  }
  .mini .bars i {
    flex: 1;
    background: #dcebe0;
    border-radius: 4px 4px 0 0;
  }
  .mini .bars i.on {
    background: #12372a;
  }
  .glare {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      600px circle at var(--gx, 50%) var(--gy, 0%),
      rgba(255, 255, 255, 0.45),
      transparent 40%
    );
    opacity: 0;
    transition: opacity 0.3s var(--ease);
    pointer-events: none;
  }
  .tilt:hover .glare {
    opacity: 1;
  }
  .soon {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
    margin-top: 16px;
  }
  .sc {
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .sc img {
    width: 40px;
    height: 40px;
    object-fit: contain;
  }
  .tg {
    margin-top: auto;
    padding-top: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .kabari {
    display: inline-flex;
    gap: 4px;
    align-items: center;
  }
  .kabari :global(.ic) {
    transition: transform 0.5s var(--ease);
  }
  .sc:hover .kabari :global(.ic) {
    transform: translateX(3px);
  }
  @media (max-width: 960px) {
    .soon {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 640px) {
    .live,
    .soon {
      grid-template-columns: minmax(0, 1fr);
    }
    .pc {
      padding: 24px 24px 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .badge i {
      animation: none;
    }
  }
</style>
