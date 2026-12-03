<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { onScrollFrame } from '$lib/actions/scroll';
  import type { IconName } from '$lib/icons';
  import Icon from '../ui/Icon.svelte';

  const STEPS: { icon: IconName; title: string; text: string; note?: string }[] = [
    {
      icon: 'storefront',
      title: 'Pilih solusi industri Anda',
      text: 'SpaCare untuk spa, SportCare untuk sport center. Industri lain segera menyusul.',
    },
    {
      icon: 'calendar-check',
      title: 'Daftar dan coba gratis',
      text: 'Isi data usaha, layanan, dan harga. Tidak perlu bayar di awal.',
      note: 'Langganan tidak diperpanjang otomatis.',
    },
    {
      icon: 'receipt',
      title: 'Jalankan dari HP',
      text: 'Terima pembayaran cash atau QRIS, lalu lihat laporannya kapan saja.',
    },
  ];

  // Tracing beam (Aceternity): the line fills as the list scrolls past 60% of the screen.
  let progress = $state(1);
  let els: HTMLElement[] = [];
  let on = $state(STEPS.map(() => true));
  const trace = (node: HTMLElement) =>
    onScrollFrame(node, (r, vh) => {
      progress = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      on = els.map((e) => !e || e.getBoundingClientRect().top < vh * 0.6);
    });
</script>

<section class="sec wrap" id="mulai" aria-labelledby="h-mulai" style="padding-top:0">
  <div class="in">
    <div class="head">
      <h2 id="h-mulai" class="h2 grad" use:reveal>Tiga langkah untuk mulai</h2>
      <p class="lead" use:reveal={{ delay: 70 }}>Tanpa instalasi dan tanpa pelatihan panjang.</p>
    </div>
    <ol class="steps" use:trace>
      <span class="beam" aria-hidden="true"><i style="transform:scaleY({progress})"></i></span>
      {#each STEPS as s, i (s.title)}
        <li class="step" class:on={on[i]} bind:this={els[i]}>
          <span class="dot"><Icon name={s.icon} /></span>
          <h3 class="h6">{s.title}</h3>
          <p class="muted">{s.text}</p>
          {#if s.note}<div class="spot note b6"><Icon name="shield-check" />{s.note}</div>{/if}
        </li>
      {/each}
    </ol>
  </div>
</section>

<style>
  .steps {
    position: relative;
    list-style: none;
    margin: 48px 0 0;
    max-width: 760px;
    padding: 0 0 0 64px;
  }
  .beam {
    position: absolute;
    left: 19px;
    top: 8px;
    bottom: 8px;
    width: 2px;
    background: var(--line);
    border-radius: 2px;
    overflow: hidden;
  }
  .beam i {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent, var(--orange) 40%, #ffa800);
    transform-origin: top;
  }
  .step {
    position: relative;
    padding-bottom: 48px;
  }
  .step:last-child {
    padding-bottom: 0;
  }
  .dot {
    position: absolute;
    left: -64px;
    top: 0;
    width: 40px;
    height: 40px;
    border-radius: 999px;
    background: #fff;
    display: grid;
    place-items: center;
    box-shadow: 0 0 0 1px var(--line);
    transition:
      background-color 0.5s var(--ease),
      color 0.5s var(--ease),
      box-shadow 0.5s var(--ease);
  }
  .on .dot {
    background: var(--ink);
    color: #fff;
    box-shadow: 0 0 0 6px rgba(254, 73, 9, 0.15);
  }
  .step p {
    margin-top: 8px;
  }
  .note {
    margin-top: 16px;
    padding: 16px 20px;
    display: flex;
    gap: 12px;
    align-items: center;
  }
  .note :global(.ic) {
    color: var(--ok);
  }
  @media (max-width: 640px) {
    .steps {
      padding-left: 56px;
    }
    .dot {
      left: -56px;
    }
  }
</style>
