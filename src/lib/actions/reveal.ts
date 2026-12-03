import { reducedMotion } from '$lib/motion';

/**
 * Rises and fades an element in once it enters the viewport (32px, 800ms, base curve).
 * Content is visible in the prerendered HTML; only elements below the fold at load are hidden
 * by script first, so nothing stays hidden without JavaScript or for crawlers.
 */
export function reveal(node: HTMLElement, opts: { delay?: number; onShow?: () => void } = {}) {
  const show = () => {
    node.classList.remove('rv-wait');
    opts.onShow?.();
  };
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    show();
    return {};
  }
  node.style.setProperty('--rv-delay', `${opts.delay ?? 0}ms`);
  node.classList.add('rv');
  if (node.getBoundingClientRect().top < innerHeight) {
    show();
    return {};
  }
  node.classList.add('rv-wait');
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        show();
        io.disconnect();
      }
    },
    { threshold: 0.15 },
  );
  io.observe(node);
  return { destroy: () => io.disconnect() };
}
