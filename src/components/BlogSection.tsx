import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { BLOG_CATEGORY_LABELS, BLOG_POSTS } from '../data/blogPosts';
import { BlogCategory, BlogPost, Language } from '../types/tour';
import { SafeImage } from './SafeImage';

interface BlogSectionProps {
  lang: Language;
  variant?: 'section' | 'page';
  onSelectPost: (post: BlogPost) => void;
  onOpenBlogIndex?: () => void;
  onBackHome?: () => void;
}

const CATEGORY_KEYS: Array<BlogCategory | 'all'> = [
  'all',
  'marrakech',
  'desert',
  'daytrips',
  'tips',
];

export const BlogSection: React.FC<BlogSectionProps> = ({
  lang,
  variant = 'section',
  onSelectPost,
  onOpenBlogIndex,
  onBackHome,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory | 'all'>('all');

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'all') return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  const leadPost = filteredPosts[0];
  const secondaryPosts =
    variant === 'section' ? filteredPosts.slice(1, 4) : filteredPosts.slice(1);

  return (
    <section
      id="blog"
      className={
        variant === 'page'
          ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14'
          : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 border-t border-zinc-200'
      }
    >
      {variant === 'page' && onBackHome && (
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-200">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>{lang === 'fr' ? 'Retour à l’Accueil' : 'Back to Home'}</span>
          </button>

          <nav aria-label="Breadcrumb" className="text-xs text-zinc-500">
            <span>{lang === 'fr' ? 'Accueil' : 'Home'}</span>
            <span className="mx-2">/</span>
            <span className="text-zinc-900 font-medium">
              {lang === 'fr' ? 'Blog Voyage Maroc' : 'Morocco Travel Blog'}
            </span>
          </nav>
        </div>
      )}

      {/* Editorial Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-blue-800 mb-2 inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            <span>
              {lang === 'fr'
                ? 'Carnet de Voyage & Conseils Locaux'
                : 'Morocco Travel Journal & Local Guides'}
            </span>
          </p>
          {variant === 'page' ? (
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-950 text-balance">
              {lang === 'fr'
                ? 'Guides Pratiques & Récits pour Voyager au Maroc'
                : 'Local Guides & Tips for Exploring Morocco'}
            </h1>
          ) : (
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
              {lang === 'fr'
                ? 'Blog Voyage Maroc : Conseils & Itinéraires'
                : 'Morocco Travel Blog: Guides & Local Tips'}
            </h2>
          )}
          <p className="text-base text-zinc-600 mt-3 leading-relaxed">
            {lang === 'fr'
              ? 'Préparez votre séjour entre Marrakech, le Sahara, Agafay, l’Atlas et l’Atlantique grâce aux conseils de terrain de notre équipe locale.'
              : 'Plan your days across Marrakech, the Sahara, Agafay, the High Atlas, and coastal Essaouira with practical route advice from our local team.'}
          </p>
        </div>

        {variant === 'section' && onOpenBlogIndex && (
          <button
            type="button"
            onClick={onOpenBlogIndex}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-800 hover:underline underline-offset-4 shrink-0 cursor-pointer self-start lg:self-end"
          >
            <span>
              {lang === 'fr'
                ? `Voir tous les articles (${BLOG_POSTS.length})`
                : `Read all ${BLOG_POSTS.length} guides`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label={lang === 'fr' ? 'Catégories du blog' : 'Blog categories'}
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 mb-10"
      >
        {CATEGORY_KEYS.map((key) => {
          const isActive = selectedCategory === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(key)}
              className={`min-h-[40px] px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 ${
                isActive
                  ? 'bg-zinc-950 text-white'
                  : 'bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-100'
              }`}
            >
              {BLOG_CATEGORY_LABELS[key][lang]}
            </button>
          );
        })}
      </div>

      {/* Lead Featured Article */}
      {leadPost && (
        <article className="bg-white border border-zinc-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-8 hover:border-zinc-300 transition-colors">
          <button
            type="button"
            onClick={() => onSelectPost(leadPost)}
            className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] w-full overflow-hidden bg-zinc-100 cursor-pointer"
          >
            <SafeImage
              src={leadPost.coverImage.src}
              alt={leadPost.coverImage.alt[lang]}
              fallbackTitle={leadPost.title[lang]}
              className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
            />
          </button>

          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-zinc-500">
                {BLOG_CATEGORY_LABELS[leadPost.category][lang]} ·{' '}
                {leadPost.readMinutes}{' '}
                {lang === 'fr' ? 'min de lecture' : 'min read'} ·{' '}
                {leadPost.publishedLabel[lang]}
              </p>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-zinc-950 leading-snug text-balance">
                <button
                  type="button"
                  onClick={() => onSelectPost(leadPost)}
                  className="text-left hover:text-blue-800 transition-colors cursor-pointer"
                >
                  {leadPost.title[lang]}
                </button>
              </h3>

              <p className="text-sm text-zinc-600 leading-relaxed">
                {leadPost.excerpt[lang]}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-100 flex items-center justify-between gap-4">
              <span className="text-xs text-zinc-500">{leadPost.author}</span>
              <button
                type="button"
                onClick={() => onSelectPost(leadPost)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:underline underline-offset-4 cursor-pointer"
              >
                <span>{lang === 'fr' ? 'Lire l’article' : 'Read guide'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      )}

      {/* Secondary Article Grid */}
      {secondaryPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col hover:border-zinc-300 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectPost(post)}
                className="aspect-[16/10] w-full overflow-hidden bg-zinc-100 cursor-pointer"
              >
                <SafeImage
                  src={post.coverImage.src}
                  alt={post.coverImage.alt[lang]}
                  fallbackTitle={post.title[lang]}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                />
              </button>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-zinc-500">
                    {BLOG_CATEGORY_LABELS[post.category][lang]} ·{' '}
                    {post.readMinutes}{' '}
                    {lang === 'fr' ? 'min' : 'min read'} ·{' '}
                    {post.publishedLabel[lang]}
                  </p>

                  <h3 className="font-display text-lg font-semibold text-zinc-950 leading-snug text-balance">
                    <button
                      type="button"
                      onClick={() => onSelectPost(post)}
                      className="text-left hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      {post.title[lang]}
                    </button>
                  </h3>

                  <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3">
                    {post.excerpt[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 hover:underline underline-offset-4 self-start cursor-pointer"
                >
                  <span>{lang === 'fr' ? 'Lire l’article' : 'Read guide'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
