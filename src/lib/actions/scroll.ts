import { reducedMotion } from '$lib/motion';

/**
 * Calls `fn` with the element's rect once per animation frame while the page scrolls
 * (throttled through requestAnimationFrame, never on every scroll event).
 */
export function onScrollFrame(node: HTMLElement, fn: (rect: DOMRect, vh: number) => void) {
  let ticking = false;
  const run = () => {
    ticking = false;
    fn(node.getBoundingClientRect(), innerHeight);
  };
  const schedule = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(run);
    }
  };
  if (reducedMotion()) {
    fn(new DOMRect(0, -1e6, 0, 0), innerHeight);
    return {};
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  run();
  return {
    destroy: () => {
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
    },
  };
}
