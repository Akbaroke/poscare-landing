/**
 * Real testimonials only, each from an owner who agreed to be quoted (keep their written consent).
 * The section on the home page stays hidden while this list is empty. Never invent entries.
 */
export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. "Pemilik Bunda Baby Spa, Bekasi" */
  role: string;
  product: 'SpaCare' | 'SportCare';
  /** Optional photo in src/lib/assets/testimonials, imported where the list is built. */
  photo?: string;
}

export const TESTIMONIALS: Testimonial[] = [];
