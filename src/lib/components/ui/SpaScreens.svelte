<script lang="ts">
  // SpaCare's own screens rebuilt in HTML with sample data (no photo of a real customer).
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const finder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
  const cells: [number, number][] = [];
  for (let y = 0; y < 25; y++)
    for (let x = 0; x < 25; x++) if (!finder(x, y) && rnd() > 0.5) cells.push([x, y]);
  const corners = [
    [0, 0],
    [18, 0],
    [0, 18],
  ];
  const bars = [42, 58, 35, 71, 63, 93, 76];
</script>

<div class="spa">
  <div class="ph">
    <div class="scr ui">
      <div class="bar">Catatan treatment</div>
      <div class="c">
        <b>Alya</b>
        <div class="k">Anak · 8 bulan · Ibu Rina</div>
      </div>
      <div class="c">
        <span class="t">S</span><span class="k">Subjective</span>
        <div>Rewel saat tidur malam.</div>
      </div>
      <div class="c">
        <span class="t">O</span><span class="k">Objective</span>
        <div>BB 7,8 kg, kulit normal.</div>
      </div>
      <div class="c">
        <span class="t">A</span><span class="k">Assessment</span>
        <div>Cocok pijat relaksasi.</div>
      </div>
      <div class="c">
        <span class="t">P</span><span class="k">Plan</span>
        <div>Massage dan swim, dua minggu lagi.</div>
      </div>
      <div class="go">Simpan catatan</div>
    </div>
  </div>
  <div class="ph mid">
    <div class="scr ui">
      <div class="bar">Pembayaran</div>
      <div class="c center">
        <div class="k">Total tagihan</div>
        <div class="big">Rp185.000</div>
        <svg class="qr" viewBox="0 0 25 25" shape-rendering="crispEdges" aria-hidden="true">
          {#each cells as [x, y] (`${x}-${y}`)}<rect {x} {y} width="1" height="1" />{/each}
          {#each corners as [x, y] (`${x}-${y}`)}
            <rect x={x + 0.5} y={y + 0.5} width="6" height="6" fill="none" stroke="#111" />
            <rect x={x + 2} y={y + 2} width="3" height="3" />
          {/each}
        </svg>
        <div class="k">QRIS · Menunggu pembayaran</div>
      </div>
      <div class="c">
        <div class="row"><span class="k">Baby massage</span><span>Rp120.000</span></div>
        <div class="row"><span class="k">Baby swim</span><span>Rp80.000</span></div>
        <div class="row"><span class="k">Diskon member</span><span>Rp15.000</span></div>
      </div>
    </div>
  </div>
  <div class="ph last">
    <div class="scr ui">
      <div class="bar">Laporan</div>
      <div class="c">
        <div class="k">Pendapatan minggu ini</div>
        <div class="big">Rp4.863.500</div>
        <div class="k">31 transaksi</div>
        <div class="bars">
          {#each bars as b, i (i)}<i class:on={i === 5} style="height:{b}%"></i>{/each}
        </div>
      </div>
      <div class="c">
        <div class="k">Layanan terlaris</div>
        <div class="row"><span>Baby massage</span><span class="k">38x</span></div>
        <div class="row"><span>Mom massage</span><span class="k">21x</span></div>
      </div>
    </div>
  </div>
</div>

<style>
  .spa {
    height: 100%;
    background: #eef6ee;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    align-items: end;
    padding: 48px 48px 0;
  }
  .ph {
    background: #111;
    border-radius: 28px 28px 0 0;
    padding: 6px 6px 0;
  }
  .scr {
    border-radius: 22px 22px 0 0;
    overflow: hidden;
    background: #f7f9f8;
    height: 500px;
  }
  .mid {
    transform: translateY(-32px);
  }
  .ui {
    font-size: 12px;
    line-height: 16px;
    color: #1b231e;
    text-align: left;
  }
  .bar {
    background: #fff;
    padding: 16px 12px 12px;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
  }
  .c {
    background: #fff;
    margin: 8px;
    padding: 12px;
    border-radius: 14px;
  }
  .center {
    text-align: center;
  }
  .t {
    display: inline-block;
    width: 18px;
    height: 18px;
    line-height: 18px;
    text-align: center;
    background: #12372a;
    color: #fff;
    border-radius: 4px;
    font-weight: 600;
    margin-right: 4px;
  }
  .k {
    color: #656b66;
  }
  .big {
    font-size: 20px;
    line-height: 28px;
    font-weight: 600;
    color: #12372a;
  }
  .bars {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    height: 80px;
    margin-top: 8px;
  }
  .bars i {
    flex: 1;
    background: #dcebe0;
    border-radius: 4px 4px 0 0;
  }
  .bars i.on {
    background: #12372a;
  }
  .go {
    margin: 8px;
    background: #12372a;
    color: #fff;
    text-align: center;
    padding: 12px;
    border-radius: 14px;
    font-weight: 600;
  }
  .qr {
    width: 112px;
    height: 112px;
    margin: 8px auto;
    display: block;
  }
  .row {
    display: flex;
    justify-content: space-between;
    margin-top: 4px;
  }
  @media (max-width: 960px) {
    .spa {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      padding: 32px 32px 0;
    }
    .last {
      display: none;
    }
  }
  @media (max-width: 640px) {
    .spa {
      grid-template-columns: minmax(0, 1fr);
      padding: 24px 40px 0;
    }
    .ph:first-child {
      display: none;
    }
    .mid {
      transform: none;
    }
    .scr {
      height: 420px;
    }
  }
</style>
