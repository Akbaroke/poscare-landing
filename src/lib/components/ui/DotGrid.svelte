<script lang="ts">
  import { onMount } from 'svelte';
  import { finePointer, reducedMotion } from '$lib/motion';

  // Interactive dot grid (ReactBits): dots near the cursor grow and turn brand orange.
  let canvas: HTMLCanvasElement;

  onMount(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0,
      h = 0,
      mx = -999,
      my = -999,
      dirty = true,
      frame = 0;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dirty = true;
    };
    const draw = () => {
      if (dirty) {
        dirty = false;
        ctx.clearRect(0, 0, w, h);
        const g = 24;
        for (let y = g / 2; y < h; y += g)
          for (let x = g / 2; x < w; x += g) {
            const k = Math.max(0, 1 - Math.hypot(x - mx, y - my) / 140);
            ctx.fillStyle = k > 0 ? `rgba(254,73,9,${0.25 + k * 0.6})` : 'rgba(10,10,10,.14)';
            ctx.beginPath();
            ctx.arc(x, y, 1.1 + k * 1.6, 0, 7);
            ctx.fill();
          }
      }
      frame = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      dirty = true;
    };
    const host = canvas.parentElement!;
    size();
    draw();
    addEventListener('resize', size);
    if (finePointer() && !reducedMotion()) host.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', size);
      host.removeEventListener('pointermove', move);
    };
  });
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 760px;
    -webkit-mask: radial-gradient(ellipse 70% 60% at 50% 30%, #000 30%, transparent 75%);
    mask: radial-gradient(ellipse 70% 60% at 50% 30%, #000 30%, transparent 75%);
    pointer-events: none;
  }
</style>
