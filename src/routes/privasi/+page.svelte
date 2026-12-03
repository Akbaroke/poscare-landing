<script lang="ts">
  import LegalPage from '$lib/components/LegalPage.svelte';
  import { PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_SUMMARY } from '$lib/data/legal/privacy';
</script>

<LegalPage
  kind="privacy"
  title="Kebijakan Privasi"
  description="Data apa yang dikumpulkan PosCare dan produknya, untuk apa dipakai, siapa yang menerimanya, dan hak Anda atas data tersebut."
  intro={PRIVACY_INTRO}
  summary={PRIVACY_SUMMARY}
  sections={PRIVACY_SECTIONS}
/>
