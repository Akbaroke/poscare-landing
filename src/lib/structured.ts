import { FAQ } from './data/faq';
import { PRODUCTS } from './data/products';
import { INSTAGRAM_URL, SITE } from './data/site';

export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#org`,
  name: SITE.name,
  legalName: SITE.company,
  url: SITE.url,
  logo: `${SITE.url}/apple-touch-icon.png`,
  description: SITE.description,
  email: SITE.email,
  sameAs: [INSTAGRAM_URL],
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressCountry: 'ID' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    telephone: `+${SITE.whatsapp}`,
    email: SITE.email,
    availableLanguage: 'Indonesian',
  },
};

export const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'id-ID',
  publisher: { '@id': `${SITE.url}/#org` },
};

/** Live products as software applications; upcoming ones are named in the description only. */
export const products = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Solusi PosCare',
  itemListElement: PRODUCTS.filter((p) => p.status === 'available').map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'SoftwareApplication',
      name: p.name,
      url: p.href,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: `${p.summary} ${(p.features ?? []).join('. ')}.`,
      publisher: { '@id': `${SITE.url}/#org` },
    },
  })),
};

export const faqPage = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};
