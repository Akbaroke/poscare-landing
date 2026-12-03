<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { spotlight } from '$lib/actions/pointer';
  import Icon from '../ui/Icon.svelte';

  const BEFORE = [
    ['Kasir di aplikasi A', 'Pelanggan dicatat terpisah'],
    ['Data pelanggan di Excel', 'Mudah hilang dan dobel'],
    ['Catatan di chat WhatsApp', 'Susah dicari kembali'],
    ['Pembayaran dicek di mutasi bank', 'Dicocokkan satu per satu'],
    ['Laporan direkap akhir bulan', 'Angkanya sering terlambat'],
  ];
  const AFTER = [
    ['Kasir terhubung ke data pelanggan', 'Riwayat tersimpan otomatis'],
    ['Satu database pelanggan', 'Bisa dicari dari HP'],
    ['Catatan layanan per kunjungan', 'Rapi di profil pelanggan'],
    ['QRIS tercatat di transaksi', 'Status berubah sendiri'],
    ['Laporan selalu terbaru', 'Harian sampai bulanan'],
  ];
</script>

<section class="sec wrap" aria-labelledby="h-prob">
  <div class="in">
    <div class="head">
      <h2 id="h-prob" class="h2 grad" use:reveal>Bisnis Anda tidak perlu lima aplikasi</h2>
      <p class="lead" use:reveal={{ delay: 70 }}>
        Kasir, Excel, chat WhatsApp, dan mutasi bank dipakai bersamaan. PosCare menyatukannya jadi
        satu alur.
      </p>
    </div>
    <div class="vs">
      <div class="spot card" use:spotlight use:reveal>
        <h3 class="h6">Tanpa PosCare</h3>
        <ul>
          {#each BEFORE as [t, s] (t)}<li>
              <Icon name="x" /><span>{t}<br /><span class="b6 muted">{s}</span></span>
            </li>{/each}
        </ul>
      </div>
      <div class="spot card dark" use:spotlight use:reveal={{ delay: 70 }}>
        <h3 class="h6">Dengan PosCare</h3>
        <ul>
          {#each AFTER as [t, s] (t)}<li>
              <Icon name="check-circle" /><span>{t}<br /><span class="b6 sub">{s}</span></span>
            </li>{/each}
        </ul>
      </div>
    </div>
  </div>
</section>

<style>
  .vs {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 16px;
    margin-top: 48px;
  }
  .card {
    padding: 32px;
  }
  .dark {
    background: var(--ink);
    color: #fff;
    box-shadow: none;
  }
  ul {
    list-style: none;
    margin: 24px 0 0;
    padding: 0;
    display: grid;
    gap: 16px;
  }
  li {
    display: flex;
    gap: 12px;
  }
  li :global(.ic) {
    margin-top: 2px;
    color: #a1a1aa;
  }
  .dark li :global(.ic) {
    color: var(--orange);
  }
  .sub {
    color: #a1a1aa;
  }
  @media (max-width: 640px) {
    .vs {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
