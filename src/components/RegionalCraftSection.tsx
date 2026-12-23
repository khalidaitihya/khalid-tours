import React from 'react';
import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppDirectLink,
  WHATSAPP_NUMBER_DISPLAY,
} from '../data/momoTours';
import { Language } from '../types/tour';

interface RegionalCraftSectionProps {
  lang: Language;
  onSelectRegion: (cityQuery: string) => void;
}

const REGIONS = [
  {
    code: '01.',
    name: {
      en: 'Marrakech, Agafay & Kik Plateau',
      fr: 'Marrakech, Agafay & Plateau du Kik',
    },
    season: { en: 'Year-round', fr: 'Toute l’année' },
    cities: 'Marrakech · Agafay · Kik Plateau',
    note: {
      en: 'Private 24/7 airport cars, sunrise hot air balloons, guided medina tours, traditional hammam spas, quad biking, and paragliding.',
      fr: 'Chauffeur privé 24/7, montgolfière au lever du soleil, visites guidées, hammam marocain, quad à Agafay et parapente.',
    },
    query: 'Marrakech',
  },
  {
    code: '02.',
    name: {
      en: 'Atlas Mountains, Waterfalls & Coast',
      fr: 'Haut Atlas, Cascades & Côte Atlantique',
    },
    season: { en: 'Best Mar – Nov', fr: 'Idéal Mars – Nov' },
    cities: 'Ourika · Three Valleys · Ouzoud · Essaouira',
    note: {
      en: 'Full-day escapes from Marrakech to Setti Fatma cascades, Berber mountain villages, Ouzoud Waterfalls, and Essaouira’s harbor.',
      fr: 'Excursions d’une journée depuis Marrakech vers l’Ourika, les Trois Vallées, les cascades d’Ouzoud et le port d’Essaouira.',
    },
    query: 'Essaouira',
  },
  {
    code: '03.',
    name: {
      en: 'Sahara Desert & The Blue Pearl',
      fr: 'Désert du Sahara & Chefchaouen',
    },
    season: { en: 'Best Oct – May', fr: 'Idéal Oct – Mai' },
    cities: 'Merzouga · Ait Benhaddou · Chefchaouen',
    note: {
      en: 'Multi-day Sahara expeditions across Todra Gorge and Erg Chebbi dunes, plus bespoke journeys to Chefchaouen in the Rif Mountains.',
      fr: 'Circuit 3 jours / 2 nuits à Merzouga via Aït Ben Haddou et Todra, ainsi que la découverte de Chefchaouen dans le Rif.',
    },
    query: 'Sahara',
  },
];

export const RegionalCraftSection: React.FC<RegionalCraftSectionProps> = ({
  lang,
  onSelectRegion,
}) => {
  const customWhatsappUrl = buildWhatsAppDirectLink(
    lang === 'fr'
      ? 'Bonjour Momo Morocco Tours, je souhaite un programme personnalisé au Maroc.'
      : 'Hello Momo Morocco Tours, I would like a custom Morocco itinerary.'
  );

  return (
    <div className="bg-white border-t border-zinc-200">
      <section id="regions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 text-balance">
              {lang === 'fr'
                ? 'Explorer le Maroc par Région'
                : 'Explore Morocco by Region'}
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed mt-3">
              {lang === 'fr'
                ? 'Des souks de Marrakech aux dunes dorées de Merzouga, sélectionnez une région pour filtrer les excursions correspondantes.'
                : 'From Marrakech’s historic souks to the dunes of Merzouga, select a region to filter matching tours and day trips.'}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-zinc-200 border-t border-b border-zinc-200">
            {REGIONS.map((region) => (
              <div
                key={region.code}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-3 text-xs text-zinc-500">
                    <span className="font-semibold text-zinc-900 tabular-nums">
                      {region.code}
                    </span>
                    <span>{region.cities}</span>
                    <span aria-hidden="true">·</span>
                    <span>{region.season[lang]}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-950">
                    {region.name[lang]}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">
                    {region.note[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectRegion(region.query)}
                  className="min-h-[44px] px-4 py-2 text-sm font-medium text-zinc-900 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                >
                  {lang === 'fr' ? 'Voir la Région' : 'View Region'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="partners" className="bg-zinc-50 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white border border-zinc-200 rounded-2xl p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-blue-800">
                Momo Morocco Tours · {WHATSAPP_NUMBER_DISPLAY}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 text-balance">
                {lang === 'fr'
                  ? 'Organisé directement avec nos partenaires locaux au Maroc'
                  : 'Curated directly with trusted local Moroccan partners'}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {lang === 'fr'
                  ? 'Chaque excursion, transfert en voiture privée, vol en montgolfière ou bivouac dans le désert est opéré par des professionnels marocains de confiance. Écrivez-nous sur WhatsApp pour vérifier les disponibilités ou créer un itinéraire sur mesure.'
                  : 'Every excursion, 24/7 private car transfer, hot air balloon flight, and desert camp is operated by vetted local Moroccan partners. Message us directly on WhatsApp to confirm availability or customize your route.'}
              </p>
            </div>

            <a
              href={customWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[44px] px-6 py-3.5 text-sm font-semibold text-white bg-emerald-700 rounded-xl hover:bg-emerald-800 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'fr'
                  ? 'Discuter sur WhatsApp'
                  : 'Chat on WhatsApp'}
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
