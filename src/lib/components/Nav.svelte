<script lang="ts">
  import { onMount } from 'svelte';
  import poscareMark from '$lib/assets/brand/poscare-mark.png';
  import { SPACARE_LOGIN_URL, SPORTCARE_LOGIN_URL } from '$lib/data/site';
  import Icon from './ui/Icon.svelte';

  const LINKS = [
    { href: '/#produk', label: 'Produk' },
    { href: '/#manfaat', label: 'Manfaat' },
    { href: '/#mulai', label: 'Cara mulai' },
    { href: '/#faq', label: 'FAQ' },
  ];
  const LOGINS = [
    { href: SPACARE_LOGIN_URL, label: 'Masuk ke SpaCare' },
    { href: SPORTCARE_LOGIN_URL, label: 'Masuk ke SportCare' },
  ];

  let open = $state(false);
  let hidden = $state(false);
  let current = $state('');
  let login: HTMLDetailsElement;

  onMount(() => {
    let lastY = scrollY;
    let ticking = false;
    const run = () => {
      ticking = false;
      const y = scrollY;
      // Floating navbar (Aceternity): hide while scrolling down, return on the way up.
      if (!open)
        hidden = y > lastY + 4 && y > 400 ? true : y < lastY - 4 || y < 400 ? false : hidden;
      lastY = y;
      let cur = '';
      for (const l of LINKS) {
        const el = document.querySelector(l.href.slice(1));
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = l.href;
      }
      current = cur;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(run);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      open = false;
      if (login) login.open = false;
    };
    const onClick = (e: MouseEvent) => {
      if (login?.open && !login.contains(e.target as Node)) login.open = false;
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('keydown', onKey);
    addEventListener('click', onClick);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('keydown', onKey);
      removeEventListener('click', onClick);
    };
  });
</script>

