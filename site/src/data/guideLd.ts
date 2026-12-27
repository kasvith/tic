// The JSON-LD for a guide's page.
import { site } from './site';
import { guidePath, plain, type Guide } from './guides';

export function guideLd(g: Guide) {
  const url = `${site.url}${guidePath(g)}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${url}#article`,
        url,
        headline: g.h1,
        description: g.description,
        inLanguage: 'en',
        datePublished: g.published,
        dateModified: g.modified,
        author: { '@id': `${site.url}/#author` },
        publisher: { '@id': `${site.url}/#author` },
        isPartOf: { '@id': `${site.url}/#website` },
        about: { '@id': `${site.url}/#app` },
        image: `${site.url}/og.png`,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Tic', item: `${site.url}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${site.url}/guides/` },
          { '@type': 'ListItem', position: 3, name: g.short, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        isPartOf: { '@id': `${url}#article` },
        mainEntity: g.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
      },
    ],
  };
}
