<script lang="ts">
  import Seo from '$lib/components/Seo.svelte';
  import Benefits from '$lib/components/sections/Benefits.svelte';
  import Faq from '$lib/components/sections/Faq.svelte';
  import FinalCta from '$lib/components/sections/FinalCta.svelte';
  import Hero from '$lib/components/sections/Hero.svelte';
  import LogoLoop from '$lib/components/sections/LogoLoop.svelte';
  import Problem from '$lib/components/sections/Problem.svelte';
  import Products from '$lib/components/sections/Products.svelte';
  import Steps from '$lib/components/sections/Steps.svelte';
  import Tagline from '$lib/components/sections/Tagline.svelte';
  import Testimonials from '$lib/components/sections/Testimonials.svelte';
  import { faqPage, organization, products, website } from '$lib/structured';
</script>

<Seo jsonLd={[organization, website, products, faqPage]} />
<Hero />
<LogoLoop />
<Problem />
<Benefits />
<Tagline />
<Products />
<Steps />
<Testimonials />
<Faq />
<FinalCta />