<nav class="nav" class:hide={hidden} class:open aria-label="Utama">
  <a class="logo" href="/" aria-label="PosCare, ke beranda">
    <img src={poscareMark} alt="" width="22" height="26" />
    <span>POS<b>CARE</b></span>
  </a>
  <ul class="links t4">
    {#each LINKS as l (l.href)}
      <li><a href={l.href} aria-current={current === l.href ? 'true' : undefined}>{l.label}</a></li>
    {/each}
  </ul>
  <details class="login t4" bind:this={login}>
    <summary>Masuk</summary>
    <div class="menu b6">
      {#each LOGINS as l (l.href)}
        <a href={l.href} rel="noopener">{l.label}<Icon name="arrow-up-right" size={16} /></a>
      {/each}
    </div>
  </details>
  <a class="btn btn-dark cta" href="/#produk">Temukan solusi</a>
  <button
    class="toggle"
    type="button"
    aria-label={open ? 'Tutup menu' : 'Buka menu'}
    aria-expanded={open}
    aria-controls="menu-panel"
    onclick={() => (open = !open)}><i></i><i></i></button
  >
</nav>

<div class="panel" class:on={open} id="menu-panel" aria-hidden={!open} inert={!open}>
  {#each LINKS as l, i (l.href)}
    <a href={l.href} style="transition-delay:{open ? i * 60 : 0}ms" onclick={() => (open = false)}
      >{l.label}</a
    >
  {/each}
  {#each LOGINS as l, i (l.href)}
    <a
      class="sub"
      href={l.href}
      rel="noopener"
      style="transition-delay:{open ? Math.min((LINKS.length + i) * 60, 340) : 0}ms">{l.label}</a
    >
  {/each}
</div>

<style>
  .nav {
    position: fixed;
    top: calc(16px + env(safe-area-inset-top, 0px));
    left: 50%;
    z-index: 40;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 6px 6px 16px;
    background: rgba(255, 255, 255, 0.7);
    -webkit-backdrop-filter: blur(16px) saturate(1.4);
    backdrop-filter: blur(16px) saturate(1.4);
    border-radius: 999px;
    box-shadow:
      0 0 0 1px var(--line),
      0 8px 24px rgba(0, 0, 0, 0.06);
    width: max-content;
    max-width: calc(100% - 32px);
    transform: translateX(-50%);
    transition:
      transform 0.5s var(--ease),
      opacity 0.5s var(--ease);
  }
  .nav.hide {
    transform: translate(-50%, -120%);
    opacity: 0;
  }
  .logo {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    font-size: 15px;
    letter-spacing: 0.02em;
  }
  .logo img {
    width: 22px;
  }
  .logo b {
    color: var(--orange);
    font-weight: 600;
  }
  .links {
    display: flex;
    list-style: none;
    margin: 0 0 0 16px;
    padding: 0;
  }
  .links a {
    display: block;
    padding: 8px 12px;
    border-radius: 999px;
    color: var(--muted);
    transition:
      color 0.3s var(--ease),
      background-color 0.3s var(--ease);
  }
  .links a:hover,
  .links a[aria-current='true'] {
    color: var(--ink);
  }
  .links a[aria-current='true'] {
    background: var(--soft);
  }
  .cta {
    padding: 8px 16px;
    font-size: 14px;
    line-height: 20px;
  }
  .login {
    position: relative;
  }
  .login summary {
    list-style: none;
    cursor: pointer;
    padding: 8px 12px;
    border-radius: 999px;
  }
  .login summary::-webkit-details-marker {
    display: none;
  }
  .login summary:hover {
    background: var(--soft);
  }
  .menu {
    position: absolute;
    right: 0;
    top: calc(100% + 12px);
    background: #fff;
    border-radius: 16px;
    padding: 8px;
    width: 224px;
    box-shadow:
      0 0 0 1px var(--line),
      0 16px 40px rgba(0, 0, 0, 0.1);
  }
  .menu a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    border-radius: 8px;
  }
  .menu a:hover {
    background: var(--soft);
  }
  .toggle {
    display: none;
    width: 40px;
    height: 40px;
    border-radius: 999px;
    border: 0;
    background: var(--soft);
    cursor: pointer;
    position: relative;
  }
  .toggle i {
    position: absolute;
    left: 12px;
    right: 12px;
    height: 1.5px;
    background: var(--ink);
    transition: transform 0.5s var(--ease);
  }
  .toggle i:first-child {
    top: 16px;
  }
  .toggle i:last-child {
    top: 23px;
  }
  .open .toggle i:first-child {
    transform: translateY(3.5px) rotate(45deg);
  }
  .open .toggle i:last-child {
    transform: translateY(-3.5px) rotate(-45deg);
  }
  .panel {
    position: fixed;
    inset: 0;
    z-index: 30;
    background: rgba(250, 250, 250, 0.92);
    -webkit-backdrop-filter: blur(24px);
    backdrop-filter: blur(24px);
    padding: calc(96px + env(safe-area-inset-top, 0px)) 24px 32px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.5s var(--ease);
  }
  .panel.on {
    opacity: 1;
    pointer-events: auto;
  }
  .panel a {
    font-size: 30px;
    line-height: 36px;
    font-weight: 600;
    letter-spacing: -0.02em;
    padding: 8px 0;
    opacity: 0;
    transform: translateY(24px);
    transition:
      opacity 0.5s var(--ease),
      transform 0.5s var(--ease);
  }
  .panel.on a {
    opacity: 1;
    transform: none;
  }
  .panel .sub {
    font-size: 16px;
    line-height: 24px;
    font-weight: 500;
    color: var(--muted);
  }
  @media (max-width: 960px) {
    .links,
    .login,
    .cta {
      display: none;
    }
    .toggle {
      display: block;
    }
    .nav {
      gap: 16px;
    }
  }
  @media (min-width: 961px) {
    .panel {
      display: none;
    }
  }
</style>
