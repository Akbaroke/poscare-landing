import { finePointer, reducedMotion } from '$lib/motion';

/** Spotlight card: publishes the cursor position as --x/--y for a radial glow (ReactBits). */
export function spotlight(node: HTMLElement) {
  if (!finePointer()) return {};
  const move = (e: PointerEvent) => {
    const r = node.getBoundingClientRect();
    node.style.setProperty('--x', `${e.clientX - r.left}px`);
    node.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  node.addEventListener('pointermove', move);
  return { destroy: () => node.removeEventListener('pointermove', move) };
}

/** Tilted card: rotates toward the cursor and moves a glare highlight (ReactBits). */
export function tilt(node: HTMLElement, max = 8) {
  if (!finePointer() || reducedMotion()) return {};
  const move = (e: PointerEvent) => {
    const r = node.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    node.style.transform = `rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max * 1.25}deg)`;
    node.style.setProperty('--gx', `${px * 100}%`);
    node.style.setProperty('--gy', `${py * 100}%`);
  };
  const leave = () => (node.style.transform = '');
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerleave', leave);
  return {
    destroy: () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
    },
  };
}

/** Magnet: the element leans toward the cursor while hovered (ReactBits). */
export function magnet(node: HTMLElement, strength = 0.2) {
  if (!finePointer() || reducedMotion()) return {};
  const target = (node.closest('[data-magnet-box]') as HTMLElement | null) ?? node;
  target.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1)';
  const move = (e: PointerEvent) => {
    const r = node.getBoundingClientRect();
    target.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength * 1.5}px)`;
  };
  const leave = () => (target.style.transform = '');
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerleave', leave);
  return {
    destroy: () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
    },
  };
}
