import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
export default {
  preprocess: vitePreprocess(),
  kit: {
    // Every route is prerendered to plain HTML, so search engines and AI crawlers read the full
    // content without running JavaScript. 404.html is the fallback Cloudflare Pages serves.
    adapter: adapter({ fallback: '404.html', strict: true, pages: 'build', assets: 'build' }),
    prerender: { handleHttpError: 'fail', handleMissingId: 'fail' },
  },
};
