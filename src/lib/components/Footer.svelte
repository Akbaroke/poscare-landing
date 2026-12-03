<script lang="ts">
  import poscareMark from '$lib/assets/brand/poscare-mark.png';
  import { PRODUCTS } from '$lib/data/products';
  import { INSTAGRAM_URL, SITE, whatsapp } from '$lib/data/site';

  const year = new Date().getFullYear();
</script>

<footer class="wrap">
  <div class="in">
    <div class="cols b6">
      <div>
        <a class="logo" href="/"
          ><img src={poscareMark} alt="" width="22" height="26" /><span>POS<b>CARE</b></span></a
        >
        <p>{SITE.tagline}.<br />{SITE.company}, {SITE.city}, {SITE.country}.</p>
      </div>
      <nav aria-labelledby="f-prod">
        <h2 id="f-prod">Produk</h2>
        <ul>
          {#each PRODUCTS as p (p.id)}
            <li>
              <a href={p.href} rel="noopener">{p.name}</a>{#if p.status !== 'available'}<span
                  class="soon"
                >
                  (segera)</span
                >{/if}
            </li>
          {/each}
        </ul>
      </nav>
      <nav aria-labelledby="f-contact">
        <h2 id="f-contact">Kontak</h2>
        <ul>
          <li>
            <a href={whatsapp('Halo PosCare, ')} rel="noopener">WhatsApp {SITE.whatsappDisplay}</a>
          </li>
          <li><a href="mailto:{SITE.email}">{SITE.email}</a></li>
          <li><a href={INSTAGRAM_URL} rel="noopener">Instagram @{SITE.instagram}</a></li>
        </ul>
      </nav>
      <nav aria-labelledby="f-legal">
        <h2 id="f-legal">Legal</h2>
        <ul>
          <li><a href="/privasi">Kebijakan Privasi</a></li>
          <li><a href="/syarat">Syarat dan Ketentuan</a></li>
        </ul>
      </nav>
    </div>
    <div class="row b6"><span>© {year} {SITE.company}</span><span>{SITE.domain}</span></div>
  </div>
</footer>

<style>
  footer {
    padding-block: 64px 32px;
  }
  .cols {
    display: grid;
    grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 1fr));
    gap: 32px;
    color: var(--muted);
  }
  .logo {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.02em;
    color: var(--ink);
  }
  .logo img {
    width: 22px;
  }
  .logo b {
    color: var(--orange);
    font-weight: 600;
  }
  .cols p {
    margin-top: 16px;
  }
  h2 {
    color: var(--ink);
    margin-bottom: 12px;
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 8px;
  }
  a:hover {
    color: var(--ink);
  }
  .soon {
    margin-left: 4px;
    color: #a1a1aa;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px;
    margin-top: 64px;
    padding-top: 24px;
    box-shadow: inset 0 1px 0 var(--line);
    color: var(--muted);
  }
  @media (max-width: 960px) {
    .cols {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .cols > div:first-child {
      grid-column: 1 / -1;
    }
  }
</style>
