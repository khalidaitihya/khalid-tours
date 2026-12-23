import { getBlogIndexPath, getBlogPostUrlPath } from '../data/blogPosts';
import { BRAND_NAME, getTourUrlPath, SITE_BASE_URL } from '../data/momoTours';
import { MOROCCO_FAQS } from '../data/reviewsAndFaq';
import { BlogPost, Language, MomoTour } from '../types/tour';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

function getAppBaseUrl(): string {
  if (typeof window === 'undefined') return SITE_BASE_URL;
  try {
    const base = new URL('./', document.baseURI).href.replace(/\/+$/, '');
    return base || window.location.origin || SITE_BASE_URL;
  } catch {
    return window.location.origin || SITE_BASE_URL;
  }
}

export function updateDocumentSeo(
  lang: Language,
  activeTour: MomoTour | null,
  activePost: BlogPost | null = null,
  isBlogIndex = false
) {
  document.documentElement.lang = lang;

  const origin = getAppBaseUrl();

  if (activeTour) {
    const title = activeTour.seo.title[lang];
    const description = activeTour.seo.description[lang];
    const keywords = activeTour.seo.keywords[lang];
    const enUrl = `${origin}${getTourUrlPath(activeTour, 'en')}`;
    const frUrl = `${origin}${getTourUrlPath(activeTour, 'fr')}`;
    const canonicalUrl = lang === 'fr' ? frUrl : enUrl;
    const ogImage = `${origin}${activeTour.primaryImage.src}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : 'en_US');
    upsertMeta('property', 'og:locale:alternate', lang === 'fr' ? 'en_US' : 'fr_FR');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:alt', activeTour.primaryImage.alt[lang]);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', enUrl, 'en');
    upsertLink('alternate', frUrl, 'fr');
    upsertLink('alternate', enUrl, 'x-default');

    updateJsonLd({
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: activeTour.title[lang],
      description,
      image: ogImage,
      touristType: activeTour.format[lang],
      offers: {
        '@type': 'Offer',
        priceCurrency: 'EUR',
        price: activeTour.pricing.amountEur,
        availability: 'https://schema.org/InStock',
        url: canonicalUrl,
      },
      provider: {
        '@type': 'TravelAgency',
        name: BRAND_NAME,
        telephone: '+212714974093',
        url: origin,
      },
      itinerary: activeTour.itinerary.map((step) => ({
        '@type': 'Place',
        name: step.title[lang],
        description: step.detail[lang],
      })),
      url: canonicalUrl,
    });
    return;
  }

  if (activePost) {
    const title = activePost.seo.title[lang];
    const description = activePost.seo.description[lang];
    const keywords = activePost.seo.keywords[lang];
    const enUrl = `${origin}${getBlogPostUrlPath(activePost, 'en')}`;
    const frUrl = `${origin}${getBlogPostUrlPath(activePost, 'fr')}`;
    const canonicalUrl = lang === 'fr' ? frUrl : enUrl;
    const ogImage = `${origin}${activePost.coverImage.src}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertMeta('property', 'og:type', 'article');
    upsertMeta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : 'en_US');
    upsertMeta('property', 'og:locale:alternate', lang === 'fr' ? 'en_US' : 'fr_FR');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:alt', activePost.coverImage.alt[lang]);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', enUrl, 'en');
    upsertLink('alternate', frUrl, 'fr');
    upsertLink('alternate', enUrl, 'x-default');

    updateJsonLd({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: activePost.title[lang],
      description,
      image: ogImage,
      datePublished: activePost.publishedAt,
      inLanguage: lang,
      author: {
        '@type': 'Organization',
        name: activePost.author,
      },
      publisher: {
        '@type': 'TravelAgency',
        name: BRAND_NAME,
        telephone: '+212714974093',
        url: origin,
      },
      mainEntityOfPage: canonicalUrl,
    });
    return;
  }

  if (isBlogIndex) {
    const blogTitle =
      lang === 'fr'
        ? 'Blog Voyage Maroc : Conseils Marrakech, Sahara & Excursions | Momo Morocco Tours'
        : 'Morocco Travel Blog: Marrakech, Sahara & Excursion Guides | Momo Morocco Tours';
    const blogDesc =
      lang === 'fr'
        ? 'Guides locaux et conseils pratiques pour voyager au Maroc : Palais Bahia, désert d’Agafay ou Merzouga, cascades d’Ouzoud, Chefchaouen et transferts.'
        : 'Local Morocco travel guides and excursion tips: Marrakech souks, Agafay vs. Merzouga Sahara, Ouzoud Waterfalls, Chefchaouen, and arrival planning.';
    const blogKeywords =
      lang === 'fr'
        ? 'blog voyage Maroc, conseils Marrakech, guide Sahara Merzouga, excursions Maroc'
        : 'Morocco travel blog, Marrakech guide, Merzouga Sahara tips, Agafay Desert guide';

    const enBlog = `${origin}${getBlogIndexPath('en')}`;
    const frBlog = `${origin}${getBlogIndexPath('fr')}`;
    const canonicalBlog = lang === 'fr' ? frBlog : enBlog;
    const ogImage = `${origin}/assets/aistudio/marrakech-activities-2__2__b8d2245b.jpeg`;

    document.title = blogTitle;
    upsertMeta('name', 'description', blogDesc);
    upsertMeta('name', 'keywords', blogKeywords);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : 'en_US');
    upsertMeta('property', 'og:locale:alternate', lang === 'fr' ? 'en_US' : 'fr_FR');
    upsertMeta('property', 'og:title', blogTitle);
    upsertMeta('property', 'og:description', blogDesc);
    upsertMeta('property', 'og:url', canonicalBlog);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:alt', blogTitle);
    upsertMeta('name', 'twitter:title', blogTitle);
    upsertMeta('name', 'twitter:description', blogDesc);
    upsertMeta('name', 'twitter:image', ogImage);

    upsertLink('canonical', canonicalBlog);
    upsertLink('alternate', enBlog, 'en');
    upsertLink('alternate', frBlog, 'fr');
    upsertLink('alternate', enBlog, 'x-default');

    updateJsonLd({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: blogTitle,
      description: blogDesc,
      url: canonicalBlog,
      inLanguage: lang,
      publisher: {
        '@type': 'TravelAgency',
        name: BRAND_NAME,
        telephone: '+212714974093',
        url: origin,
      },
    });
    return;
  }

  const homeTitle =
    lang === 'fr'
      ? 'Momo Morocco Tours – Excursions Marrakech, Sahara & Activités'
      : 'Momo Morocco Tours – Marrakech Excursions, Sahara & Activities';
  const homeDesc =
    lang === 'fr'
      ? 'Réservez vos circuits au Maroc, excursions depuis Marrakech, désert du Sahara, vallée de l’Ourika et transferts privés sur WhatsApp.'
      : 'Book Morocco tours, Marrakech excursions, Sahara desert trips, Ourika Valley, Ouzoud Waterfalls, and private transfers directly on WhatsApp.';
  const homeKeywords =
    lang === 'fr'
      ? 'circuits Maroc, excursions Marrakech, désert Sahara Merzouga, vallée de l’Ourika, cascades d’Ouzoud, Momo Morocco Tours'
      : 'Morocco tours, Marrakech excursions, Sahara desert tour, Ourika Valley, Ouzoud Waterfalls, Momo Morocco Tours';

  const enHome = `${origin}/en`;
  const frHome = `${origin}/fr`;
  const canonicalHome = lang === 'fr' ? frHome : enHome;
  const homeOgImage = `${origin}/assets/aistudio/sahara-tour-cover_0e54220c.jpg`;

  document.title = homeTitle;
  upsertMeta('name', 'description', homeDesc);
  upsertMeta('name', 'keywords', homeKeywords);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : 'en_US');
  upsertMeta('property', 'og:locale:alternate', lang === 'fr' ? 'en_US' : 'fr_FR');
  upsertMeta('property', 'og:title', homeTitle);
  upsertMeta('property', 'og:description', homeDesc);
  upsertMeta('property', 'og:url', canonicalHome);
  upsertMeta('property', 'og:image', homeOgImage);
  upsertMeta(
    'property',
    'og:image:alt',
    'Camel caravan crossing golden Sahara sand dunes in Merzouga with Momo Morocco Tours'
  );
  upsertMeta('name', 'twitter:title', homeTitle);
  upsertMeta('name', 'twitter:description', homeDesc);
  upsertMeta('name', 'twitter:image', homeOgImage);

  upsertLink('canonical', canonicalHome);
  upsertLink('alternate', enHome, 'en');
  upsertLink('alternate', frHome, 'fr');
  upsertLink('alternate', enHome, 'x-default');

  updateJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TravelAgency',
        name: BRAND_NAME,
        description: homeDesc,
        telephone: '+212714974093',
        url: canonicalHome,
        areaServed: 'Morocco',
        availableLanguage: ['English', 'French'],
      },
      {
        '@type': 'FAQPage',
        mainEntity: MOROCCO_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question[lang],
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer[lang],
          },
        })),
      },
    ],
  });
}

function updateJsonLd(schema: Record<string, unknown>) {
  let script = document.getElementById('momo-json-ld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'momo-json-ld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}
