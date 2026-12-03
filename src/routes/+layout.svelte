<script lang="ts">
  import '../app.css';
  import Footer from '$lib/components/Footer.svelte';
  import Nav from '$lib/components/Nav.svelte';

  let { children } = $props();
</script>

<a class="skip" href="#main">Langsung ke konten</a>
<Nav />
<main id="main">
  {@render children()}
</main>
<Footer />
