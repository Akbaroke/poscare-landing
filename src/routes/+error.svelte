<script lang="ts">
  import { page } from '$app/state';
  import Seo from '$lib/components/Seo.svelte';
  import Icon from '$lib/components/ui/Icon.svelte';
</script>

<Seo title="Halaman tidak ditemukan" noindex />
<section class="sec wrap err">
  <div class="in">
    <p class="code">{page.status}</p>
    <h1 class="h2 grad">Halaman tidak ditemukan</h1>
    <p class="lead">Alamatnya mungkin salah atau halamannya sudah dipindah.</p>
    <a class="btn btn-dark" href="/"><Icon name="arrow-left" size={18} />Kembali ke beranda</a>
  </div>
</section>

<style>
  .err {
    padding-top: 192px;
    text-align: center;
  }
  .code {
    font-size: 14px;
    color: var(--orange-ink);
    font-weight: 500;
  }
  h1 {
    margin-top: 12px;
  }
  .lead {
    margin: 16px auto 0;
    max-width: 480px;
  }
  .btn {
    margin-top: 32px;
  }
</style>
