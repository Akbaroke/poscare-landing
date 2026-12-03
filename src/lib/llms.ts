import { FAQ } from './data/faq';
import { LEGAL_EFFECTIVE_DATE } from './data/legal';
import { PRIVACY_SECTIONS } from './data/legal/privacy';
import { TERMS_SECTIONS } from './data/legal/terms';
import { PRODUCTS } from './data/products';
import { INSTAGRAM_URL, SITE } from './data/site';

/** Plain text for AI crawlers and assistants (llms.txt convention), built from the same data. */
const product = (p: (typeof PRODUCTS)[number]) => {
  const live = p.status === 'available';
  const lines = [`### ${p.name} (${live ? 'tersedia' : 'segera hadir'})`, '', p.summary];
  if (p.audience) lines.push(`Untuk: ${p.audience}.`);
  if (p.features?.length) lines.push('', ...p.features.map((f) => `- ${f}`));
  if (p.offer) lines.push('', `Penawaran: ${p.offer}.`);
  if (live) lines.push('', `Situs: ${p.href}`);
  return lines.join('\n');
};

export function llmsTxt(full = false) {
  const parts = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `${SITE.name} adalah ${SITE.tagline.toLowerCase()} dari ${SITE.company} (${SITE.city}, ${SITE.country}). PosCare bukan bank atau payment gateway; pembayaran QRIS diproses melalui mitra penyedia jasa pembayaran berizin.`,
    '',
    '## Produk',
    '',
    ...PRODUCTS.map(product).flatMap((p) => [p, '']),
    '## Pertanyaan umum',
    '',
    ...FAQ.flatMap(({ q, a }) => [`- **${q}** ${a}`]),
    '',
    '## Kontak',
    '',
    `- WhatsApp: ${SITE.whatsappDisplay} (https://wa.me/${SITE.whatsapp})`,
    `- Email: ${SITE.email}`,
    `- Instagram: ${INSTAGRAM_URL}`,
    '',
    '## Halaman',
    '',
    `- [Beranda](${SITE.url}/)`,
    `- [Kebijakan Privasi](${SITE.url}/privasi)`,
    `- [Syarat dan Ketentuan](${SITE.url}/syarat)`,
    `- [Versi lengkap untuk AI](${SITE.url}/llms-full.txt)`,
  ];
  if (full) {
    const strip = (html: string) =>
      html
        .replace(/<li>/g, '- ')
        .replace(/<\/(p|li|ul)>/g, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    const doc = (title: string, secs: typeof PRIVACY_SECTIONS) => [
      '',
      `## ${title} (berlaku sejak ${LEGAL_EFFECTIVE_DATE})`,
      '',
      ...secs.flatMap((s) => [`### ${s.title}`, '', strip(s.html), '']),
    ];
    parts.push(
      ...doc('Kebijakan Privasi', PRIVACY_SECTIONS),
      ...doc('Syarat dan Ketentuan', TERMS_SECTIONS),
    );
  }
  return parts.join('\n') + '\n';
}
