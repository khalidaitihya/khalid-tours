import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppDirectLink,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/momoTours';
import { Language, MomoTour } from '../types/tour';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  lang: Language;
  featuredTour: MomoTour;
  onExploreClick: () => void;
  onSelectTour: (tour: MomoTour) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  featuredTour,
  onExploreClick,
  onSelectTour,
}) => {
  const heroWhatsappUrl = buildWhatsAppDirectLink(
    lang === 'fr'
      ? 'Bonjour Momo Morocco Tours, je souhaite organiser un séjour ou une excursion au Maroc.'
      : 'Hello Momo Morocco Tours, I would like to plan a tour or excursion in Morocco.'
  );

  return (
    <section id="top" className="bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500 mb-4">
                {lang === 'fr'
                  ? 'Maroc · Marrakech, Sahara, Atlas & Côte Atlantique'
                  : 'Morocco · Marrakech, Sahara, Atlas & Atlantic Coast'}
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-zinc-950 text-balance mb-6">
                {lang === 'fr'
                  ? 'Excursions authentiques et circuits privés au Maroc.'
                  : 'Authentic Morocco tours, day trips, and desert expeditions.'}
              </h1>
              <p className="text-base text-zinc-600 leading-relaxed max-w-md mb-8">
                {lang === 'fr'
                  ? 'Découvrez nos 12 expériences sélectionnées avec nos partenaires locaux marocains—réservation directe et rapide par WhatsApp en français ou en anglais.'
                  : 'Explore 12 curated Moroccan experiences operated with trusted local partners—reserve your dates directly on WhatsApp in English or French.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onExploreClick}
                className="w-full sm:w-auto min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-800 focus-visible:ring-offset-2"
              >
                <span>{lang === 'fr' ? 'Voir les 12 Circuits' : 'Explore All 12 Tours'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={heroWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[44px] px-5 py-3 text-sm font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-700 hover:text-white hover:border-emerald-700 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
            <SafeImage
              src={featuredTour.primaryImage.src}
              alt={featuredTour.primaryImage.alt[lang]}
              fallbackTitle={featuredTour.title[lang]}
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
              <div className="min-w-0">
                <p className="text-xs font-medium text-zinc-200 mb-1 tabular-nums">
                  {featuredTour.city} · {featuredTour.duration[lang]} ·{' '}
                  {lang === 'fr'
                    ? `À partir de ${featuredTour.pricing.amountEur} €`
                    : `From €${featuredTour.pricing.amountEur}`}
                </p>
                <p className="font-display text-xl sm:text-2xl font-medium text-white leading-snug text-balance">
                  {featuredTour.title[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTour(featuredTour)}
                className="min-h-[40px] px-4 py-2 text-xs font-semibold text-zinc-950 bg-white rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
              >
                {lang === 'fr' ? 'Voir le Circuit' : 'View Itinerary'}
              </button>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-sm font-semibold text-zinc-950 tabular-nums">
              {lang === 'fr' ? '12 Expériences Vérifiées' : '12 Curated Tours'}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              {lang === 'fr'
                ? 'Marrakech, Sahara, Chefchaouen, Essaouira & Atlas'
                : 'Marrakech, Sahara, Chefchaouen, Essaouira & Atlas'}
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-950">
              {lang === 'fr' ? 'Partenaires Locaux Marocains' : 'Trusted Local Partners'}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              {lang === 'fr'
                ? 'Chauffeurs, guides officiels et bivouacs sélectionnés'
                : 'Vetted drivers, licensed guides, and desert camps'}
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-950">
              {lang === 'fr' ? 'Réservation WhatsApp Directe' : 'Direct WhatsApp Booking'}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              {lang === 'fr'
                ? 'Réponse rapide sans acompte complexe en ligne'
                : 'Instant confirmation and personal itinerary support'}
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-950">
              {lang === 'fr' ? 'Service Bilingue EN & FR' : 'Bilingual EN & FR Support'}
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              {lang === 'fr'
                ? 'Assistance voyageurs 7j/7 avant et pendant le séjour'
                : '7-day traveler assistance before and during your trip'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
