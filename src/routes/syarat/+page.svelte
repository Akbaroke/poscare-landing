<script lang="ts">
  import LegalPage from '$lib/components/LegalPage.svelte';
  import { TERMS_INTRO, TERMS_SECTIONS, TERMS_SUMMARY } from '$lib/data/legal/terms';
</script>

<LegalPage
  kind="terms"
  title="Syarat dan Ketentuan"
  description="Syarat dan ketentuan pemakaian situs poscare.id dan produk PosCare, termasuk masa coba, langganan, dan pembayaran."
  intro={TERMS_INTRO}
  summary={TERMS_SUMMARY}
  sections={TERMS_SECTIONS}
/>
