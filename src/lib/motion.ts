import { browser } from '$app/environment';

export const reducedMotion = () =>
  browser && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => browser && matchMedia('(pointer: fine)').matches;
