import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { BLOG_CATEGORY_LABELS } from '../data/blogPosts';
import {
  buildWhatsAppDirectLink,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/momoTours';
import { BlogPost, Language, MomoTour } from '../types/tour';
import { SafeImage } from './SafeImage';

interface BlogPostPageProps {
  lang: Language;
  post: BlogPost;
  relatedTours: MomoTour[];
  morePosts: BlogPost[];
  onBackToBlog: () => void;
  onSelectTour: (tour: MomoTour) => void;
  onSelectPost: (post: BlogPost) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  lang,
  post,
  relatedTours,
  morePosts,
  onBackToBlog,
  onSelectTour,
  onSelectPost,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [post.id]);

  const whatsappPlanningUrl = buildWhatsAppDirectLink(
    lang === 'fr'
      ? `Bonjour Momo Morocco Tours, j’ai lu votre article "${post.title.fr}" et je souhaite organiser une excursion au Maroc.`
      : `Hello Momo Morocco Tours, I read your guide "${post.title.en}" and would like to plan a tour in Morocco.`
  );

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Breadcrumb & Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-zinc-200">
        <button
          type="button"
          onClick={onBackToBlog}
          className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>
            {lang === 'fr' ? 'Retour au Blog Voyage' : 'Back to Travel Blog'}
          </span>
        </button>

        <nav
          aria-label="Breadcrumb"
          className="text-xs text-zinc-500 flex items-center flex-wrap gap-1.5 min-w-0 max-w-full"
        >
          <span>{lang === 'fr' ? 'Accueil' : 'Home'}</span>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={onBackToBlog}
            className="hover:text-zinc-900 cursor-pointer"
          >
            Blog
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-900 font-medium truncate max-w-[180px] sm:max-w-none">
            {BLOG_CATEGORY_LABELS[post.category][lang]}
          </span>
        </nav>
      </div>

      {/* Article Header */}
      <header className="max-w-3xl mx-auto mb-10">
        <p className="text-xs font-medium text-zinc-500 mb-3">
          {BLOG_CATEGORY_LABELS[post.category][lang]} · {post.readMinutes}{' '}
          {lang === 'fr' ? 'min de lecture' : 'min read'} ·{' '}
          {post.publishedLabel[lang]} · {post.author}
        </p>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 leading-tight text-balance">
          {post.title[lang]}
        </h1>

        <p className="text-lg text-zinc-600 mt-4 leading-relaxed">
          {post.excerpt[lang]}
        </p>
      </header>

      {/* Hero Photograph */}
      <figure className="max-w-4xl mx-auto mb-12">
        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100">
          <SafeImage
            src={post.coverImage.src}
            alt={post.coverImage.alt[lang]}
            fallbackTitle={post.title[lang]}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
        <figcaption className="text-xs text-zinc-500 italic mt-2.5">
          {post.coverImage.alt[lang]}
        </figcaption>
      </figure>

      {/* Main Long-Form Editorial Body */}
      <div className="max-w-3xl mx-auto space-y-12">
        {post.sections.map((section, sectionIdx) => (
          <section key={section.heading.en} className="space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-950 text-balance">
              {section.heading[lang]}
            </h2>

            {section.paragraphs[lang].map((paragraph, pIdx) => (
              <p
                key={pIdx}
                className={
                  sectionIdx === 0 && pIdx === 0
                    ? 'text-base sm:text-lg text-zinc-700 leading-relaxed first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:text-zinc-950 first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                    : 'text-base sm:text-lg text-zinc-700 leading-relaxed'
                }
              >
                {paragraph}
              </p>
            ))}

            {section.tip && (
              <div className="bg-white border border-zinc-200 rounded-xl p-5 my-4">
                <p className="text-sm text-zinc-800 leading-relaxed font-medium">
                  {section.tip[lang]}
                </p>
              </div>
            )}

            {section.image && (
              <figure className="pt-2">
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100">
                  <SafeImage
                    src={section.image.src}
                    alt={section.image.alt[lang]}
                    fallbackTitle={section.heading[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                {section.figureCaption && (
                  <figcaption className="text-xs text-zinc-500 italic mt-2">
                    {section.figureCaption[lang]}
                  </figcaption>
                )}
              </figure>
            )}
          </section>
        ))}

        {/* Direct WhatsApp Conversion Callout */}
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-lg">
            <h2 className="font-display text-xl font-semibold text-zinc-950">
              {lang === 'fr'
                ? 'Besoin d’aide pour organiser cet itinéraire ?'
                : 'Ready to Plan This Route in Morocco?'}
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {lang === 'fr'
                ? `Discutez directement avec Momo sur WhatsApp (${WHATSAPP_NUMBER_DISPLAY}) pour personnaliser vos horaires, votre prise en charge à Marrakech ou vos options privées.`
                : `Message Momo directly on WhatsApp (${WHATSAPP_NUMBER_DISPLAY}) to tailor pickup times, private vehicle options, or multi-day routes.`}
            </p>
          </div>

          <a
            href={whatsappPlanningUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[44px] px-5 py-3 text-sm font-semibold text-white bg-emerald-700 rounded-xl hover:bg-emerald-800 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>
              {lang === 'fr' ? 'Demander sur WhatsApp' : 'Ask on WhatsApp'}
            </span>
          </a>
        </div>
      </div>

      {/* Related Tours Featured in This Article */}
      {relatedTours.length > 0 && (
        <section className="mt-16 pt-12 border-t border-zinc-200">
          <div className="mb-6">
            <p className="text-xs font-medium text-blue-800 mb-1">
              {lang === 'fr'
                ? 'Expériences Associées'
                : 'Bookable Experiences Mentioned'}
            </p>
            <h2 className="font-display text-2xl font-semibold text-zinc-950">
              {lang === 'fr'
                ? 'Circuits & Activités Liés à cet Article'
                : 'Tours Featured in This Guide'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTours.map((tour) => (
              <article
                key={tour.id}
                className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectTour(tour)}
                  className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 cursor-pointer"
                >
                  <SafeImage
                    src={tour.primaryImage.src}
                    alt={tour.primaryImage.alt[lang]}
                    fallbackTitle={tour.title[lang]}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>
                <div className="p-5 flex-1 flex flex-col gap-3">
                  <div className="flex-1 flex flex-col">
                    <p className="text-xs text-zinc-500 mb-1">
                      {tour.city} · {tour.duration[lang]}
                    </p>
                    <h3 className="text-base font-semibold text-zinc-950 mb-3">
                      <button
                        type="button"
                        onClick={() => onSelectTour(tour)}
                        className="text-left hover:text-blue-800 cursor-pointer"
                      >
                        {tour.title[lang]}
                      </button>
                    </h3>
                    <p className="mt-auto text-sm font-semibold text-zinc-950 tabular-nums">
                      {lang === 'fr'
                        ? `À partir de ${tour.pricing.amountEur} €`
                        : `From €${tour.pricing.amountEur}`}{' '}
                      <span className="text-xs font-normal text-zinc-500">
                        {tour.pricing.unit[lang]}
                      </span>
                    </p>
                  </div>
                  <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTour(tour)}
                      className="min-h-[36px] text-xs font-semibold text-blue-800 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {lang === 'fr' ? 'Voir le circuit →' : 'View Tour Details →'}
                    </button>
                    <a
                      href={buildWhatsAppDirectLink(
                        lang === 'fr'
                          ? `Bonjour Momo Morocco Tours, je souhaite réserver : ${tour.title.fr}\n• Tarif : à partir de ${tour.pricing.amountEur} € ${tour.pricing.unit.fr}\n• Durée : ${tour.duration.fr}\n• Catalogue : ${tour.whatsappCatalogUrl}`
                          : `Hello Momo Morocco Tours, I would like to book / inquire about: ${tour.title.en}\n• Price: from €${tour.pricing.amountEur} ${tour.pricing.unit.en}\n• Duration: ${tour.duration.en}\n• Catalogue: ${tour.whatsappCatalogUrl}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-700 hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* More Blog Articles */}
      {morePosts.length > 0 && (
        <section className="mt-14 pt-12 border-t border-zinc-200">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-2xl font-semibold text-zinc-950">
              {lang === 'fr'
                ? 'Autres Articles du Blog'
                : 'More From Our Travel Journal'}
            </h2>
            <button
              type="button"
              onClick={onBackToBlog}
              className="text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
            >
              {lang === 'fr' ? 'Tous les articles →' : 'All guides →'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {morePosts.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col sm:flex-row gap-5 items-start"
              >
                <button
                  type="button"
                  onClick={() => onSelectPost(item)}
                  className="w-full sm:w-36 aspect-[4/3] rounded-lg overflow-hidden bg-zinc-100 shrink-0 cursor-pointer"
                >
                  <SafeImage
                    src={item.coverImage.src}
                    alt={item.coverImage.alt[lang]}
                    fallbackTitle={item.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="space-y-2">
                  <p className="text-xs text-zinc-500">
                    {BLOG_CATEGORY_LABELS[item.category][lang]} ·{' '}
                    {item.readMinutes} {lang === 'fr' ? 'min' : 'min read'}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-zinc-950 leading-snug">
                    <button
                      type="button"
                      onClick={() => onSelectPost(item)}
                      className="text-left hover:text-blue-800 cursor-pointer"
                    >
                      {item.title[lang]}
                    </button>
                  </h3>
                  <button
                    type="button"
                    onClick={() => onSelectPost(item)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-800 hover:underline cursor-pointer"
                  >
                    <span>{lang === 'fr' ? 'Lire →' : 'Read →'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
