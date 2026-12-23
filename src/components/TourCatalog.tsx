import React, { useMemo } from 'react';
import { ArrowUpRight, MessageCircle, Search } from 'lucide-react';
import { buildWhatsAppDirectLink } from '../data/momoTours';
import { Language, MomoTour, TourCategory } from '../types/tour';
import { SafeImage } from './SafeImage';

export type CategoryFilter = 'all' | TourCategory;

interface TourCatalogProps {
  lang: Language;
  tours: MomoTour[];
  category: CategoryFilter;
  searchQuery: string;
  onCategoryChange: (category: CategoryFilter) => void;
  onSearchQueryChange: (query: string) => void;
  onSelectTour: (tour: MomoTour) => void;
}

const CATEGORY_TABS: { id: CategoryFilter; label: { en: string; fr: string } }[] = [
  { id: 'all', label: { en: 'All 12 Tours', fr: 'Tous les 12 Circuits' } },
  { id: 'marrakech', label: { en: 'Marrakech & Activities', fr: 'Marrakech & Activités' } },
  { id: 'daytrips', label: { en: 'Day Trips & Atlas', fr: 'Excursions & Atlas' } },
  { id: 'desert_north', label: { en: 'Sahara & North', fr: 'Sahara & Nord' } },
  { id: 'transport_wellness', label: { en: 'Driver & Hammam', fr: 'Chauffeur & Hammam' } },
];

export const TourCatalog: React.FC<TourCatalogProps> = ({
  lang,
  tours,
  category,
  searchQuery,
  onCategoryChange,
  onSearchQueryChange,
  onSelectTour,
}) => {
  const filteredTours = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tours.filter((tour) => {
      const matchesCategory = category === 'all' || tour.category === category;
      const matchesSearch =
        !query ||
        tour.title[lang].toLowerCase().includes(query) ||
        tour.city.toLowerCase().includes(query) ||
        tour.summary[lang].toLowerCase().includes(query) ||
        tour.seo.keywords[lang].toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [tours, category, searchQuery, lang]);

  const handleReset = () => {
    onCategoryChange('all');
    onSearchQueryChange('');
  };

  const buildCardWhatsAppUrl = (tour: MomoTour) => {
    const msg =
      lang === 'fr'
        ? `Bonjour Momo Morocco Tours, je souhaite réserver : ${tour.title.fr}\n• Tarif : à partir de ${tour.pricing.amountEur} € ${tour.pricing.unit.fr}\n• Durée : ${tour.duration.fr}\n• Catalogue : ${tour.whatsappCatalogUrl}`
        : `Hello Momo Morocco Tours, I would like to book / inquire about: ${tour.title.en}\n• Price: from €${tour.pricing.amountEur} ${tour.pricing.unit.en}\n• Duration: ${tour.duration.en}\n• Catalogue: ${tour.whatsappCatalogUrl}`;
    return buildWhatsAppDirectLink(msg);
  };

  return (
    <section id="experiences" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 text-balance">
            {lang === 'fr'
              ? 'Nos 12 Excursions & Services au Maroc'
              : 'All 12 Morocco Tours & Activities'}
          </h2>
          <p className="text-base text-zinc-600 mt-2 max-w-2xl leading-relaxed">
            {lang === 'fr'
              ? 'Cliquez sur une fiche pour consulter le programme complet, la galerie photo et réserver directement via WhatsApp.'
              : 'Open any experience to view the full itinerary, original photo gallery, and reserve instantly via WhatsApp.'}
          </p>
        </div>

        <div className="relative w-full lg:w-auto">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            placeholder={
              lang === 'fr'
                ? 'Rechercher Marrakech, Sahara, Ourika...'
                : 'Search Marrakech, Sahara, Ourika...'
            }
            aria-label={
              lang === 'fr' ? 'Rechercher une excursion' : 'Search Moroccan tours'
            }
            className="w-full lg:w-72 min-h-[44px] pl-10 pr-4 py-2.5 text-sm bg-white border border-zinc-200 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:border-blue-800"
          />
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label={lang === 'fr' ? 'Filtrer par catégorie' : 'Filter tours by category'}
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5 mb-8 border-b border-zinc-200"
      >
        {CATEGORY_TABS.map((tab) => {
          const isActive = category === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => onCategoryChange(tab.id)}
              className={`min-h-[40px] px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 ${
                isActive
                  ? 'bg-blue-800 text-white'
                  : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
              }`}
            >
              {tab.label[lang]}
            </button>
          );
        })}
      </div>

      {filteredTours.length === 0 ? (
        <div className="bg-white border border-zinc-200 rounded-xl p-10 sm:p-12 text-center">
          <h3 className="text-lg font-semibold text-zinc-950 mb-2">
            {lang === 'fr'
              ? 'Aucune excursion ne correspond à votre recherche'
              : 'No tours match your current filter'}
          </h3>
          <p className="text-sm text-zinc-600 mb-6 max-w-md mx-auto">
            {lang === 'fr'
              ? 'Effacez votre recherche ou affichez les 12 circuits disponibles.'
              : 'Clear your search query or view all 12 available Moroccan experiences.'}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer"
          >
            {lang === 'fr' ? 'Réinitialiser' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredTours.map((tour) => (
            <article
              key={tour.id}
              className="group bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300"
            >
              <button
                type="button"
                onClick={() => onSelectTour(tour)}
                className="block w-full aspect-[4/3] overflow-hidden bg-zinc-100 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
              >
                <SafeImage
                  src={tour.primaryImage.src}
                  alt={tour.primaryImage.alt[lang]}
                  fallbackTitle={tour.title[lang]}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="p-5 sm:p-6 flex-1 flex flex-col gap-4">
                <div className="flex-1 flex flex-col">
                  <p className="text-xs text-zinc-500 mb-2 leading-relaxed">
                    {tour.city} · {tour.duration[lang]}
                  </p>

                  <h3 className="text-lg font-semibold text-zinc-950 leading-snug mb-2">
                    <button
                      type="button"
                      onClick={() => onSelectTour(tour)}
                      className="text-left hover:text-blue-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                    >
                      {tour.title[lang]}
                    </button>
                  </h3>

                  <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2 mb-4">
                    {tour.summary[lang]}
                  </p>

                  <p className="mt-auto text-base font-semibold text-zinc-950 tabular-nums">
                    {lang === 'fr'
                      ? `À partir de ${tour.pricing.amountEur} €`
                      : `From €${tour.pricing.amountEur}`}{' '}
                    <span className="text-xs font-normal text-zinc-500">
                      {tour.pricing.unit[lang]}
                    </span>
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectTour(tour)}
                    className="flex-1 sm:flex-initial min-h-[40px] px-4 py-2 text-sm font-medium text-blue-800 bg-blue-50 hover:bg-blue-800 hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800"
                  >
                    {lang === 'fr' ? 'Voir le Circuit' : 'View Tour Page'}
                  </button>

                  <a
                    href={buildCardWhatsAppUrl(tour)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${lang === 'fr' ? 'Réserver sur WhatsApp :' : 'Book on WhatsApp:'} ${tour.title[lang]}`}
                    className="flex-1 sm:flex-initial min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === 'fr' ? 'Réserver' : 'Book'}</span>
                    <ArrowUpRight className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
