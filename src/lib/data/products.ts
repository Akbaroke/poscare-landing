import foodMark from '$lib/assets/brand/foodcare-mark.png';
import laundryMark from '$lib/assets/brand/laundrycare-mark.png';
import pharmaMark from '$lib/assets/brand/pharmacare-mark.png';
import retailMark from '$lib/assets/brand/retailcare-mark.png';
import spaMark from '$lib/assets/brand/spacare-mark.png';
import sportMark from '$lib/assets/brand/sportcare-mark.png';
import { SPACARE_LANDING_URL, SPORTCARE_LANDING_URL, whatsapp } from './site';

/**
 * The PosCare product family. When a vertical launches, set `status: 'available'`, its subdomain
 * `href`, `features` and `offer`; the hero switcher, product cards, footer, llms.txt and the
 * structured data all read from here.
 */
export type ProductStatus = 'available' | 'coming-soon';

export interface Product {
  id: 'spa' | 'sport' | 'food' | 'pharma' | 'laundry' | 'retail';
  /** The part before "Care". */
  short: string;
  name: string;
  /** Word the hero headline flips to: "Kelola {word} tanpa dibuat rumit". */
  word: string;
  /** Brand colour of the product name's "Care". */
  color: string;
  /** Soft background for the product's own panels. */
  tint: string;
  mark: string;
  status: ProductStatus;
  href: string;
  summary: string;
  audience?: string;
  features?: string[];
  offer?: string;
}

const notify = (name: string) =>
  whatsapp(
    `Halo PosCare, saya tertarik dengan ${name}. Tolong kabari saya saat sudah tersedia. Nama usaha saya: `,
  );

export const PRODUCTS: Product[] = [
  {
    id: 'spa',
    short: 'Spa',
    name: 'SpaCare',
    word: 'bisnis spa',
    color: '#2f7d32',
    tint: '#eef6ee',
    mark: spaMark,
    status: 'available',
    href: SPACARE_LANDING_URL,
    summary: 'Untuk baby spa, mom spa, dan spa dewasa.',
    audience: 'Baby spa, mom spa, spa dewasa, dan bisnis treatment',
    features: [
      'Pelanggan dewasa dan anak dengan riwayat kunjungan',
      'Catatan treatment format SOAP',
      'Kasir cash dan QRIS, diskon, home visit',
      'Katalog layanan dan reservasi online',
    ],
    offer: 'Mulai Rp29.000 per bulan, coba gratis 3 hari',
  },
  {
    id: 'sport',
    short: 'Sport',
    name: 'SportCare',
    word: 'sport center',
    color: '#e8380f',
    tint: '#fff3ed',
    mark: sportMark,
    status: 'available',
    href: SPORTCARE_LANDING_URL,
    summary: 'Untuk sport center: futsal, padel, badminton, dan lainnya.',
    audience: 'Futsal, mini soccer, padel, badminton, basket, tenis, voli, pickleball, tenis meja',
    features: [
      'Halaman venue untuk booking tanpa akun',
      'DP lewat QRIS, status berubah sendiri',
      'WhatsApp otomatis untuk konfirmasi dan pengingat',
      'Kasir dan laporan okupansi per lapangan',
    ],
    offer: 'Coba gratis untuk venue baru',
  },
  {
    id: 'food',
    short: 'Food',
    name: 'FoodCare',
    word: 'warung dan kafe',
    color: '#c8102e',
    tint: '#fdf0f1',
    mark: foodMark,
    status: 'coming-soon',
    href: notify('FoodCare'),
    summary: 'Solusi operasional untuk warung, kafe, dan restoran.',
  },
  {
    id: 'pharma',
    short: 'Pharma',
    name: 'PharmaCare',
    word: 'apotek',
    color: '#047f82',
    tint: '#ecf7f6',
    mark: pharmaMark,
    status: 'coming-soon',
    href: notify('PharmaCare'),
    summary: 'Solusi operasional untuk apotek dan toko obat.',
  },
  {
    id: 'laundry',
    short: 'Laundry',
    name: 'LaundryCare',
    word: 'laundry',
    color: '#0a7fd4',
    tint: '#edf5fd',
    mark: laundryMark,
    status: 'coming-soon',
    href: notify('LaundryCare'),
    summary: 'Solusi operasional untuk bisnis laundry.',
  },
  {
    id: 'retail',
    short: 'Retail',
    name: 'RetailCare',
    word: 'toko retail',
    color: '#6c3fd6',
    tint: '#f3effd',
    mark: retailMark,
    status: 'coming-soon',
    href: notify('RetailCare'),
    summary: 'Solusi operasional untuk toko dan minimarket.',
  },
];

export const LIVE = PRODUCTS.filter((p) => p.status === 'available');
export const UPCOMING = PRODUCTS.filter((p) => p.status !== 'available');
export const isExternal = (href: string) => href.startsWith('http');
