<script lang="ts">
  import { reveal } from '$lib/actions/reveal';
  import { FAQ } from '$lib/data/faq';
  import { SITE, whatsapp } from '$lib/data/site';
  import Icon from '../ui/Icon.svelte';

  let open = $state(0);
</script>

<section class="sec wrap faq" id="faq" aria-labelledby="h-faq" style="padding-top:0">
  <div class="in grid">
    <div class="head">
      <h2 id="h-faq" class="h2 grad" use:reveal>Pertanyaan yang sering muncul</h2>
      <p class="lead" use:reveal={{ delay: 70 }}>
        Belum terjawab? Chat kami di
        <a class="link" href={whatsapp('Halo PosCare, saya ingin bertanya: ')} rel="noopener"
          >WhatsApp {SITE.whatsappDisplay}</a
        >.
      </p>
    </div>
    <div class="qa">
      {#each FAQ as f, i (f.q)}
        <div class="qi" class:open={open === i}>
          <h3>
            <button
              type="button"
              id="q{i}"
              aria-expanded={open === i}
              aria-controls="a{i}"
              onclick={() => (open = open === i ? -1 : i)}
            >
              {f.q}<Icon name="plus" />
            </button>
          </h3>
          <div class="ans" id="a{i}" role="region" aria-labelledby="q{i}">
            <div><p>{f.a}</p></div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .grid {
    display: grid;
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: 64px;
  }
  .link {
    color: var(--ink);
    text-decoration: underline;
    text-decoration-color: var(--orange);
    text-underline-offset: 4px;
  }
  .qa {
    display: grid;
    gap: 8px;
  }
  .qi {
    border-radius: 16px;
    background: #fff;
    box-shadow: 0 0 0 1px var(--line);
  }
  h3 {
    font-weight: 500;
  }
  button {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 20px 24px;
    background: none;
    border: 0;
    cursor: pointer;
    text-align: left;
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
  }
  button :global(.ic) {
    color: var(--muted);
    transition: transform 0.5s var(--ease);
  }
  .open button :global(.ic) {
    transform: rotate(45deg);
  }
  .ans {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.5s var(--ease);
  }
  .open .ans {
    grid-template-rows: 1fr;
  }
  .ans > div {
    overflow: hidden;
  }
  .ans p {
    padding: 0 24px 20px;
    color: var(--muted);
  }
  @media (max-width: 960px) {
    .grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 32px;
    }
  }
</style>
